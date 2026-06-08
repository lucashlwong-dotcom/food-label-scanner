import { Product, OFFAPIResponse } from '../types/product';
import { APP_VERSION } from '../constants/version';

const BASE_URL = 'https://world.openfoodfacts.org';
const USER_AGENT = `FoodLabelScanner/${APP_VERSION}`;

// Rate limiting: 15 req/min per IP
const RATE_LIMIT_DELAY = 4000; // 4 seconds between requests
let lastRequestTime = 0;

/**
 * Throttle function to respect OFF API rate limits
 */
const throttle = async (): Promise<void> => {
  const now = Date.now();
  const timeSinceLastRequest = now - lastRequestTime;
  
  if (timeSinceLastRequest < RATE_LIMIT_DELAY) {
    const delay = RATE_LIMIT_DELAY - timeSinceLastRequest;
    await new Promise(resolve => setTimeout(resolve, delay));
  }
  
  lastRequestTime = Date.now();
};

/**
 * Fetch product by barcode from Open Food Facts API v2
 * @param barcode - Product barcode (EAN-13, UPC-A, etc.)
 * @returns Product data or null if not found
 */
export const getProductByBarcode = async (barcode: string): Promise<Product | null> => {
  try {
    // Apply rate limiting
    await throttle();
    
    // Limit fields to reduce response size
    const fields = [
      'code',
      'product_name',
      'brands',
      'categories',
      'ingredients_text',
      'ingredients_text_zh',
      'ingredients_text_en',
      'nutriments',
      'nutrition_grades',
      'allergens',
      'image_url',
      'image_front_url',
    ].join(',');
    
    const url = `${BASE_URL}/api/v2/product/${barcode}.json?fields=${fields}`;
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'User-Agent': USER_AGENT,
      },
    });
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const data: OFFAPIResponse = await response.json();
    
    // Check if product exists
    if (data.status === 1 && data.product) {
      return data.product;
    }
    
    return null;
  } catch (error) {
    console.error('Error fetching product from Open Food Facts:', error);
    throw error;
  }
};

/**
 * Search products by category, brand, or other criteria
 * Note: Use sparingly due to 10 req/min rate limit for search
 */
export const searchProducts = async (query: {
  categories_tags_en?: string;
  brands?: string;
  nutrition_grades_tags?: string;
  page?: number;
  page_size?: number;
}): Promise<Product[]> => {
  try {
    await throttle();
    
    const params = new URLSearchParams();
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined) {
        params.append(key, value.toString());
      }
    });
    
    const url = `${BASE_URL}/api/v2/search?${params.toString()}`;
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'User-Agent': USER_AGENT,
      },
    });
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const data = await response.json();
    return data.products || [];
  } catch (error) {
    console.error('Error searching products:', error);
    throw error;
  }
};

/**
 * Validate barcode format
 * Supports EAN-8, EAN-13, UPC-A, UPC-E
 */
export const isValidBarcode = (barcode: string): boolean => {
  // Remove any whitespace
  const cleaned = barcode.replace(/\s/g, '');
  
  // Check length (8, 12, or 13 digits)
  if (!/^\d{8}$|^\d{12}$|^\d{13}$/.test(cleaned)) {
    return false;
  }
  
  return true;
};
