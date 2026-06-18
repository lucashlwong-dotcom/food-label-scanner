import { ScanResult, OCRResult } from '../types/product';
import { lookupProductByBarcode, isValidBarcode } from './barcodeLookup';

/**
 * Scan controller - manages dual-channel logic
 * Channel A: Barcode -> Open Food Facts
 * Channel B: OCR fallback when barcode not found
 */

export type ScanMode = 'auto' | 'barcode-only' | 'ocr-only';

export class ScanController {
  private mode: ScanMode = 'auto';
  private lastBarcodeTime = 0;
  private lastOCRTime = 0;
  private processingBarcode = false;
  
  constructor(mode: ScanMode = 'auto') {
    this.mode = mode;
  }
  
  setMode(mode: ScanMode) {
    this.mode = mode;
  }

  /** Reset debounce / in-flight state (e.g. when returning to scan screen). */
  reset(): void {
    this.lastBarcodeTime = 0;
    this.lastOCRTime = 0;
    this.processingBarcode = false;
  }
  
  /**
   * Process barcode scan - Channel A
   */
  async processBarcodeDetection(barcode: string): Promise<ScanResult | null> {
    // Debounce: avoid processing same barcode too quickly
    const now = Date.now();
    if (now - this.lastBarcodeTime < 2000) {
      return null;
    }
    
    if (this.processingBarcode) {
      return null;
    }
    
    try {
      this.processingBarcode = true;
      this.lastBarcodeTime = now;
      
      // Validate barcode format
      if (!isValidBarcode(barcode)) {
        return {
          type: 'error',
          message: '無效嘅條碼格式 / Invalid barcode format',
        };
      }
      
      // Query barcode databases (OFF world → OFF CN fallback)
      const product = await lookupProductByBarcode(barcode);
      
      if (product) {
        return {
          type: 'barcode',
          product,
        };
      }
      
      // Product not found - guide user to OCR
      return {
        type: 'error',
        message:
          '搵唔到呢個條碼嘅產品資料，請撳「掃描配料表」用 OCR / Product not found — tap Scan Ingredients for OCR',
      };
    } catch (error) {
      // 容許重試：唔鎖 debounce，由 useScanner 清除 lastProcessedBarcode
      console.warn('Barcode query failed:', error);
      this.lastBarcodeTime = 0;
      return null;
    } finally {
      this.processingBarcode = false;
    }
  }
  
  /**
   * Process OCR result - Channel B
   * @param options.manual — skip 3s debounce (user tapped capture button)
   */
  async processOCRDetection(
    ocrResult: OCRResult,
    options?: { manual?: boolean }
  ): Promise<ScanResult | null> {
    const now = Date.now();
    if (!options?.manual && now - this.lastOCRTime < 3000) {
      return null;
    }

    this.lastOCRTime = now;

    if (ocrResult.text.length < 10) {
      if (options?.manual) {
        return {
          type: 'error',
          message:
            '讀唔到足夠文字，請對準配料表再試 / Could not read enough text — align ingredients list and retry',
        };
      }
      return null;
    }

    return {
      type: 'ocr',
      ocrResult,
    };
  }
  
  /**
   * Determine which channel should be active based on mode
   */
  shouldProcessBarcode(): boolean {
    return this.mode === 'auto' || this.mode === 'barcode-only';
  }
  
  shouldProcessOCR(): boolean {
    return this.mode === 'auto' || this.mode === 'ocr-only';
  }
}

// Singleton instance
export const scanController = new ScanController();
