import type { CSSProperties } from "react";
import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { CONTACT_HREF, sectionIds } from "@/data/navigation";
import { pricingCopy, pricingMeta, pricingPlans } from "@/data/pricing";
import { SaleCountdown } from "@/components/sections/SaleCountdown";
import { NEW_YEAR_SALE, formatMoney, salePrice, whatsappLink } from "@/lib/config";

const PLAN_TONES = [
  {
    card: "bg-[radial-gradient(125%_110%_at_0%_0%,rgba(161,161,170,0.42),rgba(18,18,22,0.1)_48%,#070b16_78%)]",
    glow: "rgba(161, 161, 170, 0.55)",
    mark: "bg-[linear-gradient(145deg,#d4d4d8,#71717a)]",
  },
  {
    card: "bg-[radial-gradient(130%_120%_at_50%_0%,rgba(59,130,246,0.62),rgba(12,18,40,0.12)_42%,#070b16_76%)]",
    glow: "rgba(59, 130, 246, 0.85)",
    mark: "bg-[linear-gradient(145deg,#67b7ff,#2563eb)]",
  },
  {
    card: "bg-[radial-gradient(125%_120%_at_100%_0%,rgba(139,92,246,0.55),rgba(16,8,28,0.1)_46%,#070b16_78%)]",
    glow: "rgba(139, 92, 246, 0.7)",
    mark: "bg-[linear-gradient(145deg,#a78bfa,#7c3aed)]",
  },
];

const blueFill =
  "border-0 bg-[linear-gradient(100deg,#67b7ff,#3b82f6)] text-white shadow-[0_12px_34px_-12px_rgba(37,99,235,0.85)] hover:brightness-110";
const blueButton = `h-12 w-full ${blueFill}`;

/** Paketi u istom stilu kao usluge. Iznosi: `lib/config.ts`, opisi: `data/pricing.ts`. */
export function Pricing() {
  return (
    <Section id={sectionIds.pricing}>
      <Reveal className="max-w-4xl">
        <h2
          id={`${sectionIds.pricing}-naslov`}
          className="text-left font-heading text-[2.6rem] font-black italic uppercase leading-[0.9] tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          {pricingCopy.title.replace(/\*/g, "")}
        </h2>
      </Reveal>
      <SaleCountdown />

      <Stagger as="ul" className="grid items-stretch gap-4 lg:grid-cols-[0.9fr_1.2fr_0.9fr] lg:items-center">
        {pricingPlans.map((plan, index) => {
          const tone = PLAN_TONES[index % PLAN_TONES.length];
          return (
            <StaggerItem as="li" key={plan.id} className={plan.featured ? "order-first h-full lg:order-none" : "h-full"}>
              <article
                className={`service-card flex h-full flex-col rounded-[1.6rem] border ${tone.card} ${
                  plan.featured
                    ? "z-10 border-sky-300/50 p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_28px_70px_-24px_rgba(37,99,235,0.9)] sm:p-8 lg:scale-[1.05]"
                    : "border-white/10 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-7"
                }`}
                style={{ "--service-glow": tone.glow } as CSSProperties}
              >
                {plan.badge ? (
                  <p className="relative z-10 mb-4 inline-flex w-fit rounded-full bg-[linear-gradient(100deg,#67b7ff,#3b82f6)] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-[0_10px_24px_-12px_rgba(37,99,235,0.9)]">
                    {plan.badge}
                  </p>
                ) : null}

                <h3 className="relative z-10 font-heading text-2xl font-black italic uppercase tracking-tight text-white">
                  {plan.name}
                </h3>
                <p className="relative z-10 mt-2 text-sm leading-relaxed text-zinc-400">{plan.description}</p>

                <p className="relative z-10 mt-6 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="text-lg font-semibold text-zinc-500 line-through decoration-zinc-500">
                    {formatMoney(plan.price)}
                  </span>
                  <span
                    className={
                      plan.featured
                        ? "bg-[linear-gradient(100deg,#67b7ff,#3b82f6)] bg-clip-text font-heading text-6xl font-black italic tracking-tight text-transparent"
                        : "font-heading text-6xl font-black italic tracking-tight text-white"
                    }
                  >
                    {formatMoney(salePrice(plan.price))}
                  </span>
                  {plan.period ? <span className="text-sm text-zinc-400">{plan.period}</span> : null}
                </p>
                <p className="relative z-10 mt-2 text-sm font-semibold text-[#ff8fa3]">
                  −{NEW_YEAR_SALE.percent}% do {NEW_YEAR_SALE.untilLabel}
                </p>

                <ul className="relative z-10 mt-6 flex flex-1 flex-col gap-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-[0.95rem] text-zinc-200">
                      <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-white ${tone.mark}`}>
                        <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <ButtonLink
                  href={whatsappLink(pricingMeta.whatsappMessage(plan.name))}
                  variant="secondary"
                  className={`relative z-10 mt-8 ${plan.featured ? blueButton : "h-12 w-full border-white/15 bg-white/5 hover:bg-white/10"}`}
                >
                  {plan.cta}
                </ButtonLink>
              </article>
            </StaggerItem>
          );
        })}
      </Stagger>

      <Reveal className="mt-12 lg:mt-24">
        <article
          className="service-card flex flex-col items-start justify-between gap-5 rounded-[1.6rem] border border-white/10 bg-[radial-gradient(120%_140%_at_0%_0%,rgba(96,165,250,0.4),rgba(8,12,28,0.12)_42%,#070b16_74%)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:flex-row sm:items-center sm:p-7"
          style={{ "--service-glow": "rgba(96, 165, 250, 0.7)" } as CSSProperties}
        >
          <div className="relative z-10">
            <p className="font-heading text-xl font-black italic uppercase leading-tight text-white sm:text-2xl">
              {pricingMeta.note.text}
            </p>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400">{pricingMeta.note.description}</p>
          </div>
          <ButtonLink href={CONTACT_HREF} variant="secondary" className={`group relative z-10 h-12 shrink-0 px-6 ${blueFill}`}>
            {pricingMeta.note.button}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </ButtonLink>
        </article>
      </Reveal>
    </Section>
  );
}
