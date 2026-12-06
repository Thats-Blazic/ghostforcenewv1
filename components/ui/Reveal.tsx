"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

const tags = {
  div: m.div,
  ul: m.ul,
  ol: m.ol,
  li: m.li,
  article: m.article,
};

type Tag = keyof typeof tags;

/**
 * Fade-in + slide-up kada element uđe u viewport (jednom).
 * `prefers-reduced-motion` se poštuje preko <MotionConfig reducedMotion="user">
 * u `MotionProvider` — tada ostaje samo blagi fade, bez pomeranja.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: Tag;
}) {
  const Component = tags[as] as typeof m.div;
  return (
    <Component
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </Component>
  );
}

/** Roditelj za stagger animaciju — deca su <StaggerItem>. */
export function Stagger({
  children,
  className,
  stagger = 0.08,
  as = "div",
  ...rest
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  as?: Tag;
  id?: string;
  role?: string;
  "aria-labelledby"?: string;
  "aria-label"?: string;
}) {
  const Component = tags[as] as typeof m.div;
  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -50px 0px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: 0.05 } },
      }}
      {...rest}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: Tag;
}) {
  const Component = tags[as] as typeof m.div;
  return (
    <Component
      data-reveal=""
      className={className}
      variants={{
        hidden: { opacity: 0, y: 36, scale: 0.94 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.6, ease: EASE },
        },
      }}
    >
      {children}
    </Component>
  );
}
