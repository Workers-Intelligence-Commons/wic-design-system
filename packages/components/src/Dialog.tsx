import { type MouseEvent, type ReactNode, type SyntheticEvent, useEffect, useId, useLayoutEffect, useRef } from "react";
import { Button } from "./Button.tsx";
import { cx } from "./cx.ts";
import { useComponentWords } from "./words.ts";

export interface DialogProps {
  /** Whether the dialog is shown. The consumer owns it. */
  open: boolean;
  /** Escape, the close button and a click on the screen around the sheet all call it, and change nothing themselves. */
  onClose: () => void;
  /** The heading of the sheet, and the dialog's accessible name. */
  title: string;
  /**
   * `center`, the default: a sheet over the middle of the page, whose body scrolls when it is taller
   * than the page. `side`: a sheet the height of the page, against its left edge.
   */
  placement?: "center" | "side";
  /** The label of the close button; "Close" by default. */
  closeLabel?: string;
  /** Shown beside the title, before the close button. */
  actions?: ReactNode;
  children: ReactNode;
}

/** The browser's modal dialog: focus stays inside, the page behind is inert, and Escape closes it. */
export function Dialog({ open, onClose, title, placement = "center", closeLabel, actions, children }: DialogProps) {
  const words = useComponentWords();
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // The browser's modal dialog keeps focus inside and the rest of the page inert while open.
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // A dialog the consumer takes away while it is open closes first, so that the browser gives the
  // focus back to what opened it.
  useLayoutEffect(() => {
    const dialog = ref.current;
    return () => {
      if (dialog?.open) dialog.close();
    };
  }, []);

  // Escape: the consumer closes, so that its state and the dialog never disagree.
  const onCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    onClose();
  };

  // The sheet fills the dialog: a click whose target is the dialog itself landed on the screen around it.
  const onClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <dialog ref={ref} className={cx("wic-dialog", `wic-dialog-${placement}`)} aria-labelledby={titleId} onCancel={onCancel} onClick={onClick}>
      <div className="wic-dialog-sheet">
        <header className="wic-dialog-head">
          <h2 id={titleId} className="wic-dialog-title">
            {title}
          </h2>
          {actions}
          <Button variant="quiet" onClick={onClose} label={closeLabel ?? words.close} />
        </header>
        <div className="wic-dialog-body">{children}</div>
      </div>
    </dialog>
  );
}
