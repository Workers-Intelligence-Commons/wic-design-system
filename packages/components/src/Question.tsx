import type { FormEvent, ReactNode } from "react";
import { useComponentWords } from "./words.ts";

export interface QuestionProps {
  /** The question. */
  question: ReactNode;
  /** The label, naming who asks, such as a tool server; "a question for you" by default. */
  from?: string | undefined;
  /** Makes the sheet a form, and receives its submit event. */
  onSubmit?: ((event: FormEvent<HTMLFormElement>) => void) | undefined;
  /** The buttons, under the rest. */
  actions?: ReactNode;
  /** Form controls or a list of choices, under the question. */
  children?: ReactNode;
}

/** A sheet handed to the person when the conversation needs their answer before it goes on: an approval, a choice, a short form. */
export function Question({ question, from, onSubmit, actions, children }: QuestionProps) {
  const words = useComponentWords();
  const body = (
    <>
      <span className="wic-question-label">{from ?? words.question}</span>
      <p className="wic-question-text">{question}</p>
      {children}
      {actions && <div className="wic-question-actions">{actions}</div>}
    </>
  );
  return onSubmit ? (
    <form className="wic-question" onSubmit={onSubmit}>
      {body}
    </form>
  ) : (
    <section className="wic-question">{body}</section>
  );
}
