import type { ComponentProps } from "react";
import type { ButtonVariant } from "./Button.tsx";
import { cx } from "./cx.ts";
import type { Calm, WordsBetween } from "./rules.ts";

/** Any attribute of a link goes through, such as `target` and `rel`. */
export type ButtonLinkProps<L extends string = string> = Omit<ComponentProps<"a">, "children"> & {
  /** Where the link goes. */
  href: string;
  /** The action, verb first. */
  label: L;
  /** The same variants as a Button; `ink` by default. */
  variant?: ButtonVariant;
} & WordsBetween<L, 1, 4, "ButtonLink: one to four words"> &
  Calm<L, "ButtonLink: no exclamation mark">;

/** A Button rendered as a real link, for an action that opens a page. */
export function ButtonLink<const L extends string>({ label, variant = "ink", className, ...rest }: ButtonLinkProps<L>) {
  return (
    <a {...rest} className={cx("wic-btn", "wic-focus", `wic-btn-${variant}`, className)}>
      {label}
    </a>
  );
}
