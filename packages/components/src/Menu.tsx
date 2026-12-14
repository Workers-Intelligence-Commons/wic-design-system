import type { ComponentProps, ReactNode } from "react";
import { cx } from "./cx.ts";
import { IconButton } from "./IconButton.tsx";
import { Popover } from "./Popover.tsx";
import type { TipSide } from "./Tip.tsx";

/** One choice of a menu. */
export interface MenuItem {
  label: string;
  /** Destroys something: it is set in red-ink and stands last, after a rule. */
  danger?: boolean;
  onSelect: () => void;
}

/** The rows of a menu, for a menu that draws its rows itself. */
export function MenuRows({ children }: { children: ReactNode }) {
  return <div className="wic-menu">{children}</div>;
}

/** The rule that sets a destructive choice apart from the others. */
export function MenuRule() {
  return <div className="wic-menu-rule" aria-hidden="true" />;
}

export interface MenuRowProps extends ComponentProps<"button"> {
  /** Destroys something: it is set in red-ink. */
  danger?: boolean | undefined;
}

/** One choice, as a row of words. */
export function MenuRow({ danger, type = "button", className, ...rest }: MenuRowProps) {
  return <button type={type} {...rest} className={cx("wic-menu-item", "wic-focus", danger && "wic-menu-danger", className)} />;
}

export interface MenuProps {
  /** The words of the button and of the menu, such as "More for Garden". */
  label: string;
  /** The icon of the button, three dots. */
  icon: ReactNode;
  /** The side the button's tooltip opens on; `left` by default. */
  tip?: TipSide;
  /** The choices; destructive ones come last, after a rule. */
  items?: MenuItem[];
  /**
   * The rows themselves, for a menu whose rows are not plain choices, drawn with MenuRows, MenuRow
   * and MenuRule. It receives the function that closes the menu. It replaces `items`.
   */
  children?: (close: () => void) => ReactNode;
}

/**
 * What something offers besides its one action, in words, behind a button with three dots. With
 * `items`, choosing a row closes the menu, and the menu puts destructive choices last itself. It
 * renders nothing when it has neither `items` nor `children`.
 */
export function Menu({ label, icon, tip = "left", items = [], children }: MenuProps) {
  if (children === undefined && items.length === 0) return null;
  const plain = items.filter((item) => !item.danger);
  const danger = items.filter((item) => item.danger);
  return (
    <Popover label={label} side="below-end" trigger={(open, toggle) => <IconButton icon={icon} label={label} tip={tip} aria-expanded={open} on={open} onClick={toggle} />}>
      {(close) => (
        <MenuRows>
          {children !== undefined
            ? children(close)
            : [...plain, ...danger].map((item, i) => (
                <MenuRowWithRule key={item.label} rule={item.danger === true && i === plain.length && plain.length > 0} item={item} close={close} />
              ))}
        </MenuRows>
      )}
    </Popover>
  );
}

function MenuRowWithRule({ rule, item, close }: { rule: boolean; item: MenuItem; close: () => void }) {
  return (
    <>
      {rule && <MenuRule />}
      <MenuRow
        danger={item.danger}
        onClick={() => {
          close();
          item.onSelect();
        }}
      >
        {item.label}
      </MenuRow>
    </>
  );
}
