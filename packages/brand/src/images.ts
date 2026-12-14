// Every image of the brand, as data: where it goes in `exports/`, its size, and the SVG or HTML page it
// is made from. `scripts/build.ts` renders the pages to PNG with Chromium; the test compares what this
// file makes now with what `exports/` holds, without Chromium.
import { createHash } from "node:crypto";
import { BRANDS, type Brand, type BrandId } from "./brands.ts";
import { fontData, inks, mark, markShapes, THEMES, type Theme } from "./inks.ts";

export interface SvgImage {
  kind: "svg";
  path: string;
  svg: string;
}

export interface PngImage {
  kind: "png";
  path: string;
  /** The size of the PNG, in pixels. */
  width: number;
  height: number;
  /** How many pixels per CSS pixel: the page is laid out at width / scale by height / scale. */
  scale: number;
  /** Whether the PNG keeps a transparent ground. */
  transparent: boolean;
  html: string;
}

export type Image = SvgImage | PngImage;

// Squares: the mark centred, in mark units, with room around it that depends on where it is shown.

type Room = "tight" | "clear" | "circle" | "maskable";

/**
 * The side of the square around a mark, in the mark's own units. `tight` fills the width (a browser's
 * tab icon). `clear` keeps the README's clear space of half the mark's height. `circle` fits the mark
 * inside the circle a network cuts an avatar into, and `maskable` inside the inner 80% circle a phone
 * keeps of an app icon: there the circle's edge is the margin, so a quarter of the mark's height of
 * clear space is enough, and the mark stays above the README's 24px minimum on a 48px avatar.
 */
function side(id: BrandId, room: Room): number {
  const { width: w, height: h } = mark(id);
  const inCircle = Math.hypot(w + h / 2, 1.5 * h);
  if (room === "tight") return Math.max(w, h);
  if (room === "clear") return Math.max(w + h, 2 * h);
  if (room === "circle") return inCircle;
  return inCircle / 0.8;
}

const round = (n: number) => Math.round(n * 10) / 10;

/** A square SVG of a mark, on the theme's paper when `ground` is set. `theme: "auto"` follows the system. */
function squareSvg(id: BrandId, theme: Theme | "auto", room: Room, ground: boolean, size?: number): string {
  const m = mark(id);
  const l = side(id, room);
  const x = round((m.width - l) / 2);
  const y = round((m.height - l) / 2);
  const dims = size === undefined ? `width="${round(l)}" height="${round(l)}"` : `width="${size}" height="${size}"`;
  const paper = (t: Theme) => (ground ? `<rect x="${x}" y="${y}" width="${round(l)}" height="${round(l)}" fill="${inks(t).paper}"/>` : "");
  const body =
    theme === "auto"
      ? `<style>.dark{display:none}@media (prefers-color-scheme:dark){.light{display:none}.dark{display:inline}}</style>` +
        `<g class="light">${paper("light")}${markShapes(id, "light")}</g><g class="dark">${paper("dark")}${markShapes(id, "dark")}</g>`
      : paper(theme) + markShapes(id, theme);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${round(l)} ${round(l)}" ${dims}>${body}</svg>\n`;
}

/** A page that shows only one SVG at the full size of the PNG. */
function svgPage(svg: string, size: number): string {
  return `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:transparent}svg{display:block;width:${size}px;height:${size}px}</style></head><body>${svg}</body></html>`;
}

// Posters: the phrase in cut lettering with cut bars, laid out per format.

const FONTS =
  `@font-face{font-family:Barriecito;src:url(${fontData("fonts/Barriecito-Regular.woff2")})}` +
  `@font-face{font-family:Caslon;font-style:italic;src:url(${fontData("fonts/LibreCaslonText-Italic.woff2")})}`;

/** A cut bar: a scrap of one ink with the README's slightly irregular edges. */
interface Bar {
  ink: "ink" | "ochre" | "red";
  left: number;
  top: number;
  width: number;
  height: number;
  tilt: number;
}

