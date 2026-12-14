import type { ComponentProps } from "react";
import { cx } from "./cx.ts";
import type { Calm, WordsBetween } from "./rules.ts";

export type ButtonVariant = "primary" | "ink" | "quiet";

/** Any attribute of a native button goes through. `type` is `button` by default. */
export type ButtonProps<L extends string = string> = Omit<ComponentProps<"button">, "children"> & {
  /** The action, verb first. */
  label: L;
  /** `primary`, `ink` or `quiet`; `ink` by default. */
  variant?: ButtonVariant;
} & WordsBetween<L, 1, 4, "Button: one to four words"> &
  Calm<L, "Button: no exclamation mark">;

/** One action on this page. */
export function Button<const L extends string>({ label, variant = "ink", type = "button", className, ...rest }: ButtonProps<L>) {
  return (
    <button type={type} {...rest} className={cx("wic-btn", "wic-focus", `wic-btn-${variant}`, className)}>
      {label}
    </button>
  );
}
