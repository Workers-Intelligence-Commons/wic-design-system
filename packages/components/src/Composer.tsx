import { type KeyboardEvent, type ReactNode, useRef, useState } from "react";
import { Button } from "./Button.tsx";
import { useComponentWords } from "./words.ts";

export interface ComposerProps {
  /**
   * Receives the trimmed text, and may return a promise. The box clears once it returns or resolves,
   * and keeps the text if it rejects.
   */
  onSend: (text: string) => void | Promise<void>;
  /** A reply is being written: with `onStop`, adds a Stop button. */
  running?: boolean | undefined;
  /** Called by the Stop button, shown while `running`. */
  onStop?: (() => void | Promise<void>) | undefined;
  /** Adds a Cancel button, for editing a sent message whose text is in `defaultValue`. */
  onCancel?: (() => void) | undefined;
  /** The accessible name of the text box; "Message" by default. */
  label?: string | undefined;
  /** Shown in the empty box; none by default. */
  placeholder?: string | undefined;
  /** The text the box starts with. */
  defaultValue?: string | undefined;
  /** The label of the send button; "Send" by default. */
  sendLabel?: string | undefined;
  /**
   * Controls for the next message, at the start of the row under the text, such as a Picker of the
   * model with `placement="above"`.
   */
  tools?: ReactNode;
}

/**
 * The box where a person writes the next message. Enter sends and Shift+Enter adds a line. The send
 * button is disabled while the text is empty, and busy while a send is under way. Sending gives the
 * focus back to the box, and keeps what the person writes meanwhile.
 */
export function Composer({ onSend, running = false, onStop, onCancel, label, placeholder, defaultValue = "", sendLabel, tools }: ComposerProps) {
  const words = useComponentWords();
  const [text, setText] = useState(defaultValue);
  const [sending, setSending] = useState(false);
  const field = useRef<HTMLTextAreaElement>(null);

  async function submit() {
    const value = text.trim();
    if (!value || sending) return;
    setSending(true);
    field.current?.focus({ preventScroll: true });
    try {
      await onSend(value);
      // What was written while it was sent is the start of the next message.
      setText((now) => (now.startsWith(text) ? now.slice(text.length).trimStart() : now));
    } finally {
      setSending(false);
    }
  }

  const onKey = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      void submit();
    }
  };

  return (
    <form
      className="wic-composer"
      onSubmit={(e) => {
        e.preventDefault();
        void submit();
      }}
    >
      <div className="wic-composer-box">
      <textarea ref={field} className="wic-composer-field" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={onKey} placeholder={placeholder} rows={2} aria-label={label ?? words.message} />
      <div className="wic-composer-actions">
        {tools}
        <span className="wic-composer-hint">{words.composerHint}</span>
        {onCancel && (
          <Button variant="quiet" onClick={onCancel} label={words.cancel} />
        )}
        {running && onStop && (
          <Button variant="ink" onClick={() => void onStop()} label={words.stop} />
        )}
        <Button type="submit" variant="primary" busy={sending} disabled={!text.trim()} label={sendLabel ?? words.send} />
      </div>
      </div>
    </form>
  );
}
