// Measures the advance of each letter of Barriecito, the cut lettering, in Chrome, and writes
// src/letters.ts, from which a component knows how wide a word is before any browser draws it.
// Run it after the font changes: bun scripts/letters.ts (Chrome from WIC_CHROMIUM or the PATH).
import { $ } from "bun";
import { join } from "node:path";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";

const font = Buffer.from(await Bun.file(join(import.meta.dir, "../../tokens/fonts/Barriecito-Regular.woff2")).arrayBuffer());
const chars = [...Array.from({ length: 0x17f - 0x20 + 1 }, (_, i) => String.fromCodePoint(0x20 + i)), "·", "’", "‘", "“", "”", "«", "»", "…", "œ", "Œ"]
  .filter((c) => !/\p{Cc}/u.test(c));
const page = `<!doctype html><meta charset="utf-8"><style>@font-face{font-family:B;src:url(data:font/woff2;base64,${font.toString("base64")})}</style>
<pre id="out"></pre><script>document.fonts.load("100px B").then(()=>{const c=document.createElement("canvas").getContext("2d");c.font="1000px B";
const chars=${JSON.stringify(chars)};document.getElementById("out").textContent=JSON.stringify(Object.fromEntries(chars.map(ch=>[ch,Math.round(c.measureText(ch).width)])));});</script>`;
const dir = mkdtempSync(join(tmpdir(), "wic-letters-"));
writeFileSync(join(dir, "letters.html"), page);
const chrome = process.env.WIC_CHROMIUM ?? (await $`which google-chrome-stable chromium google-chrome`.nothrow().text()).split("\n")[0];
const dom = await $`${chrome} --headless=new --disable-gpu --virtual-time-budget=5000 --dump-dom file://${join(dir, "letters.html")}`.quiet().text();
const json = dom.match(/<pre id="out">(.*?)<\/pre>/s)![1].replaceAll("&amp;", "&").replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&quot;", '"');
const advances: Record<string, number> = JSON.parse(json);
writeFileSync(
  join(import.meta.dir, "../src/letters.ts"),
  `// Written by scripts/letters.ts: the advance of each letter of Barriecito, in thousandths of an em.\nexport const BARRIECITO: Record<string, number> = ${JSON.stringify(advances)};\n`,
);
console.log(Object.keys(advances).length, "letters");
