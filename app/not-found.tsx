import type { Metadata } from "next";
import { StudioMark } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Stranica nije pronađena",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="relative isolate grid min-h-[70dvh] place-items-center px-5 py-24 text-center">
      <div aria-hidden="true" className="hero-glow absolute inset-0 -z-10" />
      <div className="flex flex-col items-center gap-5">
        <StudioMark
          size={88}
          className="float shadow-[0_0_40px_-4px_rgba(37,99,235,0.65)]"
        />
        <p className="font-heading text-7xl font-bold tracking-tight sm:text-8xl">
          <span className="text-gradient">404</span>
        </p>
        <h1 className="font-heading text-2xl font-bold sm:text-3xl">Ova stranica je nestala kao duh</h1>
        <p className="max-w-md text-ghost-muted">
          Link koji si otvorio ne postoji ili je premešten. Vrati se na početnu i pronađi ono što tražiš.
        </p>
        <ButtonLink href="/" size="lg" className="mt-2">
          Nazad na početnu
        </ButtonLink>
      </div>
    </div>
  );
}
