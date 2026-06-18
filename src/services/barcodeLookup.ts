import { Product } from '../types/product';
import {
  getProductFromOFF,
  isChineseBarcodePrefix,
  isValidBarcode,
} from './openFoodFacts';
import { getProductFromUPCItemDb } from './upcItemDb';
import {
  getAllergensDisplay,
  getIngredientsText,
} from '../utils/productDisplay';

export { isValidBarcode } from './openFoodFacts';

const SOURCE_LABELS: Record<string, string> = {
  world: 'Open Food Facts',
  cn: 'Open Food Facts（中國）',
  upcitemdb: 'UPCitemdb',
};

/** EAN prefix 00–13 = GS1 US / Canada */
const isUsCanadaPrefix = (barcode: string): boolean => {
  const cleaned = barcode.replace(/\s/g, '');
  // UPC-A (12 digits) is always US/Canada; EAN-13 starting 00–13 too
  if (cleaned.length === 12) return true;
  return /^0(0[0-9]|1[0-3])/.test(cleaned) || /^00/.test(cleaned);
};

const pickRicher = <T>(a: T | undefined, b: T | undefined): T | undefined => {
  if (a === undefined || a === null) return b;
  if (b === undefined || b === null) return a;
  if (typeof a === 'string' && typeof b === 'string') {
    return b.length > a.length ? b : a;
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    return b.length > a.length ? b : a;
  }
  return a;
};

const mergeProducts = (
  primary: Product | null,
  secondary: Product
): Product => {
  if (!primary) {
    return { ...secondary };
  }

  const mergedTags = [
    ...(primary.allergens_tags ?? []),
    ...(secondary.allergens_tags ?? []),
  ];
  const mergedTracesTags = [
    ...(primary.traces_tags ?? []),
    ...(secondary.traces_tags ?? []),
  ];

  return {
    ...primary,
    product_name: pickRicher(primary.product_name, secondary.product_name) ?? primary.product_name,
    brands: pickRicher(primary.brands, secondary.brands),
    categories: pickRicher(primary.categories, secondary.categories),
    ingredients_text: pickRicher(primary.ingredients_text, secondary.ingredients_text),
    ingredients_text_zh: pickRicher(primary.ingredients_text_zh, secondary.ingredients_text_zh),
    ingredients_text_en: pickRicher(primary.ingredients_text_en, secondary.ingredients_text_en),
    ingredients_text_with_allergens: pickRicher(
      primary.ingredients_text_with_allergens,
      secondary.ingredients_text_with_allergens
    ),
    nutriments: { ...secondary.nutriments, ...primary.nutriments },
    nutrition_grades: pickRicher(primary.nutrition_grades, secondary.nutrition_grades),
    allergens: pickRicher(primary.allergens, secondary.allergens),
    allergens_from_ingredients: pickRicher(
      primary.allergens_from_ingredients,
      secondary.allergens_from_ingredients
    ),
    allergens_tags: [...new Set(mergedTags)],
    traces: pickRicher(primary.traces, secondary.traces),
    traces_tags: [...new Set(mergedTracesTags)],
    image_url: primary.image_url ?? secondary.image_url,
    image_front_url: primary.image_front_url ?? secondary.image_front_url,
  };
};

const needsSupplementalLookup = (product: Product | null): boolean => {
  if (!product) return true;
  return !getIngredientsText(product) || !getAllergensDisplay(product);
};

/**
 * Multi-source barcode lookup with smart fallback chain:
 * 1. Open Food Facts (world) — nutrition / ingredients / allergens
 * 2. Open Food Facts China (cn) — for 690–699 prefix when world data incomplete
 * 3. UPCitemdb (trial) — product identity (name/brand/image) when OFF has nothing,
 *    prioritised for US/Canada (00–13) prefixes. Does NOT add nutrition/ingredients.
 */
export const lookupProductByBarcode = async (
  barcode: string
): Promise<Product | null> => {
  const sources: string[] = [];
  let product: Product | null = null;

  try {
    product = await getProductFromOFF(barcode, 'world');
    if (product) {
      sources.push(SOURCE_LABELS.world);
    }
  } catch (error) {
    console.warn('OFF world lookup failed:', error);
  }

  // China-prefixed products: try cn instance to fill ingredients/allergens
  if (isChineseBarcodePrefix(barcode) && needsSupplementalLookup(product)) {
    try {
      const cnProduct = await getProductFromOFF(barcode, 'cn');
      if (cnProduct) {
        if (!sources.includes(SOURCE_LABELS.cn)) {
          sources.push(SOURCE_LABELS.cn);
        }
        product = mergeProducts(product, cnProduct);
      }
    } catch (error) {
      console.warn('OFF CN lookup failed:', error);
    }
  }

  // UPCitemdb: only when OFF found nothing (or no product name),
  // to at least identify the product. Prefer for US/Canada barcodes.
  const offHasNoIdentity = !product || !product.product_name?.trim();
  if (offHasNoIdentity && (isUsCanadaPrefix(barcode) || product === null)) {
    try {
      const upcProduct = await getProductFromUPCItemDb(barcode);
      if (upcProduct) {
        if (!sources.includes(SOURCE_LABELS.upcitemdb)) {
          sources.push(SOURCE_LABELS.upcitemdb);
        }
        product = mergeProducts(product, upcProduct);
      }
    } catch (error) {
      console.warn('UPCitemdb lookup failed:', error);
    }
  }

  if (product && sources.length > 0) {
    product.data_sources = sources;
  }

  return product;
};
