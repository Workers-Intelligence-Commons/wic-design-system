import type { ReactNode } from "react";
import { cx } from "./cx.ts";
import { type ComponentWords, useComponentWords } from "./words.ts";

export type ToolCallState = "running" | "awaiting_approval" | "done" | "error";

export interface ToolCallProps {
  /** The tool's name. */
  name: string;
  state: ToolCallState;
  /** A short note, given while the call runs. */
  progress?: string | undefined;
  /** The input and output, shown when the slip is unfolded, usually `<pre>` blocks. */
  children?: ReactNode;
}

const STATE = {
  running: { glyph: "○", word: "toolRunning" },
  awaiting_approval: { glyph: "○", word: "toolAwaitingApproval" },
  done: { glyph: "■", word: "toolDone" },
  error: { glyph: "✕", word: "toolError" },
} as const satisfies Record<ToolCallState, { glyph: string; word: keyof ComponentWords }>;

/** One call a model made to a tool. It stays folded until the person opens it. */
export function ToolCall({ name, state, progress, children }: ToolCallProps) {
  const words = useComponentWords();
  const { glyph, word } = STATE[state];
  return (
    <details className={cx("wic-tool", `wic-tool-${state}`)}>
      <summary className="wic-tool-head wic-focus">
        <span className="wic-tool-name">{name}</span>
        <span className="wic-tool-state">
          <span aria-hidden="true">{glyph}</span>
          {words[word]}
        </span>
        {progress && <span className="wic-tool-progress">{progress}</span>}
      </summary>
      {children && <div className="wic-tool-body">{children}</div>}
    </details>
  );
}
