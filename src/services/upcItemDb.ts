import { Product } from '../types/product';
import { APP_VERSION } from '../constants/version';

// Trial endpoint: no API key required, ~100 lookups/day/IP.
// Swap to /prod/v1/lookup + key headers for production use.
const TRIAL_LOOKUP_URL = 'https://api.upcitemdb.com/prod/trial/lookup';
const USER_AGENT = `FoodLabelScanner/${APP_VERSION}`;

interface UPCItem {
  ean?: string;
  upc?: string;
  title?: string;
  brand?: string;
  description?: string;
  images?: string[];
}

interface UPCItemDbResponse {
  code: string; // "OK" on success
  total?: number;
  items?: UPCItem[];
}

/**
 * Lookup a barcode on UPCitemdb (trial tier).
 * Note: this source provides product identity (title / brand / image)
 * but NOT nutrition / ingredients / allergens.
 */
export const getProductFromUPCItemDb = async (
  barcode: string
): Promise<Product | null> => {
  try {
    const url = `${TRIAL_LOOKUP_URL}?upc=${encodeURIComponent(barcode)}`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'application/json',
      },
    });

    // 429 = trial quota exceeded; treat as "no data" rather than hard error
    if (response.status === 404 || response.status === 429) {
      return null;
    }

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data: UPCItemDbResponse = await response.json();

    if (data.code !== 'OK' || !data.items || data.items.length === 0) {
      return null;
    }

    const item = data.items[0];
    const name = item.title?.trim();
    if (!name) {
      return null;
    }

    const image = item.images?.find((u) => !!u);

    return {
      code: item.ean || item.upc || barcode,
      product_name: name,
      brands: item.brand?.trim() || undefined,
      image_url: image,
      image_front_url: image,
    };
  } catch (error) {
    console.error('Error fetching from UPCitemdb:', error);
    throw error;
  }
};
