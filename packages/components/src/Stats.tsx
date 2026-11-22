export interface Stat {
  value: string;
  label: string;
}

export interface StatsProps {
  items: Stat[];
  /** Accessible name of the group, read before the figures. */
  label?: string;
}

/** A row of a few figures in large gothic, each over its label, for the facts a reader should see first. */
export function Stats({ items, label }: StatsProps) {
  return (
    <dl className="wic-stats" aria-label={label}>
      {items.map((item, i) => (
        <div key={i} className="wic-stat">
          <dt className="wic-stat-label">{item.label}</dt>
          <dd className="wic-stat-value">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
