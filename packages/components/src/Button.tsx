import type { ComponentProps, MouseEvent } from "react";
import { cx } from "./cx.ts";
import type { Calm, WordsBetween } from "./rules.ts";

export type ButtonVariant = "primary" | "ink" | "quiet";

/** Any attribute of a native button goes through. `type` is `button` by default. */
export type ButtonProps<L extends string = string> = Omit<ComponentProps<"button">, "children"> & {
  /** The action, verb first. */
  label: L;
  /** `primary`, `ink` or `quiet`; `ink` by default. */
  variant?: ButtonVariant;
  /**
   * What it was pressed for is under way. It keeps its ink and the focus, shows a strip that runs under
   * its words, and takes no other press. It wins over `disabled`, so the buttons beside it can be
   * disabled by the same work while the one pressed shows that it took.
   */
  busy?: boolean | undefined;
} & WordsBetween<L, 1, 4, "Button: one to four words"> &
  Calm<L, "Button: no exclamation mark">;

/** One action on this page. */
export function Button<const L extends string>({ label, variant = "ink", type = "button", busy = false, disabled, onClick, className, ...rest }: ButtonProps<L>) {
  const press = busy ? (event: MouseEvent<HTMLButtonElement>) => event.preventDefault() : onClick;
  return (
    <button type={type} {...rest} {...(busy ? { "aria-busy": true, "aria-disabled": true } : { disabled })} onClick={press} className={cx("wic-btn", "wic-focus", `wic-btn-${variant}`, className)}>
      {label}
    </button>
  );
}
