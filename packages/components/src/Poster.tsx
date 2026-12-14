import type { ReactNode } from "react";
import { cx } from "./cx.ts";

export interface PosterProps {
  /** Classes of the consumer, for its size and its place in the page. */
  className?: string | undefined;
  children: ReactNode;
}

/**
 * The main surface of a view. It sets no padding and no scrolling. Its content scrolls inside it when
 * the consumer gives it a height.
 */
export function Poster({ className, children }: PosterProps) {
  return <div className={cx("wic-poster", className)}>{children}</div>;
}
