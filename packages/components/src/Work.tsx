import { type ReactNode, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { cx } from "./cx.ts";
import { useComponentWords } from "./words.ts";

export interface TurnProps {
  /** The figure of who speaks, such as an avatar, in a column of its own; without it the column goes too. */
  figure?: ReactNode;
  /** The Work, the Messages and what waits for the reader, in order. */
  children: ReactNode;
}

/** What one speaker did and said in answer to the reader, beside its figure. */
export function Turn({ figure, children }: TurnProps) {
  return (
    <div className={cx("wic-turn", Boolean(figure) && "wic-turn-figured")}>
      {figure && <div className="wic-turn-figure">{figure}</div>}
      <div className="wic-turn-body">{children}</div>
    </div>
  );
}

export interface WorkProps {
  /** Who worked, for screen readers. */
  speaker: string;
  /** How long it worked, or what it does now. */
  title: string;
  /** What it did, in a few words. */
  summary?: string | undefined;
  /** What went wrong, shown whether the work is open or not. */
  alert?: string | undefined;
  /** The work goes on: each change of the title is read aloud. */
  running?: boolean | undefined;
  open: boolean;
  /** Receives the line that was pressed, for a page that brings what opens into view. */
  onToggle: (line: HTMLElement) => void;
  /** A button beside the line, such as the one that stops the work. */
  action?: ReactNode;
  /** The Steps and StepTexts, in the order they happened. Without any, the line alone shows. */
  children?: ReactNode;
}

/** The steps of a piece of work, folded behind one line that says how long it took and what it did. */
export function Work({ speaker, title, summary, alert, running = false, open, onToggle, action, children }: WorkProps) {
  const id = useId();
  const toggle = useRef<HTMLButtonElement>(null);
  const steps = useRef<HTMLDivElement>(null);
  const folding = useFolding(open);
  const shown = open || folding;
  // The line takes the focus of a step that folds away with the rest.
  useLayoutEffect(() => {
    if (!open && steps.current?.contains(document.activeElement)) toggle.current?.focus({ preventScroll: true });
  }, [open]);
  const line = (
    <>
      <span className="wic-work-title">{title}</span>
      {summary && <span className="wic-work-summary">{summary}</span>}
      {alert && <span className="wic-work-alert">{alert}</span>}
    </>
  );
  return (
    <div className="wic-work">
      <div className={cx("wic-work-head", shown && children !== undefined && "wic-work-head-open")}>
        <span className="wic-unseen">{speaker}</span>
        {running && (
          <span className="wic-unseen" role="status">
            {title}
          </span>
        )}
        {children ? (
          <button ref={toggle} type="button" className="wic-work-line wic-focus" aria-expanded={open} aria-controls={id} onClick={(event) => onToggle(event.currentTarget)}>
            <span className="wic-caret" aria-hidden="true" />
            <span className="wic-work-words">{line}</span>
          </button>
        ) : (
          <div className="wic-work-line wic-work-words" aria-hidden={running || undefined}>
            {line}
          </div>
        )}
        {action}
      </div>
      {children && (
        <div id={id} ref={steps} className={cx("wic-work-fold", !open && "wic-work-folding")}>
          {shown && <ol className="wic-work-steps">{children}</ol>}
        </div>
      )}
    </div>
  );
}

/** How long the steps stay drawn while they fold away, a little over `motion-paste`. */
const FOLD_MS = 260;

/** Whether what was open is still folding away. */
function useFolding(open: boolean): boolean {
  const [drawn, setDrawn] = useState(open);
  useEffect(() => {
    if (open) return setDrawn(true);
    const timer = setTimeout(() => setDrawn(false), FOLD_MS);
    return () => clearTimeout(timer);
  }, [open]);
  return drawn;
}

export interface StepProps {
  /** A picture of the kind of step, hidden from screen readers. */
  icon: ReactNode;
  /** What was done, in daily words. */
  title: string;
  /** What came of it or how it begins, on the same line. */
  note?: string | undefined;
  /** It went wrong: the line turns red, and a screen reader hears it. */
  failed?: boolean | undefined;
  /** Arrives pasted: for a step that comes while the reader watches. */
  entering?: boolean | undefined;
  open: boolean;
  /** Receives the line that was pressed, for a page that brings what opens into view. */
  onToggle: (line: HTMLElement) => void;
  /** The whole of it, drawn only while the step is open. */
  children?: ReactNode;
}

/** One step of a Work, which opens on its own. */
export function Step({ icon, title, note, failed = false, entering = false, open, onToggle, children }: StepProps) {
  const words = useComponentWords();
  const id = useId();
  return (
    <li className={cx("wic-step", failed && "wic-step-failed", entering && "wic-enter")}>
      <button type="button" className="wic-step-line wic-focus" aria-expanded={open} aria-controls={id} onClick={(event) => onToggle(event.currentTarget)}>
        <span className="wic-step-icon" aria-hidden="true">
          {icon}
        </span>
        <span className="wic-step-words">
          <span className="wic-step-title">{title}</span>
          {failed && <span className="wic-unseen">{words.stepFailed}</span>}
          {note && <span className="wic-step-note">{note}</span>}
        </span>
        <span className="wic-caret" aria-hidden="true" />
      </button>
      <div id={id} className="wic-step-body" hidden={!open}>
        {open && children}
      </div>
    </li>
  );
}

export interface StepTextProps {
  entering?: boolean | undefined;
  /** Words said between two steps, or something that stays open. */
  children: ReactNode;
}

/** What was said on the way, at its place among the Steps. */
export function StepText({ entering = false, children }: StepTextProps) {
  return <li className={cx("wic-step-text", entering && "wic-enter")}>{children}</li>;
}

export interface ThoughtProps {
  /** The thought is being written: a caret ends it. */
  writing?: boolean | undefined;
  children: ReactNode;
}

/** What was thought, in a Step: the reading face, set back from what was said. */
export function Thought({ writing = false, children }: ThoughtProps) {
  return (
    <div className="wic-message-body wic-thought" aria-busy={writing || undefined}>
      {children}
      {writing && <span className="wic-message-cursor" aria-hidden="true" />}
    </div>
  );
}

export interface ExchangeProps {
  /** Each side of the exchange under its name, such as "Sent" and "Received". */
  sides: readonly { name: string; content: ReactNode }[];
}

/** What went out and what came back, typed on a raised scrap. */
export function Exchange({ sides }: ExchangeProps) {
  return (
    <div className="wic-exchange">
      {sides.map(({ name, content }) => (
        <div key={name} className="wic-exchange-side">
          <span className="wic-exchange-name">{name}</span>
          <div className="wic-exchange-content">{content}</div>
        </div>
      ))}
    </div>
  );
}
