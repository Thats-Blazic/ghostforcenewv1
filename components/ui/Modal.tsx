"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Modal / lightbox zasnovan na native <dialog> elementu:
 * pregledač sam zaključava fokus unutar modala, zatvara ga na Esc
 * i vraća fokus na element koji ga je otvorio.
 * Sadržaj se renderuje tek kada je modal otvoren (lazy učitavanje videa).
 */
export function Modal({
  open,
  onClose,
  label,
  closeLabel,
  className,
  children,
}: {
  open: boolean;
  onClose: () => void;
  /** Naziv modala za čitače ekrana */
  label: string;
  closeLabel: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={cn("modal", className)}
      onClose={onClose}
      onClick={(event) => {
        // klik na zatamnjenu pozadinu (van sadržaja) zatvara modal
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {open ? (
        <div className="relative">
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-full border border-ghost-line-strong bg-ghost-black/80 text-white backdrop-blur-sm transition hover:bg-white/15"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
          {children}
        </div>
      ) : null}
    </dialog>
  );
}
