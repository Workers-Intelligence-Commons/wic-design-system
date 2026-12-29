import type { ReactNode } from "react";

import type { InLowercase } from "./rules.ts";
import { useComponentWords } from "./words.ts";

export type NoticeProps<T extends string = string> = {
  /** The label; "honest status" by default. */
  title?: T;
  /** The text. */
  children: ReactNode;
} & InLowercase<T, "Notice: the title is lowercase">;

/** What readers must know before trusting anything else on the page, as an aside. */
export function Notice<const T extends string = never>({ title, children }: NoticeProps<T>) {
  const words = useComponentWords();
  return (
    <aside className="wic-notice">
      <span className="wic-notice-label">{title ?? words.notice}</span>
      <p className="wic-notice-body">{children}</p>
    </aside>
  );
}
