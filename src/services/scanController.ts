import { ScanResult, OCRResult } from '../types/product';
import { getProductByBarcode, isValidBarcode } from './openFoodFacts';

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
      
      // Query Open Food Facts
      const product = await getProductByBarcode(barcode);
      
      if (product) {
        return {
          type: 'barcode',
          product,
        };
      }
      
      // Product not found - suggest OCR fallback
      return {
        type: 'error',
        message: '條碼查唔到產品，請對準配料表使用 OCR / Product not found, please use OCR on ingredients list',
      };
    } catch (error) {
      console.error('Barcode processing error:', error);
      return {
        type: 'error',
        message: '查詢失敗，請重試 / Query failed, please retry',
      };
    } finally {
      this.processingBarcode = false;
    }
  }
  
  /**
   * Process OCR result - Channel B
   */
  async processOCRDetection(ocrResult: OCRResult): Promise<ScanResult | null> {
    // Debounce: avoid processing OCR too frequently
    const now = Date.now();
    if (now - this.lastOCRTime < 3000) {
      return null;
    }
    
    this.lastOCRTime = now;
    
    // Filter out very short text (likely noise)
    if (ocrResult.text.length < 10) {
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