interface Layout {
  /** The page's size in CSS pixels. */
  width: number;
  height: number;
  /** The box the credit and the phrase sit in; the rest of the page stays silent. */
  box: { left: number; top: number; right: number; bottom: number };
  /** Where the box puts its content vertically. */
  align: "start" | "center";
  /** Whether the mark sits on the credit's line, before it. */
  withMark: boolean;
  credit: number;
  word: number;
  bigWord: number;
  bars: Bar[];
}

/** The phrase as words, every third larger and every fourth in ink, as the Slogan component sets them. */
const words = (phrase: string) =>
  phrase
    .split(/\s+/)
    .map((w) => `<span>${w.replace(/'/g, "&rsquo;")}</span>`)
    .join("");

function posterPage(brand: Brand, theme: Theme, layout: Layout): string {
  const c = inks(theme);
  const m = mark(brand.id);
  const markHeight = Math.round(layout.credit * 2.6);
  const markWidth = Math.round((m.width / m.height) * markHeight);
  const markSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${m.width} ${m.height}" width="${markWidth}" height="${markHeight}">${markShapes(brand.id, theme)}</svg>`;
  const { box } = layout;
  const bars = layout.bars
    .map((b) => `<span class="bar" style="left:${b.left}px;top:${b.top}px;width:${b.width}px;height:${b.height}px;background:${c[b.ink]};transform:rotate(${b.tilt}deg)"></span>`)
    .join("");
  return (
    `<!doctype html><html><head><meta charset="utf-8"><style>${FONTS}` +
    `html,body{margin:0}` +
    `.page{position:relative;width:${layout.width}px;height:${layout.height}px;background:${c.paper};overflow:hidden}` +
    `.box{position:absolute;left:${box.left}px;top:${box.top}px;width:${box.right - box.left}px;height:${box.bottom - box.top}px;display:flex;flex-direction:column;justify-content:${layout.align === "center" ? "center" : "flex-start"}}` +
    `.credit{display:flex;align-items:center;gap:${Math.round(layout.credit * 0.9)}px;font-family:Caslon;font-style:italic;font-size:${layout.credit}px;color:${c.inkMuted};margin-bottom:${Math.round(layout.credit * 0.9)}px}` +
    `.credit svg{display:block}` +
    `h1{margin:0;font-family:Barriecito;font-weight:400;font-size:${layout.word}px;line-height:.95;color:${c.red};display:flex;flex-wrap:wrap;column-gap:${Math.round(layout.word * 0.3)}px;align-items:baseline}` +
    `h1 span:nth-child(3n){font-size:${layout.bigWord}px}h1 span:nth-child(4n){color:${c.ink}}` +
    `.bar{position:absolute;clip-path:polygon(0 18%,100% 0,99% 82%,1% 100%)}` +
    `</style></head><body><div class="page">${bars}<div class="box">` +
    `<div class="credit">${layout.withMark ? markSvg : ""}<span>${brand.credit}</span></div>` +
    `<h1>${words(brand.phrase)}</h1></div></div></body></html>`
  );
}

/**
 * A link preview or a repository's preview on GitHub: the mark and the credit at the top left, the
 * phrase under them, and bars around the silence on the right.
 */
function card(width: number, height: number): Layout {
  const pad = Math.round(width * 0.067);
  return {
    width,
    height,
    box: { left: pad, top: Math.round(height * 0.11), right: width - pad, bottom: height - Math.round(height * 0.14) },
    align: "start",
    withMark: true,
    credit: Math.round(height * 0.054),
    word: Math.round(height * 0.17),
    bigWord: Math.round(height * 0.205),
    bars: [
      { ink: "ink", left: pad, top: Math.round(height * 0.93), width: Math.round(width * 0.25), height: 14, tilt: -1 },
      { ink: "ink", left: width - Math.round(width * 0.225), top: Math.round(height * 0.14), width: Math.round(width * 0.15), height: 18, tilt: 6 },
      { ink: "ochre", left: width - Math.round(width * 0.217), top: Math.round(height * 0.84), width: Math.round(width * 0.092), height: 40, tilt: -3 },
      { ink: "ochre", left: Math.round(pad * 0.75), top: Math.round(height * 0.05), width: 50, height: 16, tilt: -3 },
    ],
  };
}

