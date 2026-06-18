import { OCRBlock } from '../types/product';

const normalizeLine = (line: string): string =>
  line.trim().replace(/\s+/g, ' ').toLowerCase();

/** Merge multiple ML Kit OCR texts; drop duplicate lines (round-label overlap). */
export const mergeOcrTexts = (texts: string[]): string => {
  const seen = new Set<string>();
  const mergedLines: string[] = [];

  for (const text of texts) {
    for (const line of text.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed) {
        continue;
      }
      const key = normalizeLine(trimmed);
      if (seen.has(key)) {
        continue;
      }
      seen.add(key);
      mergedLines.push(trimmed);
    }
  }

  return mergedLines.join('\n');
};

/** Concatenate OCR blocks from each capture (order preserved). */
export const mergeOcrBlocks = (blockGroups: OCRBlock[][]): OCRBlock[] =>
  blockGroups.flat();
