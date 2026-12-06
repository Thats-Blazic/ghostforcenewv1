import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { legalLabels, type LegalDocument } from "@/data/legal";

/** Jednostavan prikaz pravnih stranica (/uslovi i /privatnost). Tekst: `data/legal.ts`. */
export function LegalPage({ document: doc }: { document: LegalDocument }) {
  return (
    <article className="relative isolate">
      <div aria-hidden="true" className="hero-glow absolute inset-x-0 top-0 -z-10 h-96 opacity-70" />
      <div className="mx-auto max-w-3xl px-5 pb-24 pt-12 sm:px-8 sm:pt-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full text-sm font-medium text-ghost-muted transition hover:text-white"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          {legalLabels.backHome}
        </Link>

        <header className="mt-8 border-b border-ghost-line pb-8">
          <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            <span className="text-gradient">{doc.title}</span>
          </h1>
          <p className="mt-3 text-sm text-ghost-muted">{doc.updated}</p>
          <p className="mt-6 text-base leading-relaxed text-zinc-300 sm:text-lg">{doc.intro}</p>
        </header>

        <div className="mt-10 flex flex-col gap-10">
          {doc.sections.map((section) => (
            <section key={section.heading} className="flex flex-col gap-3">
              <h2 className="font-heading text-xl font-semibold sm:text-2xl">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="leading-relaxed text-ghost-muted">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
