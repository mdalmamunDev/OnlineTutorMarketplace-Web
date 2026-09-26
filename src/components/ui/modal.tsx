"use client";

import { useEffect, useId, useRef, type MouseEvent, type ReactNode } from "react";
import { FiX } from "react-icons/fi";
import { cn } from "@/lib/utils";

export interface ModalProps {
  open: boolean;
  /** Runs for every dismissal path: the close button, `Esc` and the backdrop. */
  onClose: () => void;
  /** Shown as the dialog heading and used as its accessible name. */
  title: string;
  /** Optional line under the title, announced together with it. */
  description?: string;
  /**
   * The panel's width belongs to the caller, so each screen sizes its own
   * dialog without fighting the base classes (`cn` does not de-duplicate
   * utilities - the last declaration in the stylesheet wins).
   *
   * @example className="max-w-[32.4375rem]"
   */
  className?: string;
  children: ReactNode;
}

/**
 * Modal dialog built on the native `<dialog>` element.
 *
 * Going native buys the hard parts for free: `showModal()` moves focus into the
 * panel, keeps it there, makes the rest of the page inert, renders above every
 * `z-index` in the app via the top layer, and maps `Esc` onto the `cancel`
 * event.
 *
 * `open` is the single source of truth. The element is opened and closed to
 * match it rather than being conditionally rendered, so the browser keeps
 * owning focus, and every dismissal is reported back through `onClose`.
 *
 * @example
 * <Modal open={open} onClose={close} title="Add Payment Method" className="max-w-[32.4375rem]">
 *   <form>...</form>
 * </Modal>
 */
export function Modal({
  open,
  onClose,
  title,
  description,
  className,
  children,
}: ModalProps): ReactNode {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  /* A dialog should not let the page behind it scroll away. */
  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  function handleClick(event: MouseEvent<HTMLDialogElement>): void {
    /*
     * A click on `::backdrop` is retargeted to the dialog element itself, while
     * a click on the panel lands on one of its descendants - which is how the
     * two are told apart without a second overlay element.
     */
    if (event.target === dialogRef.current) {
      onClose();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onCancel={(event) => {
        /* Esc. Treated as an ordinary close request so `open` stays in charge. */
        event.preventDefault();
        onClose();
      }}
      onClick={handleClick}
      className={cn(
        "m-auto max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] overflow-y-auto",
        "rounded-feature border border-border bg-surface p-0 text-ink shadow-float",
        "backdrop:bg-ink/40 backdrop:backdrop-blur-[2px]",
        className,
      )}
    >
      <div className="relative px-8 py-7">
        <h2 id={titleId} className="pr-12 font-display text-2xl font-bold tracking-tight text-ink">
          {title}
        </h2>

        {description ? (
          <p id={descriptionId} className="mt-1 pr-12 text-sm text-muted">
            {description}
          </p>
        ) : null}

        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 flex size-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-muted hover:text-ink"
        >
          <FiX className="size-5" aria-hidden="true" />
        </button>

        <div className="mt-6">{children}</div>
      </div>
    </dialog>
  );
}
