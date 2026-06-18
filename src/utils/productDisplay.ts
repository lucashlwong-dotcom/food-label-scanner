import { Product } from '../types/product';

const VALID_NUTRI_SCORES = new Set(['a', 'b', 'c', 'd', 'e']);

/** Round nutriment values for display (1 decimal place). */
export const formatNutriment = (value: number, unit: string): string => {
  const rounded = Math.round(value * 10) / 10;
  return `${rounded} ${unit}`;
};

export const isValidNutriScore = (grade?: string): boolean => {
  if (!grade) return false;
  return VALID_NUTRI_SCORES.has(grade.toLowerCase());
};

/** OFF tag e.g. "en:gluten" → "Gluten" */
export const formatAllergenTag = (tag: string): string => {
  const name = tag.replace(/^[a-z]{2}:/, '').replace(/-/g, ' ');
  if (!name) return tag;
  return name.charAt(0).toUpperCase() + name.slice(1);
};

export const getIngredientsText = (product: Product): string | null => {
  return (
    product.ingredients_text_zh?.trim() ||
    product.ingredients_text_with_allergens?.trim() ||
    product.ingredients_text_en?.trim() ||
    product.ingredients_text?.trim() ||
    null
  );
};

export const getAllergensDisplay = (product: Product): string | null => {
  const parts: string[] = [];

  if (product.allergens?.trim()) {
    parts.push(product.allergens.trim());
  }

  if (product.allergens_from_ingredients?.trim()) {
    parts.push(product.allergens_from_ingredients.trim());
  }

  if (product.allergens_tags?.length) {
    const tags = product.allergens_tags.map(formatAllergenTag).join('、');
    if (tags) parts.push(tags);
  }

  if (product.traces?.trim()) {
    parts.push(`可能含 / May contain: ${product.traces.trim()}`);
  } else if (product.traces_tags?.length) {
    const traces = product.traces_tags.map(formatAllergenTag).join('、');
    if (traces) parts.push(`可能含 / May contain: ${traces}`);
  }

  return parts.length > 0 ? parts.join('\n') : null;
};

export const hasNutriments = (product: Product): boolean => {
  const n = product.nutriments;
  if (!n) return false;
  return Object.values(n).some((v) => v !== undefined && v !== null);
};

export const isProductDataIncomplete = (product: Product): boolean =>
  !getIngredientsText(product) || !getAllergensDisplay(product);
