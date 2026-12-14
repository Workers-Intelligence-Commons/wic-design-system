import { cx } from "./cx.ts";
import { widestWord } from "./longest.ts";
import type { Calm, InLowercase, WordsBetween } from "./rules.ts";

export type SloganProps<T extends string = string, K extends string = string> = {
  /** The slogan, kept whole as the heading's accessible name. */
  text: T;
  /** A few lowercase words above the slogan. */
  kicker?: K;
  /** `red` by default, or `ink`. */
  tone?: "red" | "ink";
} & WordsBetween<T, 1, 6, "Slogan: six words or fewer"> &
  Calm<T, "Slogan: no exclamation mark"> &
  InLowercase<K, "Slogan: the kicker is lowercase">;

/** A phrase set as the page's main heading (`h1`). */
export function Slogan<const T extends string, const K extends string = never>({ text, kicker, tone = "red" }: SloganProps<T, K>) {
  return (
    <section className={cx("wic-slogan", tone === "ink" && "wic-slogan-ink")}>
      <span className="wic-bar wic-bar-1" aria-hidden="true" />
      <span className="wic-bar wic-bar-2" aria-hidden="true" />
      <span className="wic-bar wic-bar-3" aria-hidden="true" />
      <span className="wic-bar wic-bar-4" aria-hidden="true" />
      {kicker && <span className="wic-slogan-kicker">{kicker}</span>}
      <h1 className="wic-slogan-text" aria-label={text}>
        {text.split(/\s+/).map((word, i) => (
          <span key={i} className="wic-w" style={widestWord(word)}>
            {word}
          </span>
        ))}
      </h1>
    </section>
  );
}
