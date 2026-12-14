import type { CSSProperties } from "react";
import { BARRIECITO } from "./letters.ts";

/** The width in em of a word set in cut lettering, a little generous to cover kerning. */
export function cutWidth(word: string): number {
  return ([...word].reduce((sum, ch) => sum + (BARRIECITO[ch] ?? 600), 0) / 1000) * 1.04;
}

/**
 * The width in em of the widest word of a text, as the custom property `--wic-word`, which the
 * stylesheet divides the column by so that the word shrinks instead of overflowing it.
 */
export function widestWord(text: string): CSSProperties {
  const widest = Math.max(0.5, ...text.split(/\s+/).map(cutWidth));
  return { "--wic-word": widest.toFixed(3) } as CSSProperties;
}
