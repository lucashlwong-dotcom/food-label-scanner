import { useState, useCallback, useRef } from 'react';
import { runAtTargetFps } from 'react-native-worklets-core';
import {
  useBarcodeScanner,
  useTextRecognition,
  BarcodeFormat,
} from 'react-native-vision-camera-mlkit';
import type { Frame } from 'react-native-vision-camera';
import { ScanResult, OCRResult } from '../types/product';
import { scanController } from '../services/scanController';

export interface UseScannerOptions {
  enableBarcode?: boolean;
  enableOCR?: boolean;
  ocrLanguages?: ('latin' | 'chinese')[];
}

export const useScanner = (options: UseScannerOptions = {}) => {
  const {
    enableBarcode = true,
    enableOCR = true,
    ocrLanguages = ['chinese', 'latin'],
  } = options;
  
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const lastProcessedBarcode = useRef<string>('');
  
  // Initialize ML Kit scanners
  const { scanBarcodes } = useBarcodeScanner({
    formats: [
      BarcodeFormat.EAN_13,
      BarcodeFormat.EAN_8,
      BarcodeFormat.UPC_A,
      BarcodeFormat.UPC_E,
    ],
  });
  
  const { scanText } = useTextRecognition({
    language: ocrLanguages.includes('chinese') ? 'CHINESE' : 'LATIN',
  });
  
  /**
   * Frame processor - runs on every camera frame
   */
  const frameProcessor = useCallback(
    runAtTargetFps(2, (frame: Frame) => {
      'worklet';
      
      // Priority 1: Try barcode detection first
      if (enableBarcode && scanController.shouldProcessBarcode()) {
        const barcodes = scanBarcodes(frame);
        
        if (barcodes.length > 0) {
          const barcode = barcodes[0];
          const barcodeValue = barcode.rawValue || barcode.displayValue;
          
          if (barcodeValue && barcodeValue !== lastProcessedBarcode.current) {
            lastProcessedBarcode.current = barcodeValue;
            
            // Process barcode on main thread
            scanController.processBarcodeDetection(barcodeValue).then((result) => {
              if (result) {
                setScanResult(result);
              }
            });
            
            return; // Stop processing, barcode found
          }
        }
      }
      
      // Priority 2: Fallback to OCR if no barcode detected
      if (enableOCR && scanController.shouldProcessOCR()) {
        const text = scanText(frame);
        
        if (text && text.length > 0) {
          const ocrResult: OCRResult = {
            text: text.map(block => block.text).join('\n'),
            blocks: text.map(block => ({
              text: block.text,
              boundingBox: block.frame ? {
                x: block.frame.x,
                y: block.frame.y,
                width: block.frame.width,
                height: block.frame.height,
              } : undefined,
            })),
            timestamp: Date.now(),
          };
          
          // Process OCR on main thread
          scanController.processOCRDetection(ocrResult).then((result) => {
            if (result) {
              setScanResult(result);
            }
          });
        }
      }
    }),
    [enableBarcode, enableOCR, scanBarcodes, scanText]
  );
  
  const startScanning = useCallback(() => {
    setIsScanning(true);
    setScanResult(null);
    lastProcessedBarcode.current = '';
  }, []);
  
  const stopScanning = useCallback(() => {
    setIsScanning(false);
  }, []);
  
  const resetScan = useCallback(() => {
    setScanResult(null);
    lastProcessedBarcode.current = '';
  }, []);
  
  return {
    frameProcessor,
    scanResult,
    isScanning,
    startScanning,
    stopScanning,
    resetScan,
  };
};