/**
 * A banner of three by one, for X, Mastodon and Bluesky. The network lays the avatar over the lower
 * left and crops the top and bottom on phones, so the phrase sits on the right, clear of both.
 */
const banner: Layout = {
  width: 1500,
  height: 500,
  box: { left: 560, top: 80, right: 1420, bottom: 420 },
  align: "center",
  withMark: false,
  credit: 28,
  word: 84,
  bigWord: 104,
  bars: [
    { ink: "ink", left: 96, top: 104, width: 230, height: 16, tilt: -3 },
    { ink: "ochre", left: 360, top: 92, width: 64, height: 26, tilt: 4 },
    { ink: "ink", left: 560, top: 440, width: 320, height: 10, tilt: -1 },
    { ink: "ochre", left: 1300, top: 404, width: 110, height: 34, tilt: -3 },
  ],
};

/**
 * The cover of a page of an organisation on LinkedIn, six by one. The page's logo lies over the lower
 * left, so the phrase sits on the right, on one line where it fits.
 */
const linkedinCover: Layout = {
  width: 2100,
  height: 350,
  box: { left: 640, top: 50, right: 2000, bottom: 300 },
  align: "center",
  withMark: false,
  credit: 26,
  word: 60,
  bigWord: 74,
  bars: [
    { ink: "ink", left: 120, top: 90, width: 260, height: 16, tilt: -3 },
    { ink: "ochre", left: 420, top: 76, width: 70, height: 28, tilt: 4 },
    { ink: "ochre", left: 1880, top: 270, width: 120, height: 34, tilt: -3 },
  ],
};

/** Every image of every brand, in both themes. */
export function images(): Image[] {
  const out: Image[] = [];
  const png = (path: string, size: [number, number], scale: number, html: string, transparent = false) =>
    out.push({ kind: "png", path, width: size[0], height: size[1], scale, transparent, html });

  for (const brand of BRANDS) {
    const id = brand.id;
    out.push({ kind: "svg", path: `app-icon/${id}.svg`, svg: squareSvg(id, "auto", "tight", false) });
    for (const theme of THEMES) {
      const name = `${id}-${theme}`;
      const avatar = squareSvg(id, theme, "circle", true);
      out.push({ kind: "svg", path: `avatar/${name}.svg`, svg: avatar });
      for (const size of [1000, 400]) png(`avatar/${name}-${size}.png`, [size, size], 1, svgPage(squareSvg(id, theme, "circle", true, size), size));

      png(`banner/${name}-1500x500.png`, [1500, 500], 1, posterPage(brand, theme, banner));
      png(`banner/${name}-3000x1000.png`, [3000, 1000], 2, posterPage(brand, theme, banner));
      png(`linkedin-cover/${name}-4200x700.png`, [4200, 700], 2, posterPage(brand, theme, linkedinCover));
      png(`link-preview/${name}-1200x630.png`, [1200, 630], 1, posterPage(brand, theme, card(1200, 630)));
      png(`github-preview/${name}-1280x640.png`, [1280, 640], 1, posterPage(brand, theme, card(1280, 640)));

      png(`app-icon/${name}-32.png`, [32, 32], 1, svgPage(squareSvg(id, theme, "tight", false, 32), 32), true);
      for (const size of [180, 192, 512]) png(`app-icon/${name}-${size}.png`, [size, size], 1, svgPage(squareSvg(id, theme, "clear", true, size), size));
      png(`app-icon/${name}-maskable-512.png`, [512, 512], 1, svgPage(squareSvg(id, theme, "maskable", true, 512), 512));
    }
  }
  return out;
}

/** What a PNG is made from, as a hash: `exports/sources.json` keeps it for every PNG. */
export const sourceHash = (image: PngImage) =>
  createHash("sha256").update(`${image.width}x${image.height}@${image.scale}${image.transparent ? "t" : ""}\n${image.html}`).digest("hex");
