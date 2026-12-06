import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Beskonačni horizontalni skrol (čist CSS, bez JavaScript-a).
 * Sadržaj se renderuje dva puta da bi prelaz bio neprimetan; kopija je
 * sakrivena od čitača ekrana. Pauzira se na hover/fokus, a uz
 * `prefers-reduced-motion` postaje običan red koji se ručno skroluje.
 */
export function Marquee({
  children,
  duration = 40,
  reverse = false,
  gap = "1rem",
  className,
}: {
  children: ReactNode;
  /** Trajanje jednog kruga u sekundama (veći broj = sporije) */
  duration?: number;
  reverse?: boolean;
  gap?: string;
  className?: string;
}) {
  return (
    <div
      className={cn("marquee", className)}
      data-reverse={reverse}
      style={{ "--marquee-duration": `${duration}s`, "--marquee-gap": gap } as CSSProperties}
    >
      <div className="marquee-track">{children}</div>
      <div className="marquee-track" aria-hidden="true">
        {children}
      </div>
    </div>
  );
}
