"use client";

import { ArrowRight, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { banner } from "@/data/navigation";

/** Tanka traka na vrhu sa obaveštenjem i CTA linkom. Može da se zatvori (X). */
export function TopBanner() {
  const [visible, setVisible] = useState(banner.enabled);

  if (!visible) return null;

  return (
    <aside
      aria-label="Obaveštenje"
      className="relative z-50 bg-ghost-gradient-strong text-white"
    >
      <div className="mx-auto flex min-h-10 max-w-6xl items-center justify-center gap-x-3 gap-y-0.5 px-12 py-2 text-center text-[0.8rem] font-medium sm:text-sm">
        <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5">
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-white/80 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-white" />
            </span>
            {banner.text}
          </span>
          <Link
            href={banner.cta.href}
            className="group inline-flex items-center gap-1 font-semibold underline decoration-white/60 underline-offset-4 transition hover:decoration-white focus-visible:outline-white"
          >
            {banner.cta.label}
            <ArrowRight
              className="size-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </p>
      </div>
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label={banner.closeLabel}
        className="absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full transition hover:bg-white/20 focus-visible:outline-white sm:right-4"
      >
        <X className="size-4" aria-hidden="true" />
      </button>
    </aside>
  );
}
