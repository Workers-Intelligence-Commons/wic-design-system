import { useComponentWords } from "./words.ts";

export interface SkeletonProps {
  /** How many lines stand for the text; three by default. */
  lines?: number | undefined;
  /** What screen readers hear; "Loading" by default. */
  label?: string | undefined;
}

/** Stands where text is about to appear while it loads. */
export function Skeleton({ lines = 3, label }: SkeletonProps) {
  const words = useComponentWords();
  return (
    <div className="wic-skeleton" role="status" aria-label={label ?? words.loading}>
      {Array.from({ length: lines }, (_, i) => (
        <span key={i} className="wic-skeleton-line" />
      ))}
    </div>
  );
}
