import type { ComponentProps, ReactNode } from "react";
import { cx } from "./cx.ts";
import { Tip, type TipSide } from "./Tip.tsx";

interface IconCommon {
  /** The icon, drawn in `currentColor`. */
  icon: ReactNode;
  /** The words of the tooltip and of the accessible name. */
  label: string;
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

export interface IconButtonProps extends IconCommon, Omit<ComponentProps<"button">, "children"> {}

/** An icon alone as a button, with its words in a tooltip and in its accessible name. */
export function IconButton({ icon, label, tip, count, word, on, type = "button", className, disabled, ...rest }: IconButtonProps) {
  const common = { icon, label, tip, count, word, on };
  return (
    <button type={type} aria-label={label} disabled={disabled} aria-disabled={disabled === true || undefined} {...rest} className={look(common, className)}>
      <Inside {...common} />
    </button>
  );
}

export interface IconLinkProps extends IconCommon, Omit<ComponentProps<"a">, "children"> {}

/** An icon alone as a link, with its words in a tooltip and in its accessible name. */
export function IconLink({ icon, label, tip, count, word, on, className, ...rest }: IconLinkProps) {
  const common = { icon, label, tip, count, word, on };
  return (
    <a aria-label={label} {...rest} className={look(common, className)}>
      <Inside {...common} />
    </a>
  );
}
