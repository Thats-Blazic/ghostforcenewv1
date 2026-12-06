import Image from "next/image";
import { Check, X } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { comparison, comparisonCopy } from "@/data/comparison";
import { sectionIds } from "@/data/navigation";

const SECTION_ID = sectionIds.comparison;

/** Svaka prednost studija stoji u istom redu sa onim što radi konkurencija. */
export function Comparison() {
  const rows = comparison.us.items.map((item, index) => ({
    us: item,
    other: comparison.others.items[index],
  }));

  return (
    <Section id={SECTION_ID}>
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#070b16] px-5 py-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:px-8 sm:py-10">
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-28 size-80 rounded-full bg-[#3b82f6]/35 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-10 bottom-0 size-56 rounded-full bg-[#e11d48]/15 blur-3xl" />

        <Reveal className="relative mb-8 max-w-4xl">
          <h2
            id={`${SECTION_ID}-naslov`}
            className="text-left font-heading text-[2.6rem] font-black italic uppercase leading-[0.9] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            {comparisonCopy.title.replace(/\*/g, "")}
          </h2>
        </Reveal>

        <div className="relative mb-5 flex items-center gap-4 lg:grid lg:grid-cols-[1.35fr_0.9fr]">
          <div className="flex items-center gap-4 pl-1">
            <Image
              src="/brand/ghost-mark.png"
              alt=""
              width={84}
              height={84}
              className="size-14 object-contain mix-blend-screen sm:size-16"
            />
            <p className="font-heading text-2xl font-black italic uppercase tracking-tight text-white sm:text-3xl">
              {comparison.us.title}
            </p>
          </div>
          <p className="hidden pl-2 font-heading text-2xl font-black italic uppercase tracking-tight text-zinc-500 lg:block">
            {comparison.others.title}
          </p>
          <span
            aria-hidden="true"
            className="absolute left-[58%] top-1/2 z-10 hidden size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-[#070b16] font-heading text-xs font-black italic text-white lg:grid"
          >
            {comparison.versusLabel}
          </span>
        </div>

        <ul className="relative flex flex-col gap-3">
          {rows.map((row) => (
            <li key={row.us.title} className="grid items-stretch gap-3 lg:grid-cols-[1.35fr_0.9fr]">
              <div className="flex items-start gap-3.5 rounded-2xl border border-sky-300/35 bg-[linear-gradient(100deg,rgba(96,165,250,0.22),rgba(7,11,22,0.35)_55%)] p-4 sm:p-5">
                <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-[linear-gradient(145deg,#67b7ff,#2563eb)] text-white shadow-[0_8px_20px_-10px_rgba(37,99,235,0.9)]">
                  <Check className="size-4" strokeWidth={3} aria-hidden="true" />
                </span>
                <span className="flex flex-col gap-1">
                  <span className="font-heading text-base font-bold text-white sm:text-lg">{row.us.title}</span>
                  <span className="text-sm leading-relaxed text-zinc-300">{row.us.description}</span>
                </span>
              </div>

              {row.other ? (
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[linear-gradient(100deg,rgba(244,63,94,0.14),rgba(7,11,22,0.2)_60%)] p-4 sm:p-5">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[linear-gradient(145deg,#fb7185,#e11d48)] text-white">
                    <X className="size-4" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-relaxed text-zinc-400 sm:text-base">{row.other}</span>
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
