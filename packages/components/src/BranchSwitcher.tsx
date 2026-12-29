import { useComponentWords } from "./words.ts";

export interface BranchSwitcherProps {
  /** The version shown, from zero. */
  index: number;
  /** How many versions there are. */
  count: number;
  /** Receives the index of the version to show. */
  onPick: (index: number) => void;
  /** The accessible name of the group; "Versions" by default. */
  label?: string | undefined;
}

/**
 * Moves between the versions of one message, after an edit or a new reply, with an arrow on each side
 * of the count. It renders nothing while there is a single version. The arrow past either end is
 * disabled.
 */
export function BranchSwitcher({ index, count, onPick, label }: BranchSwitcherProps) {
  const words = useComponentWords();
  if (count < 2) return null;
  return (
    <span className="wic-branches" role="group" aria-label={label ?? words.versions}>
      <button type="button" className="wic-branches-step wic-focus" aria-label={words.previousVersion} disabled={index <= 0} onClick={() => onPick(index - 1)}>
        ‹
      </button>
      <span className="wic-branches-count">
        {index + 1} / {count}
      </span>
      <button type="button" className="wic-branches-step wic-focus" aria-label={words.nextVersion} disabled={index >= count - 1} onClick={() => onPick(index + 1)}>
        ›
      </button>
    </span>
  );
}
