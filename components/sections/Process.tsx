import type { CSSProperties } from "react";
import Image from "next/image";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { sectionIds } from "@/data/navigation";
import { processCopy, processSteps } from "@/data/process";
import { STUDIO_NAME } from "@/lib/config";

const STEP_TONES = [
  {
    badge: "bg-[linear-gradient(145deg,#60a5fa,#4f46e5)]",
    card: "bg-[radial-gradient(125%_110%_at_0%_0%,rgba(99,102,241,0.55),rgba(8,16,32,0.1)_48%,#070b16_78%)]",
    glow: "rgba(99, 102, 241, 0.75)",
  },
  {
    badge: "bg-[linear-gradient(145deg,#22d3ee,#3b82f6)]",
    card: "bg-[radial-gradient(120%_130%_at_100%_0%,rgba(34,211,238,0.5),rgba(8,18,36,0.1)_42%,#070b16_76%)]",
    glow: "rgba(34, 211, 238, 0.65)",
  },
  {
    badge: "bg-[linear-gradient(145deg,#34d399,#14b8a6)]",
    card: "bg-[radial-gradient(125%_110%_at_0%_0%,rgba(16,185,129,0.5),rgba(6,22,18,0.1)_48%,#070b16_78%)]",
    glow: "rgba(16, 185, 129, 0.7)",
  },
  {
    badge: "bg-[linear-gradient(145deg,#a78bfa,#7c3aed)]",
    card: "bg-[radial-gradient(130%_120%_at_100%_0%,rgba(139,92,246,0.55),rgba(16,8,28,0.1)_46%,#070b16_78%)]",
    glow: "rgba(139, 92, 246, 0.7)",
  },
  {
    badge: "bg-[linear-gradient(145deg,#fb923c,#f59e0b)]",
    card: "bg-[radial-gradient(125%_120%_at_0%_100%,rgba(249,115,22,0.55),rgba(22,10,4,0.1)_48%,#070b16_78%)]",
    glow: "rgba(249, 115, 22, 0.7)",
  },
  {
    badge: "bg-[linear-gradient(145deg,#fb7185,#e11d48)]",
    card: "bg-[radial-gradient(125%_120%_at_100%_0%,rgba(244,63,94,0.5),rgba(20,8,12,0.1)_48%,#070b16_78%)]",
    glow: "rgba(244, 63, 94, 0.7)",
  },
];

/** Koraci saradnje u istom stilu kao usluge: preliv, animacija i pravi logo. */
export function Process() {
  return (
    <Section id={sectionIds.process}>
      <Reveal className="mb-8 max-w-4xl sm:mb-10">
        <h2
          id={`${sectionIds.process}-naslov`}
          className="text-left font-heading text-[2.6rem] font-black italic uppercase leading-[0.9] tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          {processCopy.title}
        </h2>
      </Reveal>

      <Reveal>
        <article
          className="service-card mb-4 flex flex-col items-start gap-6 rounded-[1.6rem] border border-white/10 bg-[radial-gradient(120%_140%_at_0%_0%,rgba(96,165,250,0.45),rgba(8,12,28,0.15)_42%,#070b16_72%)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:flex-row sm:items-center sm:p-8"
          style={{ "--service-glow": "rgba(96, 165, 250, 0.75)" } as CSSProperties}
        >
          <Image
            src="/brand/ghost-mark.png"
            alt=""
            width={120}
            height={120}
            className="service-icon size-28 shrink-0 object-contain mix-blend-screen sm:size-32"
          />
          <div className="relative z-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-300">Direktan rad</p>
            <h3 className="mt-2 font-heading text-3xl font-black italic uppercase tracking-tight text-white sm:text-4xl">
              {STUDIO_NAME}
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              Nema naloga i posrednika. Pišeš dizajneru, dogovorite se i dobijaš gotov rad u formatu koji ti treba.
            </p>
          </div>
        </article>
      </Reveal>

      <Stagger as="ol" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {processSteps.map((step, index) => {
          const tone = STEP_TONES[index % STEP_TONES.length];
          return (
            <StaggerItem as="li" key={step.title} className="h-full">
              <article
                className={`service-card group flex h-full flex-col rounded-[1.6rem] border border-white/10 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-7 ${tone.card}`}
                style={{ "--service-glow": tone.glow } as CSSProperties}
              >
                <span
                  className={`service-icon relative z-10 grid size-12 place-items-center rounded-2xl text-lg font-black text-white ${tone.badge}`}
                >
                  {index + 1}
                </span>
                <h3 className="relative z-10 mt-5 font-heading text-lg font-bold text-white">
                  <span className="sr-only">{`Korak ${index + 1}: `}</span>
                  {step.title}
                </h3>
                <p className="relative z-10 mt-2 text-[15px] leading-relaxed text-zinc-400">{step.description}</p>
              </article>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}
