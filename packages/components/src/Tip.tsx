import type { ComponentProps } from "react";
import { cx } from "./cx.ts";

/** The side of its element a tooltip opens on. */
export type TipSide = "up" | "down" | "left" | "right";

export interface TipProps extends ComponentProps<"span"> {
  /** The words of the tooltip, which the element's accessible name already says. */
  children: string;
}

/**
 * The words of an element shown on hover with a mouse and on keyboard focus, never on a touch
 * screen's leftover hover. IconButton and IconLink carry one. Any other element can, when it carries
 * `wic-tipped` and `wic-tip-<side>` and holds the Tip. The Tip is hidden from screen readers, so the
 * element needs the same words as its accessible name. An element that is expanded shows no tooltip.
 */
export function Tip({ children, className, ...rest }: TipProps) {
  return (
    <span aria-hidden="true" {...rest} className={cx("wic-tip", className)}>
      {children}
    </span>
  );
}

/** The class on the document's root while keyboard focus shows no tooltip. */
export const TIPS_HUSHED = "wic-tips-hushed";

const MOVES = new Set(["Tab", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End"]);

/** Whether a key hushes the tooltips (`true`), wakes them (`false`), or leaves them (`null`). */
export function hushAfterKey(key: string): boolean | null {
  if (key === "Escape") return true;
  if (MOVES.has(key)) return false;
  return null;
}

/**
 * Keeps the tooltips that keyboard focus shows from staying over the page once the person is done
 * with their element: Escape hides them, as WCAG 1.4.13 asks, and so does a click, after which the
 * focus that stays behind shows none. The next key that moves the focus brings them back; hover is
 * never hushed. Call it once for the page; it answers what stops it.
 */
export function hushTips(document: Document): () => void {
  const root = document.documentElement;
  const onKey = (event: KeyboardEvent) => {
    const hush = hushAfterKey(event.key);
    if (hush !== null) root.classList.toggle(TIPS_HUSHED, hush);
  };
  const onPress = () => root.classList.add(TIPS_HUSHED);
  document.addEventListener("keydown", onKey, true);
  document.addEventListener("click", onPress, true);
  return () => {
    document.removeEventListener("keydown", onKey, true);
    document.removeEventListener("click", onPress, true);
  };
}
