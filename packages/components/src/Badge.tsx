import type { ReactNode } from "react";

export type BadgeStatus = "admitted" | "refused" | "pending" | "license" | "neutral";

export interface BadgeProps {
  /**
   * `admitted`, `refused` and `pending` show their glyph and word. `license` shows `children` as a
   * license name. `neutral`, the default, shows `children` alone.
   */
  status?: BadgeStatus;
  /** Replaces the status's word. */
  children?: ReactNode;
}

const GLYPH: Partial<Record<BadgeStatus, string>> = { admitted: "■", refused: "✕", pending: "○" };
const WORD: Partial<Record<BadgeStatus, string>> = { admitted: "admitted", refused: "refused", pending: "pending" };

/** The status of a source in one word with its glyph, or a license name. */
export function Badge({ status = "neutral", children }: BadgeProps) {
  const glyph = GLYPH[status];
  return (
    <span className={`wic-badge wic-badge-${status}`}>
      {glyph && <span aria-hidden="true">{glyph}</span>}
      {children ?? WORD[status]}
    </span>
  );
}
