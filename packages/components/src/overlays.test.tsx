import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { hushAfterKey, hushTips, IconButton, IconLink, Menu, MenuRow, MenuRows, MenuRule, placeOf, Popover, TIPS_HUSHED } from "./index.ts";

const html = (node: React.ReactNode) => renderToStaticMarkup(node);
const dot = <svg aria-hidden="true" />;

describe("IconButton", () => {
  test("names itself with the words of its tooltip, which screen readers skip", () => {
    const out = html(<IconButton icon={dot} label="Search this room" onClick={() => {}} />);
    expect(out).toContain('aria-label="Search this room"');
    expect(out).toContain('class="wic-ib wic-focus wic-tipped wic-tip-up"');
    expect(out).toContain('<span aria-hidden="true" class="wic-tip">Search this room</span>');
  });

  test("sets a count beside the icon, and the ink when it is on", () => {
    const out = html(<IconButton icon={dot} label="Searches" count={3} on tip="down" onClick={() => {}} />);
    expect(out).toContain('<span class="wic-ib-count" aria-hidden="true">3</span>');
    expect(out).toContain("wic-tip-down wic-ib-on");
  });

  test("says it is disabled", () => {
    expect(html(<IconButton icon={dot} label="Send" disabled />)).toContain('disabled="" aria-disabled="true"');
  });

  test("as a link keeps its address and its words", () => {
    const out = html(<IconLink icon={dot} label="Home" href="/" aria-current="page" />);
    expect(out).toContain('<a href="/" aria-current="page" aria-label="Home" class="wic-ib wic-focus wic-tipped wic-tip-up">');
  });
});

describe("tooltips that focus shows", () => {
  test("Escape hushes them, a key that moves the focus wakes them, typing leaves them", () => {
    expect(hushAfterKey("Escape")).toBe(true);
    expect(hushAfterKey("Tab")).toBe(false);
    expect(hushAfterKey("ArrowDown")).toBe(false);
    expect(hushAfterKey("a")).toBeNull();
    expect(hushAfterKey("Enter")).toBeNull();
  });

  test("a click hushes them on the whole page, and Tab brings them back", () => {
    const listeners = new Map<string, (event: unknown) => void>();
    const names = new Set<string>();
    const page = {
      documentElement: { classList: { add: (name: string) => names.add(name), toggle: (name: string, on: boolean) => (on ? names.add(name) : names.delete(name)) } },
      addEventListener: (type: string, listener: (event: unknown) => void) => listeners.set(type, listener),
      removeEventListener: (type: string) => listeners.delete(type),
    } as unknown as Document;
    const stop = hushTips(page);
    listeners.get("click")?.({});
    expect(names.has(TIPS_HUSHED)).toBe(true);
    listeners.get("keydown")?.({ key: "Tab" });
    expect(names.has(TIPS_HUSHED)).toBe(false);
    listeners.get("keydown")?.({ key: "Escape" });
    expect(names.has(TIPS_HUSHED)).toBe(true);
    stop();
    expect(listeners.size).toBe(0);
  });
});

describe("Popover", () => {
  const window = { width: 1366, height: 800 };
  const sheet = { width: 240, height: 200 };

  test("opens to the right of its button, its foot on the button's foot", () => {
    const at = placeOf("right", { left: 14, top: 740, width: 44, height: 44 }, sheet, window);
    expect(at.left).toBe(66);
    expect(at.top + sheet.height).toBe(784);
  });

  test("opens on the other side when only that one has the room", () => {
    const up = placeOf("above", { left: 1300, top: 40, width: 44, height: 44 }, sheet, window);
    expect(up).toMatchObject({ left: 1366 - 240 - 8, top: 40 + 44 + 8 });
    const down = placeOf("below-end", { left: 4, top: 740, width: 44, height: 44 }, sheet, window);
    expect(down.left).toBe(8);
    expect(down.top + sheet.height).toBe(740 - 8);
  });

  test("a sheet longer than both sides takes the roomier one and its height, clear of its button", () => {
    for (const side of ["above", "below", "below-end", "right"] as const)
      for (const top of [8, 200, 420, 700]) {
        const button = { left: 300, top, width: 44, height: 44 };
        const at = placeOf(side, button, { width: 240, height: 3000 }, window);
        expect(at.top).toBeGreaterThanOrEqual(8);
        expect(at.top + at.height).toBeLessThanOrEqual(window.height - 8);
        if (side !== "right") expect(at.top >= top + 44 + 8 || at.top + at.height <= top - 8).toBe(true);
      }
  });

  test("shows only its button while closed", () => {
    const out = html(<Popover label="Cost" trigger={(open) => <button aria-expanded={open}>Cost</button>}>{() => "by day"}</Popover>);
    expect(out).toBe('<span class="wic-pop-anchor"><button aria-expanded="false">Cost</button></span>');
  });
});

describe("Menu", () => {
  test("is three dots named by its words, and nothing when it offers nothing", () => {
    const out = html(<Menu label="More for Garden" icon={dot} items={[{ label: "Rename", onSelect: () => {} }]} />);
    expect(out).toContain('aria-label="More for Garden"');
    expect(out).toContain('aria-expanded="false"');
    expect(html(<Menu label="More" icon={dot} items={[]} />)).toBe("");
  });

  test("sets a choice that destroys apart, after a rule, in red-ink", () => {
    const out = html(
      <MenuRows>
        <MenuRow>Rename</MenuRow>
        <MenuRule />
        <MenuRow danger>Put in the trash</MenuRow>
      </MenuRows>,
    );
    expect(out).toBe('<div class="wic-menu"><button type="button" class="wic-menu-item wic-focus">Rename</button><div class="wic-menu-rule" aria-hidden="true"></div><button type="button" class="wic-menu-item wic-focus wic-menu-danger">Put in the trash</button></div>');
  });
});
