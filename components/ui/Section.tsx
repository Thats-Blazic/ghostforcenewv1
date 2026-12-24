import type { ReactNode } from "react";
import type { SectionCopy } from "@/data/types";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

/** Ističe delove teksta između *zvezdica* akcent gradijentom. */
export function Highlight({ text }: { text: string }) {
  const parts = text.split(/\*(.+?)\*/g);
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <span key={index} className="text-gradient">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", className)}>{children}</div>;
}

/** Mala oznaka iznad naslova sekcije */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-ghost-line-strong bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-200",
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-ghost-gradient" />
      {children}
    </p>
  );
}

/** Omotač sekcije: anchor ID, razmaci i centriran sadržaj. */
export function Section({
  id,
  className,
  containerClassName,
  children,
}: {
  id?: string;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={id ? `${id}-naslov` : undefined}
      className={cn("relative py-20 sm:py-24 lg:py-28", className)}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

/** Glavni naslov sekcije: veliki kurziv i, po potrebi, rečenica pored njega. */
export function SectionTitle({ id, title, lead, stacked }: { id: string; title: string; lead?: string; stacked?: boolean }) {
  return (
    <Reveal className={cn("mb-10 grid gap-5 sm:mb-14", !stacked && "lg:grid-cols-[1.7fr_1fr] lg:items-end lg:gap-12")}>
      <h2 id={`${id}-naslov`} className="display-title text-[clamp(2.3rem,6vw,4.5rem)]">
        {title.replace(/\*/g, "")}
      </h2>
      {lead ? <p className="max-w-md text-base leading-relaxed text-zinc-300 text-pretty sm:text-lg">{lead}</p> : null}
    </Reveal>
  );
}

/** Naslov sekcije (eyebrow + h2 + podnaslov) sa animacijom pri skrolu. */
export function SectionHeading({
  id,
  copy,
  align = "center",
  className,
}: {
  /** ID sekcije — naslov dobija id `${id}-naslov` zbog aria-labelledby */
  id: string;
  copy: SectionCopy;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "mb-12 flex max-w-3xl flex-col gap-5 sm:mb-16",
        align === "center" ? "mx-auto items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <Eyebrow>{copy.eyebrow}</Eyebrow>
      <h2
        id={`${id}-naslov`}
        className="font-heading text-3xl font-bold leading-[1.1] tracking-tight text-balance sm:text-4xl lg:text-5xl"
      >
        <Highlight text={copy.title} />
      </h2>
      {copy.subtitle ? (
        <p className="max-w-2xl text-base text-pretty text-ghost-muted sm:text-lg">{copy.subtitle}</p>
      ) : null}
    </Reveal>
  );
}
