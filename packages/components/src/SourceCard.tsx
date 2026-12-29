import { Badge } from "./Badge.tsx";
import { useComponentWords } from "./words.ts";

/** Each fact that is not given is left out. */
export interface SourceCardProps {
  name: string;
  /** `pending` by default. */
  status?: "admitted" | "refused" | "pending";
  license?: string;
  credit?: string;
  revision?: string;
  checksum?: string;
  /** The decision, shown under the label "decision". */
  decidedBy?: string;
}

/** One record of the provenance ledger: a source's name, its status and its known facts. */
export function SourceCard({ name, status = "pending", license, credit, revision, checksum, decidedBy }: SourceCardProps) {
  const words = useComponentWords();
  const rows = (
    [
      [words.license, license],
      [words.credit, credit],
      [words.revision, revision],
      [words.checksum, checksum],
      [words.decision, decidedBy],
    ] as const
  ).filter(([, value]) => value);
  return (
    <article className="wic-source">
      <header className="wic-source-head">
        <h3 className="wic-source-name">{name}</h3>
        <Badge status={status} />
      </header>
      <dl>
        {rows.map(([label, value], i) => [<dt key={`${i}-t`}>{label}</dt>, <dd key={`${i}-d`}>{value}</dd>])}
      </dl>
    </article>
  );
}
