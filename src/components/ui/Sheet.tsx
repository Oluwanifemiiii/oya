"use client";
import { useEffect, useRef } from "react";
import { Icon } from "./Icon";

/** Bottom sheet on the native <dialog>: focus trap and Esc for free. Surface 3, 16px top corners. */
export function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}
      className="m-0 mt-auto w-full max-w-none bg-transparent p-0 backdrop:bg-black/60 sm:mx-auto sm:max-w-md">
      <div className="rounded-t-sheet bg-surface-3 px-4 pb-[max(24px,env(safe-area-inset-bottom))] pt-2 text-text">
        <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-line-strong" aria-hidden="true" />
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-h3 font-sans">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="flex h-11 w-11 items-center justify-center"><Icon name="x" /></button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
