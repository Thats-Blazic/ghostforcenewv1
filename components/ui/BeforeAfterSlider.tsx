"use client";

import { ChevronsLeftRight } from "lucide-react";
import Image from "next/image";
import { useState, type CSSProperties } from "react";

type Side = { src: string; alt: string; label: string };

/**
 * Pre / Posle klizač.
 * Preko slika stoji nevidljiv <input type="range">, pa klizač radi mišem,
 * prstom i tastaturom (strelice) bez dodatnog JavaScript-a za prevlačenje.
 */
export function BeforeAfterSlider({
  before,
  after,
  label,
}: {
  before: Side;
  after: Side;
  /** Opis klizača za čitače ekrana */
  label: string;
}) {
  const [position, setPosition] = useState(50);
  const sizes = "(min-width: 1024px) 560px, 100vw";

  return (
    <div
      className="relative aspect-video w-full select-none overflow-hidden rounded-2xl border border-ghost-line-strong bg-ghost-surface shadow-glow"
      style={{ "--position": `${position}%` } as CSSProperties}
    >
      <Image src={after.src} alt={after.alt} fill sizes={sizes} className="object-cover" />

      <div
        className="absolute inset-0"
        style={{ clipPath: "inset(0 calc(100% - var(--position)) 0 0)" }}
      >
        <Image src={before.src} alt={before.alt} fill sizes={sizes} className="object-cover" />
      </div>

      <span className="absolute left-3 top-3 rounded-full bg-ghost-black/75 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
        {before.label}
      </span>
      <span className="absolute right-3 top-3 rounded-full bg-ghost-gradient-strong px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
        {after.label}
      </span>

      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label={label}
        aria-valuetext={`${position}%`}
        className="peer absolute inset-0 z-10 size-full cursor-ew-resize opacity-0"
      />

      {/* linija i ručica prate klizač; ručica dobija prsten kada je klizač u fokusu */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-(--position) z-20 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_18px_rgba(37,99,235,0.85)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-(--position) top-1/2 z-20 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ghost-black shadow-lg ring-ghost-purple peer-focus-visible:ring-4"
      >
        <ChevronsLeftRight className="size-5" />
      </span>
    </div>
  );
}
