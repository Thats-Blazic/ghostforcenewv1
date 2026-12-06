"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import type { ReactNode } from "react";

/**
 * - LazyMotion + `m` komponente: učitava se samo deo Framer Motion-a koji
 *   sajt koristi (manji JavaScript, brže na telefonu).
 * - reducedMotion="user": ako posetilac ima uključeno "smanji animacije",
 *   pomeranja se isključuju i ostaje samo blagi fade.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
