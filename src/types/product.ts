// Product types for Open Food Facts API and OCR results

export interface Product {
  code: string; // Barcode
  product_name: string;
  brands?: string;
  categories?: string;
  ingredients_text?: string;
  ingredients_text_zh?: string;
  ingredients_text_en?: string;
  ingredients_text_with_allergens?: string;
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
  allergens_tags?: string[];
  allergens_from_ingredients?: string;
  traces?: string;
  traces_tags?: string[];
  image_url?: string;
  image_front_url?: string;
  /** Which databases contributed to this record */
  data_sources?: string[];
}

export interface OFFAPIResponse {
  status: number;
  status_verbose: string;
  code: string;
  product?: Product;
}

/** Ingredient explanation entry (v0.4.0) */
export interface LLMIngredientExplanation {
  name: string;
  explanation: string;
}

/** Structured label extracted by local Ollama vision (v0.3.0+) */
export interface LLMStructuredLabel {
  product_name?: string | null;
  ingredients?: string | null;
  allergens?: string | null;
  traces?: string | null;
  nutrition?: {
    energy_100g?: number | null;
    fat_100g?: number | null;
    saturated_fat_100g?: number | null;
    carbohydrates_100g?: number | null;
    sugars_100g?: number | null;
    fiber_100g?: number | null;
    proteins_100g?: number | null;
    salt_100g?: number | null;
    sodium_100g?: number | null;
  };
  /** v0.4.0: Chinese explanations for each ingredient */
  ingredient_explanations?: LLMIngredientExplanation[] | null;
}

export interface LLMCorrection {
  /** e.g. 'windows/paddleocr+gemma4' or 'ollama/llava:7b' */
  source: string;
  structured: LLMStructuredLabel;
  rawResponse?: string;
  correctedAt: number;
  mlKitText?: string;
}

export interface OCRResult {
  text: string;
  blocks: OCRBlock[];
  timestamp: number;
  /** v0.3.0: local LLM vision correction */
  llmCorrection?: LLMCorrection;
  /** v0.5.0: merged from multiple label photos (round packaging) */
  mergedFromShots?: number;
  /** v0.7.2: Windows /analyze was skipped (unreachable); used on-device ML Kit only */
  serverAnalysisSkipped?: boolean;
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
