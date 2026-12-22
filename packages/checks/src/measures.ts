// The rules of the README that only a drawn page can show. `installMeasures` runs inside the page,
// before or after its own scripts, and gives the page `wicMeasures`, whose functions return the
// problems they find as sentences. A project opens its pages in Chromium at each of `WIDTHS`, in
// each of `THEMES`, and fails when a measure returns a problem.

export type MeasureOptions = {
  /**
   * The page is a page of a site, read from top to bottom, rather than a screen of an app: it
   * then also gives the eye something to land on before its paragraphs.
   */
  readonly page?: boolean;
  /** Elements left out of every measure, such as a part drawn by another library. */
  readonly skip?: string;
  /**
   * Boxes of running text that a person or a model wrote, such as a reply written in Markdown. A
   * link or a disabled box inside one sits in its lines, which set its size, so it is no target;
   * and its words are theirs, so the rules on italic and on words do not hold in it.
   */
  readonly prose?: string;
};

export type Measures = {
  /** Scrolling is vertical only, and nothing a person can click is cut at the side. */
  readonly sideways: () => string[];
  /** Every click target is at least 44 by 44 pixels. */
  readonly targets: () => string[];
  /**
   * Cut lettering is only for the page's title and a cover, at 56px or more, 36px or more on a
   * narrow screen (560px or less), unless a word would not fit.
   */
  readonly cutLettering: () => string[];
  /** One `h1`, and headings never skip a level. */
  readonly headings: () => string[];
  /** Italic is for a few words, never a sentence. */
  readonly italic: () => string[];
  /** At most one red button and one slogan. */
  readonly once: () => string[];
  /** Text holds 4.5:1 against its ground, 3:1 when it is large. */
  readonly contrast: () => string[];
  /** No emoji and no exclamation mark in what a person reads. */
  readonly words: () => string[];
  /** A mark is at least 24px tall. */
  readonly marks: () => string[];
  /** A page of two sections or more gives the eye something to land on before its paragraphs. */
  readonly wall: () => string[];
  /** Every measure that applies, each problem prefixed by the measure's name. */
  readonly all: () => string[];
};

declare global {
  var wicMeasures: Measures;
}

/**
 * Playwright and similar tools send this function's source into the page, so it uses nothing from
 * outside it, and its helpers stay inside it.
 */
