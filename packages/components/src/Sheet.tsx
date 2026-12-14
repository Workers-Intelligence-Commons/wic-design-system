import type { ReactNode } from "react";
import { cx } from "./cx.ts";
import type { Calm, WordsBetween } from "./rules.ts";

export type SheetProps<T extends string = string> = {
  /** The ink of the strip: `ink` by default, `red` or `ochre`. */
  tone?: "ink" | "red" | "ochre";
  /** The heading of the sheet. */
  title: T;
  /** Paragraphs, a short list, actions. */
  children: ReactNode;
} & WordsBetween<T, 1, 2, "Sheet: a title of one or two words"> &
  Calm<T, "Sheet: no exclamation mark">;

/** One option among a few parallel ones. */
export function Sheet<const T extends string>({ tone = "ink", title, children }: SheetProps<T>) {
  return (
    <article className={cx("wic-sheet", tone !== "ink" && `wic-sheet-${tone}`)}>
      <h3 className="wic-sheet-title">{title}</h3>
      {children}
    </article>
  );
}
