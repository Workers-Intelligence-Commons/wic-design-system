// `exports/` is made by `bun run build` with Chromium and kept in the repository. These tests say
// when it no longer matches the marks, tokens, fonts, phrases or layouts it comes from, without
// running Chromium: each SVG must be what the sources make now, and each PNG must come from the page
// the sources make now, at its size.
import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { images, sourceHash } from "../src/images.ts";

const exportsDir = new URL("../exports/", import.meta.url);
const all = images();
const sources: Record<string, string> = JSON.parse(readFileSync(new URL("sources.json", exportsDir), "utf8"));
const rebuild = "run `bun run build` in packages/brand and commit exports/";

/** The width and height a PNG file declares in its header. */
function pngSize(path: string): [number, number] {
  const bytes = readFileSync(new URL(path, exportsDir));
  return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
}

describe("exports/", () => {
  test("holds exactly the images the sources list, and sources.json", () => {
    const kept = readdirSync(exportsDir, { recursive: true, withFileTypes: true })
      .filter((e) => e.isFile())
      .map((e) => `${e.parentPath}/${e.name}`.slice(exportsDir.pathname.length))
      .sort();
    expect(kept, rebuild).toEqual([...all.map((i) => i.path), "sources.json"].sort());
  });

  for (const image of all) {
    test(`${image.path} matches its source`, () => {
      if (image.kind === "svg") {
        expect(readFileSync(new URL(image.path, exportsDir), "utf8"), rebuild).toBe(image.svg);
      } else {
        expect(sources[image.path], rebuild).toBe(sourceHash(image));
        expect(pngSize(image.path)).toEqual([image.width, image.height]);
      }
    });
  }
});
