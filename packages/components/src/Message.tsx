import type { ReactNode } from "react";
import { cx } from "./cx.ts";
import { type ComponentWords, useComponentWords } from "./words.ts";

export type MessageEnd = "interrupted" | "failed";

export interface MessageProps {
  /** Who wrote it: the person (`user`) or the model (`assistant`). */
  from: "user" | "assistant";
  /** The label above the message; "you" or "assistant" by default. */
  label?: string | undefined;
  /** The label is for screen readers alone: for when the place or a figure says who wrote it. */
  labelHidden?: boolean | undefined;
  /** The message is still being written: it ends with a cursor and is marked busy. */
  streaming?: boolean | undefined;
  /** How an unfinished message ended, said with its glyph and word. */
  end?: MessageEnd | undefined;
  /** Quiet buttons and a BranchSwitcher, under the text. */
  actions?: ReactNode;
  /**
   * A short line about the message (its model, its timings), at the end of the actions, shown while
   * the message has the pointer or the focus. A tap focuses the message on a touch screen. Screen
   * readers always read it.
   */
  details?: ReactNode;
  /** Arrives pasted: for a message written while the reader watches, not for one already there. */
  entering?: boolean | undefined;
  /** The paragraphs. */
  children: ReactNode;
}

const LABEL = { user: "you", assistant: "assistant" } as const satisfies Record<MessageProps["from"], keyof ComponentWords>;
const END = {
  interrupted: { glyph: "○", word: "messageInterrupted" },
  failed: { glyph: "✕", word: "messageFailed" },
} as const satisfies Record<MessageEnd, { glyph: string; word: keyof ComponentWords }>;

/** One message of a conversation between a person and a model. */
export function Message({ from, label, labelHidden = false, streaming = false, end, actions, details, entering = false, children }: MessageProps) {
  const words = useComponentWords();
  return (
    <article
      className={cx("wic-message", `wic-message-${from}`, end && `wic-message-${end}`, entering && "wic-enter")}
      aria-busy={streaming || undefined}
      // A tap focuses the message, which shows its details on a touch screen; no stop for the Tab key.
      tabIndex={details ? -1 : undefined}
    >
      <span className={labelHidden ? "wic-unseen" : "wic-message-label"}>{label ?? words[LABEL[from]]}</span>
      <div className="wic-message-body">
        {children}
        {streaming && <span className="wic-message-cursor" aria-hidden="true" />}
      </div>
      {end && (
        <p className="wic-message-end">
          <span aria-hidden="true">{END[end].glyph}</span>
          {words[END[end].word]}
        </p>
      )}
      {(actions || details) && (
        <div className="wic-message-actions">
          {actions}
          {details && <span className="wic-message-details">{details}</span>}
        </div>
      )}
    </article>
  );
}
