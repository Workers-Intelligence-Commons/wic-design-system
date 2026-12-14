import { widestWord } from "./longest.ts";
import type { Calm, InLowercase, WordsBetween } from "./rules.ts";

export type PageTitleProps<T extends string = string, K extends string = string> = {
  /** The page's name. */
  text: T;
  /** A few lowercase words above the name, part of the heading. */
  kicker?: K;
} & WordsBetween<T, 1, 4, "PageTitle: one to four words"> &
  Calm<T, "PageTitle: no exclamation mark"> &
  InLowercase<K, "PageTitle: the kicker is lowercase">;

/** The h1 of a page that has no Slogan: its name in cut lettering, with a red bar cut under it. */
export function PageTitle<const T extends string, const K extends string = never>({ text, kicker }: PageTitleProps<T, K>) {
  return (
    <header className="wic-page-title">
      <span className="wic-bar wic-page-title-bar" aria-hidden="true" />
      <h1 className="wic-page-title-text" style={widestWord(text)}>
        {kicker && <span className="wic-page-title-kicker">{kicker}</span>}
        {text}
      </h1>
    </header>
  );
}
