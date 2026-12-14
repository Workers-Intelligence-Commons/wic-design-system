import { type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { cx } from "./cx.ts";

/** Where the sheet opens from its button. */
export type PopoverSide = "right" | "above" | "below" | "below-end";

type Box = { left: number; top: number; width: number; height: number };

/** The space kept between the sheet and its button, and between the sheet and the window's edge. */
const GAP = 8;

/** Where the sheet goes on the screen: on `side` of its button, moved back inside the window when it would leave it. */
export function placeOf(side: PopoverSide, button: Box, sheet: { width: number; height: number }, window: { width: number; height: number }): { left: number; top: number } {
  const wanted =
    side === "right"
      ? { left: button.left + button.width + GAP, top: button.top + button.height - sheet.height }
      : side === "above"
        ? { left: button.left, top: button.top - GAP - sheet.height }
        : side === "below"
          ? { left: button.left, top: button.top + button.height + GAP }
          : { left: button.left + button.width - sheet.width, top: button.top + button.height + GAP };
  const inside = (at: number, size: number, room: number) => Math.max(GAP, Math.min(at, room - size - GAP));
  return { left: inside(wanted.left, sheet.width, window.width), top: inside(wanted.top, sheet.height, window.height) };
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
 * focus to the first thing the sheet holds. Escape closes it and gives the focus back to the button,
 * and a press elsewhere closes it. The sheet is placed on the screen from its button's place, so a
 * box that scrolls or clips around the button never cuts it, and it stays inside the window as the
 * window or its own content changes size.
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

  // The sheet is placed on the screen from its button's place, so that a box that scrolls or clips
  // around the button never cuts it. It takes its place again when the window or its own size changes.
  useLayoutEffect(() => {
    const box = anchor.current;
    const element = sheet.current;
    if (!open || !box || !element) return;
    const place = () => {
      const button = (box.firstElementChild ?? box).getBoundingClientRect();
      const at = placeOf(side, button, { width: element.offsetWidth, height: element.offsetHeight }, { width: innerWidth, height: innerHeight });
      element.style.left = `${at.left}px`;
      element.style.top = `${at.top}px`;
    };
    place();
    const watch = new ResizeObserver(place);
    watch.observe(element);
    element.querySelector<HTMLElement>(FOCUSABLE)?.focus();
    addEventListener("resize", place);
    return () => {
      watch.disconnect();
      removeEventListener("resize", place);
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
        <div ref={sheet} role="dialog" aria-label={label} className={cx("wic-pop", `wic-pop-${side}`, className)}>
          {children(() => close(false))}
        </div>
      )}
    </span>
  );
}
