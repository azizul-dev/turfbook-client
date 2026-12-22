"use client";

import { useEffect, useRef } from "react";

// "Are you sure?" pop-up (daisyUI modal). Open it by giving it `open={true}`.
export default function ConfirmDialog({
  open,
  title,
  text,
  confirmLabel,
  isWorking,
  onConfirm,
  onClose,
}: {
  open: boolean;
  title: string;
  text: string;
  confirmLabel: string;
  isWorking: boolean;
  onConfirm: () => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // The browser's <dialog> opens with showModal() and closes with close()
  useEffect(() => {
    if (open) dialogRef.current?.showModal();
    else dialogRef.current?.close();
  }, [open]);

  return (
    <dialog ref={dialogRef} className="modal modal-bottom sm:modal-middle" onClose={onClose}>
      <div className="modal-box border border-base-300 bg-base-200">
        <h3 className="text-lg font-bold">{title}</h3>
        <p className="py-3 text-base-content/70">{text}</p>
        <div className="modal-action">
          <button onClick={onClose} className="btn btn-ghost" disabled={isWorking}>
            Keep it
          </button>
          <button onClick={onConfirm} className="btn btn-error" disabled={isWorking}>
            {isWorking && <span className="loading loading-spinner loading-sm" />}
            {confirmLabel}
          </button>
        </div>
      </div>
      {/* Clicking outside the box closes it */}
      <form method="dialog" className="modal-backdrop">
        <button aria-label="Close">close</button>
      </form>
    </dialog>
  );
}
