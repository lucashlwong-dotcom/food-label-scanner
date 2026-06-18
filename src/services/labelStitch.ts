import {
  cacheDirectory,
  readAsStringAsync,
  writeAsStringAsync,
  EncodingType,
} from 'expo-file-system/legacy';
import { STITCH_BASE_URL, STITCH_TIMEOUT_MS } from '../constants/stitch';
import { LLMStructuredLabel } from '../types/product';

interface StitchResponse {
  stitch_method: string;
  width: number;
  height: number;
  image_base64: string;
}

export interface StitchedLabel {
  path: string;
  method: string;
}

interface AnalyzeResponse {
  stitch_method: string;
  ocr_text: string;
  structured: LLMStructuredLabel | null;
  llm_error: string | null;
}

export interface AnalyzedLabel {
  stitchMethod: string;
  ocrText: string;
  structured: LLMStructuredLabel | null;
}

const buildForm = (photoPaths: string[]): FormData => {
  const form = new FormData();
  photoPaths.forEach((path, idx) => {
    const uri = path.startsWith('file://') ? path : `file://${path}`;
    form.append('files', {
      uri,
      name: `shot${idx}.jpg`,
      type: 'image/jpeg',
    } as unknown as Blob);
  });
  return form;
};

/**
 * v0.7.3: read photos as base64 JSON — iOS React Native FormData multipart
 * often fails silently; same pattern as ollamaVision (proven on iPhone).
 */
export const analyzeLabel = async (
  photoPaths: string[]
): Promise<AnalyzedLabel> => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), STITCH_TIMEOUT_MS);

  try {
    const images = await Promise.all(
      photoPaths.map(async (path) => {
        const uri = path.startsWith('file://') ? path : `file://${path}`;
        return readAsStringAsync(uri, { encoding: EncodingType.Base64 });
      })
    );

    const response = await fetch(`${STITCH_BASE_URL}/analyze_json`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ images }),
      signal: controller.signal,
    });

    if (!response.ok) {
      const txt = await response.text().catch(() => '');
      throw new Error(`Analyze service HTTP ${response.status}: ${txt.slice(0, 120)}`);
    }

    const data = (await response.json()) as AnalyzeResponse;
    if (!data.ocr_text) {
      throw new Error('Empty analyze response');
    }
    if (data.llm_error) {
      console.warn('Server LLM error (OCR text still available):', data.llm_error);
    }

    return {
      stitchMethod: data.stitch_method,
      ocrText: data.ocr_text,
      structured: data.structured ?? null,
    };
  } finally {
    clearTimeout(timer);
  }
};

/**
 * Legacy: upload shots and get back a stitched JPEG (saved to app cache).
 * Kept for debugging / /stitch endpoint.
 */
export const stitchLabelPhotos = async (
  photoPaths: string[]
): Promise<StitchedLabel> => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), STITCH_TIMEOUT_MS);

  try {
    const response = await fetch(`${STITCH_BASE_URL}/stitch`, {
      method: 'POST',
      body: buildForm(photoPaths),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Stitch service HTTP ${response.status}`);
    }

    const data = (await response.json()) as StitchResponse;
    if (!data.image_base64) {
      throw new Error('Empty stitch response');
    }

    const path = `${cacheDirectory}stitched-${Date.now()}.jpg`;
    await writeAsStringAsync(path, data.image_base64, {
      encoding: EncodingType.Base64,
    });

    return { path, method: data.stitch_method };
  } finally {
    clearTimeout(timer);
  }
};

/** Quick reachability check. */
export const pingStitchService = async (): Promise<boolean> => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(`${STITCH_BASE_URL}/health`, {
      signal: controller.signal,
    });
    return res.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
};
