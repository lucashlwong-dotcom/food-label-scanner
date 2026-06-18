import { useState, useCallback, useRef } from 'react';
import { useCodeScanner } from 'react-native-vision-camera';
import TextRecognition, {
  TextRecognitionScript,
} from '@react-native-ml-kit/text-recognition';
import { ScanResult, OCRResult, OCRBlock } from '../types/product';
import { scanController } from '../services/scanController';
import { analyzeLabel } from '../services/labelStitch';
import { mergeOcrTexts, mergeOcrBlocks } from '../utils/mergeOcrText';

export type OCRPhase = 'mlkit' | 'llm' | null;

export interface UseScannerOptions {
  enableBarcode?: boolean;
  enableOCR?: boolean;
}

interface OCRSessionShot {
  photoPath: string;
  text: string;
  blocks: OCRBlock[];
}

// 撳「搵條碼」之後，最多搜尋幾耐就放棄（毫秒）
const BARCODE_SCAN_TIMEOUT_MS = 5000;
const MAX_OCR_SHOTS = 6;

export const useScanner = (options: UseScannerOptions = {}) => {
  const { enableBarcode = true, enableOCR = true } = options;

  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [isProcessingOCR, setIsProcessingOCR] = useState(false);
  const [ocrPhase, setOcrPhase] = useState<OCRPhase>(null);
  const [isBarcodeArmed, setIsBarcodeArmed] = useState(false);
  const [ocrSessionShots, setOcrSessionShots] = useState<OCRSessionShot[]>([]);

  const lastProcessedBarcode = useRef('');
  const isScanningRef = useRef(false);
  const isBusyRef = useRef(false);
  const barcodeArmedRef = useRef(false);
  const barcodeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearBarcodeTimer = useCallback(() => {
    if (barcodeTimerRef.current) {
      clearTimeout(barcodeTimerRef.current);
      barcodeTimerRef.current = null;
    }
  }, []);

  const disarmBarcode = useCallback(() => {
    barcodeArmedRef.current = false;
    setIsBarcodeArmed(false);
    clearBarcodeTimer();
  }, [clearBarcodeTimer]);

  const clearOCRSession = useCallback(() => {
    setOcrSessionShots([]);
  }, []);

  const codeScanner = useCodeScanner({
    codeTypes: ['ean-13', 'ean-8', 'upc-a', 'upc-e'],
    onCodeScanned: (codes) => {
      if (
        !enableBarcode ||
        !isScanningRef.current ||
        !barcodeArmedRef.current ||
        isBusyRef.current ||
        codes.length === 0
      ) {
        return;
      }

      const barcodeValue = codes[0]?.value;
      if (!barcodeValue) {
        return;
      }

      barcodeArmedRef.current = false;
      setIsBarcodeArmed(false);
      clearBarcodeTimer();
      isBusyRef.current = true;
      lastProcessedBarcode.current = barcodeValue;

      scanController.processBarcodeDetection(barcodeValue).then((result) => {
        if (result) {
          setScanResult(result);
        } else {
          isBusyRef.current = false;
          setScanResult({
            type: 'error',
            message:
              '查詢失敗，請檢查網絡後再撳「搵條碼」/ Lookup failed, check network and tap Scan Barcode again',
          });
        }
      });
    },
  });

  const mapOcrBlocks = useCallback(
    (blocks: Awaited<ReturnType<typeof TextRecognition.recognize>>['blocks']) =>
      blocks.map((block) => ({
        text: block.text,
        boundingBox: block.frame
          ? {
              x: block.frame.left,
              y: block.frame.top,
              width: block.frame.width,
              height: block.frame.height,
            }
          : undefined,
      })),
    []
  );

  /** v0.7.0: add photo to session without running ML Kit on-device.
   *  PaddleOCR runs on Windows during finishOCRSession. */
  const captureOCRShot = useCallback(
    (photoPath: string): boolean => {
      if (!enableOCR || isProcessingOCR) {
        return false;
      }
      if (ocrSessionShots.length >= MAX_OCR_SHOTS) {
        setScanResult({
          type: 'error',
          message: `最多 ${MAX_OCR_SHOTS} 張，請撳「完成合併」/ Max ${MAX_OCR_SHOTS} shots — tap Merge & Done`,
        });
        return false;
      }
      const shot: OCRSessionShot = { photoPath, text: '', blocks: [] };
      setOcrSessionShots((prev) => [...prev, shot]);
      return true;
    },
    [enableOCR, isProcessingOCR, ocrSessionShots.length]
  );

  /** v0.7.0: send all shots to Windows /analyze (PaddleOCR + text LLM).
   *  Fallback: per-shot ML Kit text merge when service unavailable. */
  const finishOCRSession = useCallback(async () => {
    if (!enableOCR || isProcessingOCR || ocrSessionShots.length === 0) {
      return;
    }

    isBusyRef.current = true;
    setIsProcessingOCR(true);
    setOcrPhase('llm');

    const shots = ocrSessionShots;

    let ocrResult: OCRResult;
    let serverFailed = false;

    try {
      // Primary: Windows stitch + EasyOCR + Ollama text LLM
      const result = await analyzeLabel(shots.map((s) => s.photoPath));

      ocrResult = {
        text: result.ocrText,
        blocks: mergeOcrBlocks(shots.map((s) => s.blocks)),
        timestamp: Date.now(),
        mergedFromShots: shots.length,
      };

      if (result.structured) {
        ocrResult.llmCorrection = {
          source: 'windows/easyocr+gemma4',
          structured: result.structured,
          correctedAt: Date.now(),
          mlKitText: mergeOcrTexts(shots.map((s) => s.text)),
        };
      }
    } catch (serverError) {
      // Server timeout / unreachable / OCR too short — fall back to on-device ML Kit
      serverFailed = true;
      console.warn('Analyze service unavailable, using ML Kit fallback:', serverError);
      setOcrPhase('mlkit');

      const texts: string[] = [];
      const blockGroups: OCRBlock[][] = [];
      for (const shot of shots) {
        try {
          const rec = await TextRecognition.recognize(
            shot.photoPath,
            TextRecognitionScript.CHINESE
          );
          texts.push(rec.text);
          blockGroups.push(mapOcrBlocks(rec.blocks));
        } catch (mlKitErr) {
          console.warn('ML Kit fallback shot failed:', mlKitErr);
        }
      }

      ocrResult = {
        text: mergeOcrTexts(texts),
        blocks: mergeOcrBlocks(blockGroups),
        timestamp: Date.now(),
        mergedFromShots: shots.length,
        serverAnalysisSkipped: true,
      };
    }

    try {
      const scan = await scanController.processOCRDetection(ocrResult, {
        manual: true,
      });
      if (scan?.type === 'error' && serverFailed) {
        setScanResult({
          type: 'error',
          message:
            'Windows 分析伺服器連唔到或超時（約需 1 分鐘），請確認 WiFi 同 :8084 / Analysis server unreachable or timed out (~1 min) — check WiFi & port 8084',
        });
      } else if (scan) {
        clearOCRSession();
        setScanResult(scan);
      } else {
        isBusyRef.current = false;
      }
    } catch (error) {
      console.error('OCR session error:', error);
      setScanResult({
        type: 'error',
        message: 'OCR 分析失敗，請重試 / OCR analysis failed, please retry',
      });
    } finally {
      setIsProcessingOCR(false);
      setOcrPhase(null);
    }
  }, [enableOCR, isProcessingOCR, ocrSessionShots, clearOCRSession, mapOcrBlocks]);

  const armBarcode = useCallback(() => {
    if (!enableBarcode || isBusyRef.current) {
      return;
    }
    lastProcessedBarcode.current = '';
    scanController.reset();
    clearBarcodeTimer();
    barcodeArmedRef.current = true;
    setIsBarcodeArmed(true);
    barcodeTimerRef.current = setTimeout(() => {
      barcodeArmedRef.current = false;
      setIsBarcodeArmed(false);
      barcodeTimerRef.current = null;
      setScanResult({
        type: 'error',
        message:
          '搵唔到條碼，請對準條碼再撳一次 / No barcode found, aim and tap again',
      });
    }, BARCODE_SCAN_TIMEOUT_MS);
  }, [enableBarcode, clearBarcodeTimer]);

  const startScanning = useCallback(() => {
    setIsScanning(true);
    setScanResult(null);
    lastProcessedBarcode.current = '';
    isScanningRef.current = true;
    isBusyRef.current = false;
    barcodeArmedRef.current = false;
    setIsBarcodeArmed(false);
    clearBarcodeTimer();
    clearOCRSession();
  }, [clearBarcodeTimer, clearOCRSession]);

  const stopScanning = useCallback(() => {
    setIsScanning(false);
    isScanningRef.current = false;
    disarmBarcode();
    clearOCRSession();
  }, [disarmBarcode, clearOCRSession]);

  const resetScan = useCallback(() => {
    setScanResult(null);
    lastProcessedBarcode.current = '';
    isBusyRef.current = false;
    barcodeArmedRef.current = false;
    setIsBarcodeArmed(false);
    clearBarcodeTimer();
    clearOCRSession();
    scanController.reset();
  }, [clearBarcodeTimer, clearOCRSession]);

  return {
    codeScanner: enableBarcode ? codeScanner : undefined,
    captureOCRShot,
    finishOCRSession,
    ocrSessionShots,
    clearOCRSession,
    armBarcode,
    scanResult,
    isScanning,
    isProcessingOCR,
    ocrPhase,
    isBarcodeArmed,
    startScanning,
    stopScanning,
    resetScan,
  };
};
