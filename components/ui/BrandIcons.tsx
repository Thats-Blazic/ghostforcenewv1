import Image from "next/image";
import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

type IconProps = SVGProps<SVGSVGElement>;

/**
 * Zvanični brend mark (favicon/logo).
 * Koristi se u navbaru, footeru, poređenju i 404.
 */
export function StudioMark({
  className,
  size = 36,
  priority = false,
}: {
  className?: string;
  size?: number;
  priority?: boolean;
}) {
  return (
    <Image
      src="/brand/favicon.png"
      alt=""
      width={size}
      height={size}
      priority={priority}
      className={cn(
        "rounded-[22%] shadow-[0_0_20px_-4px_rgba(124,58,237,0.55)] ring-1 ring-white/10",
        className,
      )}
    />
  );
}

/**
 * Adobe ikonice — lokalni SVG u stilu app badge-a (boja + bela slova).
 * Bez `<defs>` / id konflikata kada se ista ikonica renderuje više puta.
 */
function AdobeBadge({
  letters,
  bg,
  ...props
}: IconProps & { letters: string; bg: string }) {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      <rect width="24" height="24" rx="5.2" fill={bg} />
      <path
        d="M5.2 0h13.6A5.2 5.2 0 0 1 24 5.2V8H0V5.2A5.2 5.2 0 0 1 5.2 0z"
        fill="rgba(255,255,255,0.1)"
      />
      <rect
        x="0.55"
        y="0.55"
        width="22.9"
        height="22.9"
        rx="4.8"
        fill="none"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="0.7"
      />
      <text
        x="12"
        y="16.15"
        textAnchor="middle"
        fontSize="9.25"
        fontWeight="700"
        letterSpacing="-0.35"
        fill="#fff"
        style={{ fontFamily: "var(--font-heading), ui-sans-serif, system-ui, sans-serif" }}
      >
        {letters}
      </text>
    </svg>
  );
}

export function PhotoshopIcon(props: IconProps) {
  return <AdobeBadge letters="Ps" bg="#0d3a5c" {...props} />;
}

export function AfterEffectsIcon(props: IconProps) {
  return <AdobeBadge letters="Ae" bg="#2a2a7a" {...props} />;
}

export function PremiereProIcon(props: IconProps) {
  return <AdobeBadge letters="Pr" bg="#4a1a5c" {...props} />;
}

/** Pojednostavljeni oblik duha — za starije OG/fallback potrebe */
export const GHOST_PATH =
  "M12 2.5c-4.2 0-7.5 2.9-7.5 7.1v9.2l2.1-1.4 2.2 1.7 2.1-1.6 2.1 1.6 2.2-1.7 2.1 1.4V9.6C19.5 5.4 16.2 2.5 12 2.5zm-2.6 5.4a1.35 1.6 0 1 1 0 3.2 1.35 1.6 0 0 1 0-3.2zm5.2 0a1.35 1.6 0 1 1 0 3.2 1.35 1.6 0 0 1 0-3.2z";
