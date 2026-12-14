export interface Stat {
  /** The figure, as written. */
  value: string;
  label: string;
}

import type { ItemsBetween } from "./rules.ts";

export type StatsProps<I extends readonly Stat[] = readonly Stat[]> = {
  /** The figures, in order. */
  items: I;
  /** Accessible name of the group, read before the figures. */
  label?: string;
} & ItemsBetween<I, 2, 4, "Stats: two to four figures">;

/** A row of a few figures, each with its label, for the facts a reader should see first. */
export function Stats<const I extends readonly Stat[]>({ items, label }: StatsProps<I>) {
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