export function installMeasures(options: MeasureOptions = {}): void {
  const INTERACTIVE = [
    "a[href]",
    "button",
    'input:not([type="hidden"])',
    "select",
    "textarea",
    "summary",
    '[role="button"]',
    '[role="link"]',
    '[role="tab"]',
    '[role="menuitem"]',
    '[role="option"]',
    '[role="checkbox"]',
    '[role="radio"]',
    '[role="switch"]',
    '[tabindex]:not([tabindex="-1"])',
  ].join(", ");

  const skipped = (element: Element) => (options.skip ? element.closest(options.skip) !== null : false);

  /** An element as a person reading a failure finds it: tag, role, and name or text. */
  const describe = (element: Element): string => {
    const name = element.getAttribute("aria-label") ?? element.getAttribute("title") ?? element.textContent ?? "";
    const role = element.getAttribute("role");
    const short = name.replace(/\s+/gu, " ").trim().slice(0, 60);
    return `${element.tagName.toLowerCase()}${role ? `[role=${role}]` : ""}${short ? ` "${short}"` : ""}`;
  };

  /** Whether an element shows on the page, so that a person can reach it. */
  const shown = (element: Element): boolean => {
    if (skipped(element)) return false;
    if (element.closest('[aria-hidden="true"], [inert]')) return false;
    const style = getComputedStyle(element);
    if (style.visibility === "hidden" || style.display === "none" || Number(style.opacity) === 0) return false;
    const box = element.getBoundingClientRect();
    return box.width > 0 && box.height > 0;
  };

  /** The part of an element's box a person sees, cut by the window and every box that clips it. */
  const visibleBox = (element: Element) => {
    const box = element.getBoundingClientRect();
    let left = Math.max(box.left, 0);
    let right = Math.min(box.right, innerWidth);
    let top = Math.max(box.top, 0);
    let bottom = Math.min(box.bottom, innerHeight);
    let fixed = getComputedStyle(element).position === "fixed";
    for (let around = element.parentElement; around && !fixed; around = around.parentElement) {
      const style = getComputedStyle(around);
      const clip = around.getBoundingClientRect();
      if (style.overflowX !== "visible") {
        left = Math.max(left, clip.left);
        right = Math.min(right, clip.right);
      }
      if (style.overflowY !== "visible") {
        top = Math.max(top, clip.top);
        bottom = Math.min(bottom, clip.bottom);
      }
      fixed = style.position === "fixed";
    }
    return { width: right - left, height: bottom - top };
  };

  const interactive = (root: ParentNode = document) => [...root.querySelectorAll<HTMLElement>(INTERACTIVE)].filter(shown);

  /** The elements that hold text of their own, with that text. */
  const texts = (): { element: HTMLElement; text: string }[] => {
    const found = new Map<HTMLElement, string>();
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = (node.nodeValue ?? "").trim();
      const element = node.parentElement;
      if (!text || !element || element.closest("script, style, noscript, template") || !shown(element)) continue;
      found.set(element, `${found.get(element) ?? ""} ${text}`.trim());
    }
    return [...found].map(([element, text]) => ({ element, text }));
  };

  const sideways = (): string[] => {
    const problems: string[] = [];
    const page = document.documentElement;
    if (page.scrollWidth > innerWidth) problems.push(`the page is ${page.scrollWidth}px wide in a window ${innerWidth}px wide`);
    for (const element of document.querySelectorAll<HTMLElement>("body *")) {
      if (skipped(element)) continue;
      const style = getComputedStyle(element);
      if (style.display === "none") continue;
      const scrolls = style.overflowX === "auto" || style.overflowX === "scroll";
      if (scrolls && element.scrollWidth > element.clientWidth + 1)
        problems.push(`${describe(element)} scrolls sideways: ${element.scrollWidth}px of content in ${element.clientWidth}px`);
    }
    for (const element of interactive()) {
      const box = element.getBoundingClientRect();
      const seen = visibleBox(element);
      if (seen.width > 0 && seen.height > 0 && seen.width < box.width - 1)
        problems.push(`${describe(element)} is cut at the side: ${Math.round(seen.width)} of its ${Math.round(box.width)}px show`);
    }
    return problems;
  };

  /** A link inside a line of text, whose size the line sets, as the WCAG leave out. */
  const inLine = (element: HTMLElement) => {
    if (options.prose && element.closest(options.prose) && element.matches("a, :disabled")) return true;
    if (!element.matches("a")) return false;
    const block = element.parentElement;
    if (!block) return false;
    const own = [...block.childNodes].some((node) => node !== element && (node.textContent ?? "").trim() !== "");
    return own && getComputedStyle(element).display === "inline";
  };

  /** The box a click reaches an element in: a field's box with the boxes of its labels. */
  const targetBox = (element: HTMLElement) => {
    const boxes = [element.getBoundingClientRect(), ...[...((element as HTMLInputElement).labels ?? [])].map((l) => l.getBoundingClientRect())];
    const width = Math.max(...boxes.map((b) => b.right)) - Math.min(...boxes.map((b) => b.left));
    const height = Math.max(...boxes.map((b) => b.bottom)) - Math.min(...boxes.map((b) => b.top));
    return { width, height };
  };

  const targets = (): string[] => {
    const problems: string[] = [];
    for (const element of interactive()) {
      if (inLine(element)) continue;
      const box = targetBox(element);
      if (box.width < 43.5 || box.height < 43.5)
        problems.push(`${describe(element)} is ${Math.round(box.width)} by ${Math.round(box.height)}px, under 44 by 44`);
    }
    return problems;
  };

  const cutLettering = (): string[] => {
    const problems: string[] = [];
    // The page's title is its h1, whether the design system's PageTitle or Slogan draws it or not.
    const allowed = '.wic-page-title-text, .wic-w, .wic-slogan-text, .wic-poster, h1, [role="heading"][aria-level="1"]';
    for (const { element } of texts()) {
      const style = getComputedStyle(element);
      if (!/barriecito/iu.test(style.fontFamily)) continue;
      if (!element.closest(allowed)) {
        problems.push(`${describe(element)} is set in cut lettering, which is only for the page's title and a cover`);
        continue;
      }
      const size = parseFloat(style.fontSize);
      // A narrow screen lets a short title keep to one line at a smaller size.
      const least = window.innerWidth <= 560 ? 36 : 56;
      if (size >= least - 0.5) continue;
      // Smaller is allowed only when the widest word fills its column.
      const word = parseFloat(style.getPropertyValue("--wic-word"));
      // The column is the box the lettering's size is measured against: its nearest size container.
      let box: HTMLElement | null = element.parentElement;
      while (box && getComputedStyle(box).containerType === "normal") box = box.parentElement;
      const pad = box ? getComputedStyle(box) : null;
      const column = box && pad ? box.clientWidth - parseFloat(pad.paddingLeft) - parseFloat(pad.paddingRight) : 0;
      if (!(word > 0 && Math.abs(size * word - column) < column * 0.03 + 2))
        problems.push(`${describe(element)} is set in cut lettering at ${Math.round(size)}px, under ${least}px, though its words fit`);
    }
    return problems;
  };

  const headings = (): string[] => {
    const problems: string[] = [];
    // A heading not drawn at all, such as one in a closed dialog, is out of the outline; one cut
    // down to a pixel for screen readers stays in it.
    const drawn = (h: HTMLElement) => h.getClientRects().length > 0 && getComputedStyle(h).visibility !== "hidden" && !h.closest('[aria-hidden="true"], [inert]');
    const all = [...document.querySelectorAll<HTMLElement>("h1, h2, h3, h4, h5, h6")].filter((h) => !skipped(h) && drawn(h));
    const ones = all.filter((h) => h.tagName === "H1");
    if (ones.length !== 1) problems.push(`the page has ${ones.length} h1 instead of one`);
    let last = 0;
    for (const heading of all) {
      const level = Number(heading.tagName[1]);
      if (last > 0 && level > last + 1) problems.push(`${describe(heading)} is an h${level} after an h${last}, skipping a level`);
      last = level;
    }
    return problems;
  };

  /** Text whose words the interface did not write: code, a field's value, a box of `prose`. */
  const notOurs = (element: Element) =>
    element.closest("pre, code, kbd, samp, textarea, input") !== null || (options.prose ? element.closest(options.prose) !== null : false);

  const italic = (): string[] => {
    const problems: string[] = [];
    for (const element of document.querySelectorAll<HTMLElement>("body *")) {
      if (!shown(element) || notOurs(element)) continue;
      const style = getComputedStyle(element);
      if (style.fontStyle !== "italic") continue;
      const parent = element.parentElement;
      if (parent && getComputedStyle(parent).fontStyle === "italic") continue;
      const text = (element.textContent ?? "").replace(/\s+/gu, " ").trim();
      const count = text.split(" ").filter(Boolean).length;
      if (count > 8 || (count > 3 && /[.!?]$/u.test(text)))
        problems.push(`${describe(element)} sets a sentence in italic, which is for a few words`);
    }
    return problems;
  };

  const once = (): string[] => {
    const problems: string[] = [];
    const red = [...document.querySelectorAll(".wic-btn-primary")].filter(shown);
    if (red.length > 1) problems.push(`${red.length} red buttons show instead of one at most: ${red.map(describe).join(", ")}`);
    const slogans = [...document.querySelectorAll(".wic-slogan")].filter(shown);
    if (slogans.length > 1) problems.push(`${slogans.length} slogans show instead of one at most`);
    return problems;
  };

  /** A colour as red, green, blue and alpha from 0 to 1, or null when the browser writes another form. */
  const rgba = (colour: string): [number, number, number, number] | null => {
    const m = colour.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/u);
    return m ? [Number(m[1]) / 255, Number(m[2]) / 255, Number(m[3]) / 255, m[4] === undefined ? 1 : Number(m[4])] : null;
  };
  const luminance = ([r, g, b]: [number, number, number, number]) => {
    const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  };
  /**
   * Whether a part drawn before or after an element covers it, as the cut sheet of a button or a
   * card does, rather than decorating it, as the dash before an item of a list does.
   */
  const covers = (at: Element, pseudo: string) => {
    const style = getComputedStyle(at, pseudo);
    if (style.content === "none" || style.content === "normal") return false;
    const box = at.getBoundingClientRect();
    return parseFloat(style.width) >= box.width * 0.9 && parseFloat(style.height) >= box.height * 0.9;
  };

  /** The ground a text sits on: the first fill found going out from it, a cut sheet's included. */
  const ground = (element: Element): [number, number, number, number] | null => {
    for (let at: Element | null = element; at; at = at.parentElement) {
      // The sheet painted last is the one seen: the higher of the two, and `::after` when level.
      // The other is often the shadow of a cut sheet, in another ink.
      const height = (pseudo: string) => parseInt(getComputedStyle(at!, pseudo).zIndex, 10) || 0;
      const sheets = height("::before") > height("::after") ? ["::before", "::after"] : ["::after", "::before"];
      for (const pseudo of sheets) {
        const fill = rgba(getComputedStyle(at, pseudo).backgroundColor);
        if (fill && fill[3] > 0.9 && covers(at, pseudo)) return fill;
      }
      const fill = rgba(getComputedStyle(at).backgroundColor);
      if (fill && fill[3] > 0.9) return fill;
      if (getComputedStyle(at).backgroundImage !== "none") return null;
    }
    return rgba(getComputedStyle(document.body).backgroundColor) ?? [1, 1, 1, 1];
  };

  const contrast = (): string[] => {
    const problems: string[] = [];
    for (const { element } of texts()) {
      // A text kept for screen readers only, cut down to a pixel, is not seen, so has no contrast.
      const box = element.getBoundingClientRect();
      if (box.width <= 1 || box.height <= 1) continue;
      const style = getComputedStyle(element);
      const ink = rgba(style.color);
      const paper = ground(element);
      if (!ink || !paper || ink[3] < 0.9) continue;
      const [a, b] = [luminance(ink), luminance(paper)].sort((x, y) => y - x) as [number, number];
      const ratio = (a + 0.05) / (b + 0.05);
      const size = parseFloat(style.fontSize);
      const large = size >= 24 || (size >= 18.6 && Number(style.fontWeight) >= 700);
      const needed = large ? 3 : 4.5;
      if (ratio < needed - 0.05) problems.push(`${describe(element)} holds ${ratio.toFixed(2)}:1 against its ground, under ${needed}:1`);
    }
    return problems;
  };

  const words = (): string[] => {
    const problems: string[] = [];
    for (const { element, text } of texts()) {
      if (notOurs(element)) continue;
      // ©, ® and ™ are signs of the law, which Unicode also lists among pictographs.
      if (/\p{Extended_Pictographic}/u.test(text.replace(/[■✕○©®™]/gu, ""))) problems.push(`${describe(element)} holds an emoji`);
      if (text.includes("!")) problems.push(`${describe(element)} holds an exclamation mark`);
    }
    return problems;
  };

  const marks = (): string[] =>
    [...document.querySelectorAll(".wic-mark")]
      .filter(shown)
      .filter((mark) => mark.getBoundingClientRect().height < 23.5)
      .map((mark) => `${describe(mark)} is ${Math.round(mark.getBoundingClientRect().height)}px tall, under 24px`);

  /** A page of two sections or more; a short page, such as a contact page, is not a wall. */
  const wall = (): string[] => {
    if (!options.page) return [];
    const main = document.querySelector("main") ?? document.body;
    if ([...main.querySelectorAll("h2")].filter(shown).length < 2) return [];
    // An article, whose title is inside an <article>, is read from start to end like a letter.
    if (main.querySelector("article h1")) return [];
    // A page's contents is a list of its headings, which gives the eye nothing to land on.
    const landing = [...main.querySelectorAll(".wic-stats, .wic-sheet, .wic-notice, ol, .wic-poster, .wic-slogan")].some(
      (found) => shown(found) && !found.closest(".wic-contents, nav"),
    );
    return landing ? [] : ["the page is paragraphs under headings alone: it has no Stats, Sheet, Notice or numbered list"];
  };

  const named = { sideways, targets, cutLettering, headings, italic, once, contrast, words, marks, wall };
  const all = () => Object.entries(named).flatMap(([name, measure]) => measure().map((problem) => `${name}: ${problem}`));
  globalThis.wicMeasures = { ...named, all };
}
