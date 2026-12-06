"use client";

import { animate, m, useInView, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

/**
 * Brojač koji odbrojava od 0 do `value` kada uđe u viewport.
 * Server šalje konačnu vrednost (dobro za SEO i rad bez JavaScript-a),
 * a čitači ekrana uvek dobijaju konačan broj.
 */
export function CountUp({
  value,
  prefix = "",
  suffix = "",
  duration = 1.8,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const reduceMotion = useReducedMotion();
  const count = useMotionValue(value);
  const text = useTransform(count, (latest) => `${prefix}${Math.round(latest)}${suffix}`);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    count.set(0);
    const controls = animate(count, value, { duration, ease: [0.16, 1, 0.3, 1] });
    return () => controls.stop();
  }, [inView, reduceMotion, count, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      <m.span aria-hidden="true">{text}</m.span>
      <span className="sr-only">{`${prefix}${value}${suffix}`}</span>
    </span>
  );
}
