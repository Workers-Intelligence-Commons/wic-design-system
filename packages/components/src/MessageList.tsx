import { type ReactNode, useLayoutEffect, useRef } from "react";
import { useComponentWords } from "./words.ts";

export interface MessageListProps {
  /** The accessible name of the log; "Messages" by default. */
  label?: string | undefined;
  /**
   * Whether the list keeps its end in view by itself; `false` for a page that decides what stays in
   * view.
   */
  follow?: boolean | undefined;
  /** The Messages. */
  children: ReactNode;
}

/** Distance under which the reader counts as being at the bottom of the list. */
const BOTTOM_PX = 40;

const reducedMotion = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * The messages of a conversation, as a log that scrolls in the height the consumer gives it. It opens
 * at its end, and follows its end while a reply streams unless the reader has scrolled up. It glides
 * there, or jumps when the reader asks for reduced motion.
 */
export function MessageList({ label, follow = true, children }: MessageListProps) {
  const words = useComponentWords();
  const ref = useRef<HTMLDivElement>(null);
  const atBottom = useRef(true);
  const lastTop = useRef(0);
  const shown = useRef(false);
  // Runs after every render, so a reply that grows while streaming keeps the list following its
  // end, unless the reader has scrolled up to read. The first render lands at the end at once; the
  // following ones glide there.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !follow || !atBottom.current) return;
    const top = el.scrollHeight - el.clientHeight;
    if (!shown.current || reducedMotion() || typeof el.scrollTo !== "function") el.scrollTop = top;
    else if (top - el.scrollTop > 1) el.scrollTo({ top, behavior: "smooth" });
    shown.current = true;
  });
  return (
    <div
      ref={ref}
      className="wic-messages"
      role="log"
      aria-label={label ?? words.messages}
      tabIndex={0}
      onScroll={(e) => {
        const el = e.currentTarget;
        // Only a move up comes from the reader: the glide to the end only goes down.
        if (el.scrollTop < lastTop.current - 2) atBottom.current = false;
        if (el.scrollHeight - el.scrollTop - el.clientHeight < BOTTOM_PX) atBottom.current = true;
        lastTop.current = el.scrollTop;
      }}
    >
      {children}
    </div>
  );
}
