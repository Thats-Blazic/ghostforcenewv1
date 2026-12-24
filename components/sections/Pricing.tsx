import { ArrowRight, Check } from "lucide-react";
import { PlanCta, PlanPrice } from "@/components/sections/PlanPrice";
import { SaleCountdown } from "@/components/sections/SaleCountdown";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionTitle } from "@/components/ui/Section";
import { CONTACT_HREF, sectionIds } from "@/data/navigation";
import { pricingCopy, pricingMeta, pricingPlans } from "@/data/pricing";
import { cn } from "@/lib/utils";

/** Iznosi: `lib/config.ts`, opisi: `data/pricing.ts`. */
export function Pricing() {
  return (
    <Section id={sectionIds.pricing}>
      <SectionTitle id={sectionIds.pricing} title={pricingCopy.title} lead={pricingCopy.subtitle} />
      <SaleCountdown />

      <Reveal>
        <ul className="grid items-stretch gap-4 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <li key={plan.id} className={plan.featured ? "max-lg:order-first" : undefined}>
              <article
                className={cn(
                  "flex h-full flex-col rounded-3xl p-6 sm:p-8",
                  plan.featured ? "plan-featured" : "panel",
                )}
              >
                <div className="flex min-h-8 flex-wrap items-center justify-between gap-2">
                  <h3 className="font-heading text-2xl font-black uppercase italic tracking-tight">{plan.name}</h3>
                  {plan.badge ? (
                    <p className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#123a9c]">{plan.badge}</p>
                  ) : null}
                </div>
                <p className={cn("mt-2 text-sm leading-relaxed lg:min-h-12", plan.featured ? "text-blue-100" : "text-zinc-400")}>
                  {plan.description}
                </p>

                <PlanPrice plan={plan} />

                <ul className="mt-6 flex flex-1 flex-col gap-3 border-t border-white/10 pt-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-[0.95rem] text-zinc-100">
                      <Check className="mt-0.5 size-5 shrink-0 text-ghost-sky" strokeWidth={2.5} aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <PlanCta plan={plan} />
              </article>
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-ghost-line pt-8 sm:flex-row sm:items-center">
        <div>
          <p className="text-lg font-bold sm:text-xl">{pricingMeta.note.text}</p>
          <p className="mt-1 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">{pricingMeta.note.description}</p>
        </div>
        <ButtonLink href={CONTACT_HREF} variant="secondary" className="shrink-0">
          {pricingMeta.note.button}
          <ArrowRight className="size-4" aria-hidden="true" />
        </ButtonLink>
      </div>
    </Section>
  );
}
