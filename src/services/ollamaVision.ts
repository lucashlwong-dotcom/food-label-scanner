import {
  readAsStringAsync,
  EncodingType,
} from 'expo-file-system/legacy';
import {
  OLLAMA_BASE_URL,
  OLLAMA_MODEL,
  OLLAMA_TIMEOUT_MS,
} from '../constants/ollama';
import { LLMStructuredLabel } from '../types/product';

interface OllamaChatResponse {
  message?: { content?: string };
  error?: string;
}

const SYSTEM_PROMPT = `You are a food label expert for Hong Kong Traditional Chinese users. Analyze the product label image and extract structured data.
Respond with ONLY valid JSON (no markdown, no explanation) in this exact shape:
{
  "product_name": "product name in Traditional Chinese (Hong Kong), or original if already Chinese, or null",
  "ingredients": "full ingredients list in Traditional Chinese (translate if English/other language, keep original if already Chinese), or null",
  "allergens": "allergen warnings in Traditional Chinese, or null",
  "traces": "may-contain traces info in Traditional Chinese, or null",
  "nutrition": {
    "energy_100g": number or null,
    "fat_100g": number or null,
    "saturated_fat_100g": number or null,
    "carbohydrates_100g": number or null,
    "sugars_100g": number or null,
    "proteins_100g": number or null,
    "salt_100g": number or null
  },
  "ingredient_explanations": [
    {"name": "ingredient name", "explanation": "one-sentence Traditional Chinese explanation of purpose/function, or '未能解釋' if cannot explain"}
  ]
}

CRITICAL RULES:
- Use per-100g values when visible. Numbers only (no units in JSON values).
- PRESERVE DECIMAL POINTS EXACTLY: if label shows "4.6 g", you MUST output 4.6, NOT 46.
- Output Traditional Chinese (Hong Kong style 繁體中文) for all text fields except when original label is already Chinese.
- ingredient_explanations: provide brief Chinese functional explanation for each ingredient/additive (e.g. "檸檬酸 = 酸度調節劑"). If cannot explain, use "未能解釋".`;

const buildUserPrompt = (mlKitHint?: string, imageCount = 1): string => {
  const multiNote =
    imageCount > 1
      ? `These are ${imageCount} photos of the SAME product label (often curved/round packaging). Combine ALL visible information into one unified result; do not duplicate ingredients.\n\n`
      : '';

  if (mlKitHint?.trim()) {
    return `${multiNote}Extract food label data from ${imageCount > 1 ? 'these images' : 'this image'}. ML Kit OCR hint (merged from multiple shots, may contain errors — verify against images):\n${mlKitHint.trim()}`;
  }
  return `${multiNote}Extract food label data from ${imageCount > 1 ? 'these images' : 'this image'}.`;
};

const readImageBase64 = async (photoPath: string): Promise<string> => {
  const uri = photoPath.startsWith('file://') ? photoPath : `file://${photoPath}`;
  return readAsStringAsync(uri, { encoding: EncodingType.Base64 });
};

const parseStructuredLabel = (raw: string): LLMStructuredLabel | null => {
  const trimmed = raw.trim();
  const jsonMatch = trimmed.match(/\{[\s\S]*\}/);
  if (!jsonMatch) return null;

  try {
    const parsed = JSON.parse(jsonMatch[0]) as LLMStructuredLabel;
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
};

const hasStructuredContent = (label: LLMStructuredLabel): boolean =>
  Boolean(
    label.product_name?.trim() ||
      label.ingredients?.trim() ||
      label.allergens?.trim() ||
      label.traces?.trim() ||
      (label.nutrition &&
        Object.values(label.nutrition).some((v) => v != null)) ||
      (label.ingredient_explanations && label.ingredient_explanations.length > 0)
  );

export interface OllamaVisionResult {
  structured: LLMStructuredLabel;
  rawResponse: string;
}

/**
 * Send one or more label photos to local Ollama llava:7b for structured extraction.
 * @throws on network / timeout / unparseable response
 */
export const analyzeLabelWithOllama = async (
  photoPath: string,
  options?: { mlKitHint?: string }
): Promise<OllamaVisionResult> =>
  analyzeLabelsWithOllama([photoPath], options);

export const analyzeLabelsWithOllama = async (
  photoPaths: string[],
  options?: { mlKitHint?: string }
): Promise<OllamaVisionResult> => {
  if (photoPaths.length === 0) {
    throw new Error('No photos provided');
  }

  const base64Images = await Promise.all(photoPaths.map(readImageBase64));
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), OLLAMA_TIMEOUT_MS);

  try {
    const response = await fetch(`${OLLAMA_BASE_URL}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        model: OLLAMA_MODEL,
        stream: false,
        format: 'json',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          {
            role: 'user',
            content: buildUserPrompt(options?.mlKitHint, photoPaths.length),
            images: base64Images,
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`Ollama HTTP ${response.status}`);
    }

    const data = (await response.json()) as OllamaChatResponse;
    if (data.error) {
      throw new Error(data.error);
    }

    const content = data.message?.content?.trim();
    if (!content) {
      throw new Error('Empty Ollama response');
    }

    const structured = parseStructuredLabel(content);
    if (!structured || !hasStructuredContent(structured)) {
      throw new Error('Could not parse structured label from Ollama');
    }

    return { structured, rawResponse: content };
  } finally {
    clearTimeout(timer);
  }
};

/** Quick reachability check (for future UI; not used in hot path). */
export const pingOllama = async (): Promise<boolean> => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(`${OLLAMA_BASE_URL}/api/tags`, {
      signal: controller.signal,
    });
    return res.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
};
