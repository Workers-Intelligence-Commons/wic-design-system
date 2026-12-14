import type { InLowercase } from "./rules.ts";

export interface ContentsItem {
  /** An anchor on the page, such as `#funding`. */
  href: string;
  label: string;
  /** The sub-parts of this part. */
  items?: ContentsItem[];
}

export type ContentsProps<T extends string = string> = {
  /** Shown above the links, and the navigation's accessible name. */
  title: T;
  items: ContentsItem[];
} & InLowercase<T, "Contents: the title is lowercase">;

function List({ items }: { items: ContentsItem[] }) {
  return (
    <ol>
      {items.map((item) => (
        <li key={item.href}>
          <a href={item.href}>{item.label}</a>
          {item.items && item.items.length > 0 && <List items={item.items} />}
        </li>
      ))}
    </ol>
  );
}

/** The table of contents of a long page: links to its parts and their sub-parts. */
export function Contents<const T extends string>({ title, items }: ContentsProps<T>) {
  return (
    <nav className="wic-contents" aria-label={title}>
      <span className="wic-contents-title">{title}</span>
      <List items={items} />
    </nav>
  );
}
