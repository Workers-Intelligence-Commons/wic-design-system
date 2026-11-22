export interface ContentsItem {
  href: string;
  label: string;
  items?: ContentsItem[];
}

export interface ContentsProps {
  title: string;
  items: ContentsItem[];
}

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

/** The table of contents of a long page: links to its parts, at most two levels deep. */
export function Contents({ title, items }: ContentsProps) {
  return (
    <nav className="wic-contents" aria-label={title}>
      <span className="wic-contents-title">{title}</span>
      <List items={items} />
    </nav>
  );
}
