import { type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { cx } from "./cx.ts";

/** Where the sheet opens from its button. */
export type PopoverSide = "right" | "above" | "below" | "below-end";

type Box = { left: number; top: number; width: number; height: number };

/** The space kept between the sheet and its button, and between the sheet and the window's edge. */
const GAP = 8;

/** The least height a sheet is left with, so that a very short window still shows a row and its neighbour. */
const LEAST = 96;

/**
 * Where the sheet goes on the screen, and the height it may take. It opens on `side` of its button,
 * or on the other side when only that one has the room. When neither has, it takes the side with more
 * room and that room's height, inside which it scrolls, so that it never leaves the window nor covers
 * its button. A sheet beside its button may take the whole height of the window.
 */
export function placeOf(side: PopoverSide, button: Box, sheet: { width: number; height: number }, window: { width: number; height: number }): { left: number; top: number; height: number } {
  const inside = (at: number, size: number, room: number) => Math.max(GAP, Math.min(at, room - size - GAP));
  if (side === "right") {
    const height = window.height - 2 * GAP;
    const top = button.top + button.height - Math.min(sheet.height, height);
    return { left: inside(button.left + button.width + GAP, sheet.width, window.width), top: inside(top, Math.min(sheet.height, height), window.height), height };
  }
  const left = inside(side === "below-end" ? button.left + button.width - sheet.width : button.left, sheet.width, window.width);
  const above = button.top - 2 * GAP;
  const below = window.height - button.top - button.height - 2 * GAP;
  const wanted = side === "above" ? above : below;
  const other = side === "above" ? below : above;
  const stays = sheet.height <= wanted || wanted >= other;
  const up = (side === "above") === stays;
  const height = Math.max(LEAST, up ? above : below);
  const tall = Math.min(sheet.height, height);
  return { left, top: inside(up ? button.top - GAP - tall : button.top + button.height + GAP, tall, window.height), height };
}

const FOCUSABLE = 'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"]), [role="button"], [role="link"]';

export interface PopoverProps {
  /** The button, given whether the sheet is open and the way to open or close it. */
  trigger: (open: boolean, toggle: () => void) => ReactNode;
  /** The accessible name of the sheet. */
  label: string;
  /** Where the sheet opens from its button: `right` by default, `above`, `below` or `below-end`. */
  side?: PopoverSide;
  /** What the sheet holds, given the way to close it. */
  children: (close: () => void) => ReactNode;
  /** Classes of the consumer for the sheet. */
  className?: string;
}

/**
 * A small sheet that opens from the button that names it, such as a person's menu. Opening moves the
 * focus to the row in use (`aria-current`), or to the first thing the sheet holds. Escape closes it and gives the focus back to the button,
 * and a press elsewhere closes it. The sheet opens in the browser's top layer, placed on the screen
 * from its button's place, so no box around the button cuts it, covers it or moves it. It stays inside the window as the window,
 * its own content or the page around it moves: it opens on the side that has the room, and a sheet
 * longer than the room scrolls inside itself.
 */
export function Popover({ trigger, label, side = "right", children, className }: PopoverProps) {
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLSpanElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const close = (back: boolean) => {
    setOpen(false);
    if (back) anchor.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
  };
  const closeRef = useRef(close);
  closeRef.current = close;

  // The sheet goes to the browser's top layer, over everything and measured from the window: a box
  // around its button can neither cut it, cover it, nor move it, whatever that box's own styles are.
  // Without a top layer, it stays a fixed box. It takes its place again when the window or its own
  // size changes.
  useLayoutEffect(() => {
    const box = anchor.current;
    const element = sheet.current;
    if (!open || !box || !element) return;
    if (typeof element.showPopover === "function") element.showPopover();
    const place = () => {
      const button = (box.firstElementChild ?? box).getBoundingClientRect();
      // The height its content asks for, whatever height it was given before.
      const whole = element.scrollHeight + element.offsetHeight - element.clientHeight;
      const at = placeOf(side, button, { width: element.offsetWidth, height: whole }, { width: innerWidth, height: innerHeight });
      element.style.maxHeight = `${at.height}px`;
      element.style.left = `${at.left}px`;
      element.style.top = `${at.top}px`;
    };
    // The page scrolling under an open sheet moves its button; the sheet's own scrolling does not.
    const scrolled = (event: Event) => {
      if (!element.contains(event.target as Node)) place();
    };
    place();
    const watch = new ResizeObserver(place);
    watch.observe(element);
    // A menu that picks one among several opens on the one in use, even far down it.
    (element.querySelector<HTMLElement>('[aria-current="true"]') ?? element.querySelector<HTMLElement>(FOCUSABLE))?.focus();
    addEventListener("resize", place);
    document.addEventListener("scroll", scrolled, true);
    return () => {
      watch.disconnect();
      removeEventListener("resize", place);
      document.removeEventListener("scroll", scrolled, true);
    };
  }, [open, side]);

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!anchor.current?.contains(event.target as Node)) closeRef.current(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeRef.current(true);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <span ref={anchor} className="wic-pop-anchor">
      {trigger(open, () => setOpen(!open))}
      {open && (
        <div ref={sheet} popover="manual" role="dialog" aria-label={label} className={cx("wic-pop", `wic-pop-${side}`, className)}>
          {children(() => close(false))}
        </div>
      )}
    </span>
  );
}
