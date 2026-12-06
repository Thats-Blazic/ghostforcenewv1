import Image from "next/image";
import Link from "next/link";
import { STUDIO_NAME } from "@/lib/config";
import { cn } from "@/lib/utils";

/** Logo u navbaru: beli duh + naziv studija. */
export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={`${STUDIO_NAME} — početna`}
      className={cn("group inline-flex items-center gap-2.5 rounded-lg", className)}
    >
      <Image
        src="/brand/navbar-logo.png"
        alt=""
        width={44}
        height={44}
        priority
        className="size-11 object-contain mix-blend-screen transition-transform duration-300 group-hover:scale-105"
      />
      <span className="text-[1.05rem] leading-none tracking-tight">
        <span className="font-semibold text-white">Ghost Force</span>{" "}
        <span className="font-medium text-white/70">Studio</span>
      </span>
    </Link>
  );
}
