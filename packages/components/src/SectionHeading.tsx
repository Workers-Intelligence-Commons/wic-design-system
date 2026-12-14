import type { ReactNode } from "react";
import type { InLowercase } from "./rules.ts";

export type SectionHeadingProps<K extends string = string> = {
  /** A few words above the heading, part of the heading, so screen readers read both. */
  kicker?: K;
  /** `2`, the default, for a section, or `3` for a part of one. */
  level?: 2 | 3;
  /** The heading. */
  children: ReactNode;
} & InLowercase<K, "SectionHeading: the kicker is lowercase">;

/** The heading of a section or of a part of one. */
export function SectionHeading<const K extends string = never>({ kicker, level = 2, children }: SectionHeadingProps<K>) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <Heading className="wic-heading">
      {kicker && <span className="wic-heading-kicker">{kicker}</span>}
      {children}
    </Heading>
  );
}
