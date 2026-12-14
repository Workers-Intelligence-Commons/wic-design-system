// Makes `exports/` from `src/images.ts`: writes each SVG, renders each page to PNG with headless
// Chromium, and records in `exports/sources.json` the hash of the page each PNG came from, so that the
// test can tell when a PNG no longer matches its source without running Chromium.
// Chromium is found on the PATH, or named by WIC_CHROMIUM. Run `bun run build` in this package after
// a mark, a token, a font, a phrase or a layout changes, and commit what changes in `exports/`.
import { mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import { images, sourceHash, type PngImage } from "../src/images.ts";

const exportsDir = new URL("../exports/", import.meta.url).pathname;

function chromium(): string {
  const named = process.env.WIC_CHROMIUM;
  if (named) return named;
  for (const name of ["chromium", "chromium-browser", "google-chrome-stable", "google-chrome"]) {
    const found = Bun.which(name);
    if (found) return found;
  }
  throw new Error("No Chromium found: install Chromium or Google Chrome, or set WIC_CHROMIUM to its program.");
}

async function render(browser: string, work: string, image: PngImage) {
  const page = join(work, `${image.path.replaceAll("/", "_")}.html`);
  writeFileSync(page, image.html);
  const out = join(exportsDir, image.path);
  mkdirSync(dirname(out), { recursive: true });
  const args = [
    browser,
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-first-run",
    `--user-data-dir=${join(work, "profile-" + image.path.replaceAll("/", "_"))}`,
    `--force-device-scale-factor=${image.scale}`,
    `--window-size=${image.width / image.scale},${image.height / image.scale}`,
    `--screenshot=${out}`,
  ];
  if (image.transparent) args.push("--default-background-color=00000000");
  args.push(`file://${page}`);
  const run = Bun.spawn(args, { stdout: "ignore", stderr: "pipe" });
  if ((await run.exited) !== 0) throw new Error(`Chromium could not render ${image.path}: ${await new Response(run.stderr).text()}`);
}

const all = images();
const browser = chromium();
const work = mkdtempSync(join(tmpdir(), "wic-brand-"));
rmSync(exportsDir, { recursive: true, force: true });
mkdirSync(exportsDir, { recursive: true });

const sources: Record<string, string> = {};
const queue: PngImage[] = [];
for (const image of all) {
  if (image.kind === "svg") {
    mkdirSync(dirname(join(exportsDir, image.path)), { recursive: true });
    writeFileSync(join(exportsDir, image.path), image.svg);
  } else {
    sources[image.path] = sourceHash(image);
    queue.push(image);
  }
}

const parallel = 6;
await Promise.all(
  Array.from({ length: parallel }, async () => {
    for (let image = queue.shift(); image !== undefined; image = queue.shift()) await render(browser, work, image);
  }),
);
writeFileSync(join(exportsDir, "sources.json"), JSON.stringify(sources, null, 2) + "\n");
rmSync(work, { recursive: true, force: true });

const made = readdirSync(exportsDir, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).length;
console.log(`exports/: ${made} files from ${relative(process.cwd(), exportsDir) || "."}`);
