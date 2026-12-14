import { MARKS } from "./marks.generated.ts";

import type { AtLeast24 } from "./rules.ts";

export type MarkProps<H extends number = number> = {
  /** The monogram: WPT, WIC or Wica. */
  name: "wpt" | "wic" | "wica";
  /** `two-ink`, the default, or `red` for the single-ink mark. */
  tone?: "two-ink" | "red";
  /** The height in pixels; 32 by default. A height under 24 is raised to 24. */
  height?: H;
  /** The accessible name. Without it the mark is hidden from screen readers. */
  label?: string;
} & AtLeast24<H, "Mark: at least 24px tall">;

type Shape = (typeof MARKS)[keyof typeof MARKS]["ink" | "red"][number];

const MIN_HEIGHT = 24;

function draw(shape: Shape, key: number) {
  return shape.type === "polygon" ? <polygon key={key} points={shape.points} /> : <path key={key} d={shape.d} fillRule={"fillRule" in shape ? shape.fillRule : undefined} />;
}

/** A monogram, drawn from the logo files in the inks of the current theme, so it reverses by itself on dark grounds. */
export function Mark<const H extends number = 32>({ name, tone = "two-ink", height = 32 as H, label }: MarkProps<H>) {
  const mark = MARKS[name];
  const h = Math.max(MIN_HEIGHT, height);
  const access = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg className="wic-mark" xmlns="http://www.w3.org/2000/svg" viewBox={mark.viewBox} height={h} width={(h * mark.width) / mark.height} {...access}>
      <g fill={tone === "red" ? "var(--red)" : "var(--ink)"}>{mark.ink.map(draw)}</g>
      <g fill="var(--red)">{mark.red.map(draw)}</g>
    </svg>
  );
}
