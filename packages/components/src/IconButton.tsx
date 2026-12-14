import type { ComponentProps, ReactNode } from "react";
import { cx } from "./cx.ts";
import type { Calm, WordsBetween } from "./rules.ts";
import { Tip, type TipSide } from "./Tip.tsx";

interface IconCommon<L extends string = string> {
  /** The icon, such as one from wic-icons, drawn in `currentColor`. */
  icon: ReactNode;
  /** The words of the tooltip and of the accessible name, which are always the same. */
  label: L;
  /** The side the tooltip opens on; `up` by default. */
  tip?: TipSide;
  /** A number beside the icon, such as how many calls of one kind a reply made. */
  count?: number | undefined;
  /** A word beside the icon, for the rare button whose word is useful on most visits. */
  word?: string | undefined;
  /** Sets the button in ink, for the tab shown, the button pressed or what it opened. */
  on?: boolean | undefined;
}

function look({ tip, on }: IconCommon, className: string | undefined) {
  return cx("wic-ib", "wic-focus", "wic-tipped", `wic-tip-${tip ?? "up"}`, on && "wic-ib-on", className);
}

function Inside({ icon, label, count, word }: IconCommon) {
  return (
    <>
      {icon}
      {word !== undefined && <span className="wic-ib-word">{word}</span>}
      {count !== undefined && (
        <span className="wic-ib-count" aria-hidden="true">
          {count}
        </span>
      )}
      <Tip>{label}</Tip>
    </>
  );
}

/** The rules of an icon's words. */
type IconWords<L extends string> = WordsBetween<L, 1, 6, "IconButton: six words or fewer"> & Calm<L, "IconButton: no exclamation mark">;

/**
 * Any other attribute of a button goes through, such as `onClick`, `aria-expanded` or `data-*`,
 * except an accessible name, which is the label.
 */
export type IconButtonProps<L extends string = string> = IconCommon<L> &
  Omit<ComponentProps<"button">, "children" | "aria-label" | "aria-labelledby"> &
  IconWords<L>;

/** An icon alone as a button, with its words in a tooltip and in its accessible name. */
export function IconButton<const L extends string>({ icon, label, tip, count, word, on, type = "button", className, disabled, ...rest }: IconButtonProps<L>) {
  const common = { icon, label, tip, count, word, on };
  return (
    <button type={type} disabled={disabled} aria-disabled={disabled === true || undefined} {...rest} aria-label={label} className={look(common, className)}>
      <Inside {...common} />
    </button>
  );
}

/** Any other attribute of a link goes through, such as `href`, except an accessible name, which is the label. */
export type IconLinkProps<L extends string = string> = IconCommon<L> &
  Omit<ComponentProps<"a">, "children" | "aria-label" | "aria-labelledby"> &
  IconWords<L>;

/** An icon alone as a link, with its words in a tooltip and in its accessible name. */
export function IconLink<const L extends string>({ icon, label, tip, count, word, on, className, ...rest }: IconLinkProps<L>) {
  const common = { icon, label, tip, count, word, on };
  return (
    <a {...rest} aria-label={label} className={look(common, className)}>
      <Inside {...common} />
    </a>
  );
}
