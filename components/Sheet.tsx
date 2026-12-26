"use client";
import { type ReactNode, useEffect, useRef } from "react";
import { useWords } from "@/lib/words";

/** A native dialog, so focus, Escape and screen readers work without extra code. */
export function Sheet({
  open,
  onClose,
  label,
  closeLabel,
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  closeLabel?: string;
  children: ReactNode;
}) {
  const { t } = useWords();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      className="pull-up"
      aria-label={label}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      <div className="pull-up-in">
        {children}
        <button type="button" className="btn btn-main" onClick={onClose}>
          {closeLabel ?? t("close")}
        </button>
      </div>
    </dialog>
  );
}
