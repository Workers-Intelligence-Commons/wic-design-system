import type { ReactNode } from "react";

export type StatusKind = "running" | "waiting" | "offline" | "done";

export interface StatusProps {
  /** `running` is announced to screen readers; the others are not. */
  kind: StatusKind;
  /** Replaces the word of the kind, such as "server offline". */
  children?: ReactNode;
}

const GLYPH: Record<StatusKind, string> = { running: "○", waiting: "○", offline: "✕", done: "■" };
const WORD: Record<StatusKind, string> = { running: "running", waiting: "waiting", offline: "offline", done: "done" };

/** The state of a conversation or of what serves it, in one word with its glyph. */
export function Status({ kind, children }: StatusProps) {
  return (
    <span className={`wic-status wic-status-${kind}`} role={kind === "running" ? "status" : undefined}>
      <span aria-hidden="true">{GLYPH[kind]}</span>
      {children ?? WORD[kind]}
    </span>
  );
}
