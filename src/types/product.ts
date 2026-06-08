// Product types for Open Food Facts API and OCR results

export interface Product {
  code: string; // Barcode
  product_name: string;
  brands?: string;
  categories?: string;
  ingredients_text?: string;
  ingredients_text_zh?: string;
  ingredients_text_en?: string;
  nutriments?: {
    energy_100g?: number;
    fat_100g?: number;
    saturated_fat_100g?: number;
    carbohydrates_100g?: number;
    sugars_100g?: number;
    fiber_100g?: number;
    proteins_100g?: number;
    salt_100g?: number;
    sodium_100g?: number;
  };
  nutrition_grades?: string; // Nutri-Score: a, b, c, d, e
  allergens?: string;
  image_url?: string;
  image_front_url?: string;
}

export interface OFFAPIResponse {
  status: number;
  status_verbose: string;
  code: string;
  product?: Product;
}

export interface OCRResult {
  text: string;
  blocks: OCRBlock[];
  timestamp: number;
}

export interface OCRBlock {
  text: string;
  boundingBox?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  language?: string;
}

export interface ScanRecord {
  id: string;
  type: 'barcode' | 'ocr';
  timestamp: number;
  product?: Product;
  ocrResult?: OCRResult;
}

export type ScanResult = {
  type: 'barcode';
  product: Product;
} | {
  type: 'ocr';
  ocrResult: OCRResult;
} | {
  type: 'error';
  message: string;
};
