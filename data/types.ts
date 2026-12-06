import type { ComponentType } from "react";

/** Naslov sekcije. Reči između *zvezdica* se prikazuju u gradijentu. */
export type SectionCopy = {
  eyebrow: string;
  title: string;
  subtitle?: string;
};

/** Ikonica (react-icons, lucide-react ili lokalni SVG). */
export type IconComponent = ComponentType<{
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}>;
