"use client";

import { ButtonLink } from "@/components/ui/Button";
import { pricingMeta, type PricingPlan } from "@/data/pricing";
import { NEW_YEAR_SALE, formatMoney, salePrice, whatsappLink } from "@/lib/config";
import { useSaleActive } from "@/lib/sale";
import { cn } from "@/lib/utils";

export function PlanPrice({ plan }: { plan: PricingPlan }) {
  const sale = useSaleActive();
  return (
    <div className="mt-6 min-h-28">
      <p className="flex h-6 items-center gap-2 text-sm">
        {sale ? (
          <>
            <span className="text-base font-medium text-zinc-400 line-through">
              <span className="sr-only">Redovna cena: </span>
              {formatMoney(plan.price)}
            </span>
            <span className="font-semibold text-ghost-sky">do {NEW_YEAR_SALE.untilLabel}</span>
          </>
        ) : null}
      </p>
      <p className="mt-1 font-heading text-6xl font-black italic leading-none tracking-tight text-white">
        {formatMoney(sale ? salePrice(plan.price) : plan.price)}
      </p>
      <p className="mt-2 text-sm text-zinc-400">{plan.period}</p>
    </div>
  );
}

export function PlanCta({ plan }: { plan: PricingPlan }) {
  const sale = useSaleActive();
  return (
    <ButtonLink
      href={whatsappLink(pricingMeta.whatsappMessage(plan.name, sale))}
      variant={plan.featured ? "primary" : "secondary"}
      className={cn("mt-8 w-full")}
    >
      {plan.cta}
    </ButtonLink>
  );
}
