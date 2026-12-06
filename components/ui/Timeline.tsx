"use client";

import { m, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useRef, type ReactNode } from "react";

/**
 * Vertikalna timeline linija sa gradijentom koja se "puni" dok skroluješ.
 * Uz `prefers-reduced-motion` linija je odmah cela iscrtana.
 */
export function Timeline({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 32, restDelta: 0.001 });

  return (
    <div ref={ref} className="relative">
      <span
        aria-hidden="true"
        className="absolute bottom-6 left-6 top-6 w-px -translate-x-1/2 bg-white/10"
      />
      <m.span
        aria-hidden="true"
        style={{ scaleY: reduceMotion ? 1 : progress }}
        className="absolute bottom-6 left-6 top-6 w-0.5 origin-top -translate-x-1/2 rounded-full bg-linear-to-b from-[#7dd3fc] via-[#3b82f6] to-[#2563eb] shadow-[0_0_16px_rgba(37,99,235,0.7)]"
      />
      <ol className="relative flex flex-col gap-5 sm:gap-6">{children}</ol>
    </div>
  );
}
