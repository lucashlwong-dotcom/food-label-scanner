import { Product, OFFAPIResponse } from '../types/product';
import { APP_VERSION } from '../constants/version';

export type OFFInstance = 'world' | 'cn';

const OFF_BASE_URLS: Record<OFFInstance, string> = {
  world: 'https://world.openfoodfacts.org',
  cn: 'https://cn.openfoodfacts.org',
};

const USER_AGENT = `FoodLabelScanner/${APP_VERSION}`;

// Rate limiting: 15 req/min per IP (shared across instances)
const RATE_LIMIT_DELAY = 4000;
let lastRequestTime = 0;

const PRODUCT_FIELDS = [
  'code',
  'product_name',
  'brands',
  'categories',
  'ingredients_text',
  'ingredients_text_zh',
  'ingredients_text_en',
  'ingredients_text_with_allergens',
  'nutriments',
  'nutrition_grades',
  'allergens',
  'allergens_tags',
  'allergens_from_ingredients',
  'traces',
  'traces_tags',
  'image_url',
  'image_front_url',
].join(',');

const throttle = async (): Promise<void> => {
  const now = Date.now();
  const timeSinceLastRequest = now - lastRequestTime;

  if (timeSinceLastRequest < RATE_LIMIT_DELAY) {
    const delay = RATE_LIMIT_DELAY - timeSinceLastRequest;
    await new Promise((resolve) => setTimeout(resolve, delay));
  }

  lastRequestTime = Date.now();
};

/**
 * Fetch product from a specific Open Food Facts regional instance.
 */
export const getProductFromOFF = async (
  barcode: string,
  instance: OFFInstance = 'world'
): Promise<Product | null> => {
  try {
    await throttle();

    const baseUrl = OFF_BASE_URLS[instance];
    const url = `${baseUrl}/api/v2/product/${barcode}.json?fields=${PRODUCT_FIELDS}`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'User-Agent': USER_AGENT,
      },
    });

    if (response.status === 404) {
      return null;
    }

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data: OFFAPIResponse = await response.json();

    if (data.status === 1 && data.product) {
      return data.product;
    }

    return null;
  } catch (error) {
    console.error(`Error fetching from OFF (${instance}):`, error);
    throw error;
  }
};

/** @deprecated Use lookupProductByBarcode from barcodeLookup.ts */
export const getProductByBarcode = async (
  barcode: string
): Promise<Product | null> => getProductFromOFF(barcode, 'world');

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

    const url = `${OFF_BASE_URLS.world}/api/v2/search?${params.toString()}`;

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
  const cleaned = barcode.replace(/\s/g, '');

  if (!/^\d{8}$|^\d{12}$|^\d{13}$/.test(cleaned)) {
    return false;
  }

  return true;
};

/** EAN prefix 690–699 = GS1 China */
export const isChineseBarcodePrefix = (barcode: string): boolean =>
  /^69[0-9]/.test(barcode.replace(/\s/g, ''));
