import type { CSSProperties } from "react";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { sectionIds } from "@/data/navigation";
import { services, servicesCopy } from "@/data/services";
import { Tools } from "@/components/sections/Tools";

const SERVICE_TONES = [
  {
    icon: "bg-[linear-gradient(145deg,#60a5fa,#4f46e5)]",
    card: "bg-[radial-gradient(125%_110%_at_0%_0%,rgba(99,102,241,0.62),rgba(12,16,36,0.15)_46%,#070b16_78%)]",
    glow: "rgba(99, 102, 241, 0.75)",
  },
  {
    icon: "bg-[linear-gradient(145deg,#fb7185,#e879f9)]",
    card: "bg-[radial-gradient(125%_110%_at_0%_0%,rgba(236,72,153,0.58),rgba(24,8,20,0.12)_48%,#070b16_78%)]",
    glow: "rgba(236, 72, 153, 0.7)",
  },
  {
    icon: "bg-[linear-gradient(145deg,#22d3ee,#3b82f6)]",
    card: "bg-[radial-gradient(120%_130%_at_100%_0%,rgba(34,211,238,0.5),rgba(8,18,36,0.1)_42%,#070b16_76%)]",
    glow: "rgba(34, 211, 238, 0.65)",
  },
  {
    icon: "bg-[linear-gradient(145deg,#fbbf24,#f97316)]",
    card: "bg-[radial-gradient(130%_140%_at_100%_0%,rgba(249,115,22,0.62),rgba(24,12,6,0.08)_50%,#070b16_78%)]",
    glow: "rgba(249, 115, 22, 0.7)",
  },
  {
    icon: "bg-[linear-gradient(145deg,#34d399,#14b8a6)]",
    card: "bg-[radial-gradient(125%_110%_at_0%_0%,rgba(16,185,129,0.55),rgba(6,22,18,0.1)_48%,#070b16_78%)]",
    glow: "rgba(16, 185, 129, 0.7)",
  },
  {
    icon: "bg-[linear-gradient(145deg,#fb923c,#f59e0b)]",
    card: "bg-[radial-gradient(125%_110%_at_0%_0%,rgba(249,115,22,0.55),rgba(22,10,4,0.1)_48%,#070b16_78%)]",
    glow: "rgba(245, 158, 11, 0.7)",
  },
  {
    icon: "bg-[linear-gradient(145deg,#a78bfa,#7c3aed)]",
    card: "bg-[radial-gradient(130%_120%_at_100%_0%,rgba(139,92,246,0.58),rgba(16,8,28,0.1)_46%,#070b16_78%)]",
    glow: "rgba(139, 92, 246, 0.7)",
  },
  {
    icon: "bg-[linear-gradient(145deg,#fb7185,#e11d48)]",
    card: "bg-[radial-gradient(125%_120%_at_0%_100%,rgba(244,63,94,0.55),rgba(20,8,12,0.1)_48%,#070b16_78%)]",
    glow: "rgba(244, 63, 94, 0.7)",
  },
];

/** Mreža usluga: tamne kartice sa obojenom ikonicom. Tekstovi: `data/services.ts`. */
export function Services() {
  return (
    <Section id={sectionIds.services}>
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#070b16] px-5 py-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:px-8 sm:py-10">
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-28 size-80 rounded-full bg-[#3b82f6]/30 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 bottom-0 size-64 rounded-full bg-[#A259FF]/20 blur-3xl" />

        <Reveal className="relative mb-8 max-w-4xl sm:mb-10">
          <h2
            id={`${sectionIds.services}-naslov`}
            className="text-left font-heading text-[2.6rem] font-black italic uppercase leading-[0.9] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            {servicesCopy.title}
          </h2>
        </Reveal>

        <Stagger as="ul" className="relative grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => {
          const Icon = service.icon;
          const tone = SERVICE_TONES[index % SERVICE_TONES.length];
          return (
            <StaggerItem as="li" key={service.id} className="h-full">
              <article
                className={`service-card group flex h-full flex-col rounded-[1.4rem] border border-white/10 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] ${tone.card}`}
                style={{ "--service-glow": tone.glow } as CSSProperties}
              >
                <span className={`service-icon relative z-10 grid size-11 place-items-center rounded-[0.85rem] text-white shadow-[0_10px_24px_-12px_rgba(0,0,0,0.8)] ${tone.icon}`}>
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="relative z-10 mt-4 font-heading text-[15px] font-bold text-white">{service.title}</h3>
                <p className="relative z-10 mt-1.5 text-sm leading-relaxed text-zinc-400">{service.description}</p>
              </article>
            </StaggerItem>
          );
        })}
        </Stagger>

        <Tools />
      </div>
    </Section>
  );
}
