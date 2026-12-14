// Reads what every image is made of from the design system's own files: the marks in `marks/`, the
// colours of both themes and the fonts from the tokens package. Nothing here holds a colour or a shape.
import { readFileSync } from "node:fs";
import type { BrandId } from "./brands.ts";

const brandDir = new URL("../", import.meta.url);
const tokensDir = new URL("../../tokens/", import.meta.url);

export type Theme = "light" | "dark";
export const THEMES: readonly Theme[] = ["light", "dark"];

type ColorToken = { name: string; value: string | { light: string; dark: string } };
const tokens: { color: { tokens: ColorToken[] } } = JSON.parse(readFileSync(new URL("tokens.json", tokensDir), "utf8"));

/** A colour token's value in a theme. */
export function color(name: string, theme: Theme): string {
  const token = tokens.color.tokens.find((t) => t.name === name);
  if (token === undefined) throw new Error(`tokens.json has no colour ${name}`);
  return typeof token.value === "string" ? token.value : token.value[theme];
}

/** The inks an image uses, in one theme. */
export function inks(theme: Theme) {
  return {
    paper: color("paper", theme),
    ink: color("ink", theme),
    inkMuted: color("ink-muted", theme),
    red: color("red", theme),
    ochre: color("ochre", theme),
  };
}

export interface Mark {
  width: number;
  height: number;
  /** The shapes of the W, drawn in ink. */
  ink: string;
  /** The shapes of the rest of the name, drawn in red. */
  red: string;
}

/**
 * A monogram from `marks/<id>-mark.svg`, split into its ink and red groups, so that an image can draw
 * it in the inks of either theme. The file must hold one group in the light ink and one in the light red.
 */
export function mark(id: BrandId): Mark {
  const svg = readFileSync(new URL(`marks/${id}-mark.svg`, brandDir), "utf8");
  const root = svg.match(/<svg\b[^>]*>/)?.[0] ?? "";
  const size = (name: string) => Number(root.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1]);
  const groups = new Map([...svg.matchAll(/<g fill="([^"]+)">(.*?)<\/g>/g)].map(([, fill, body]) => [fill!.toLowerCase(), body!]));
  const ink = groups.get(color("ink", "light").toLowerCase());
  const red = groups.get(color("red", "light").toLowerCase());
  if (ink === undefined || red === undefined || groups.size !== 2) throw new Error(`${id}-mark.svg must hold one ink group and one red group`);
  return { width: size("width"), height: size("height"), ink, red };
}

/** The shapes of a mark in a theme's inks, at its own size, for use inside another SVG. */
export function markShapes(id: BrandId, theme: Theme): string {
  const m = mark(id);
  const { ink, red } = inks(theme);
  return `<g fill="${ink}">${m.ink}</g><g fill="${red}">${m.red}</g>`;
}

/** A font file of the tokens package as a data URL, so that a page renders without reading files. */
export function fontData(file: string): string {
  return `data:font/woff2;base64,${readFileSync(new URL(file, tokensDir)).toString("base64")}`;
}
