"use client";

import { useEffect, useState } from "react";
import { NEW_YEAR_SALE } from "@/lib/config";
import { saleDeadline, useSaleActive } from "@/lib/sale";

const UNITS = [
  { key: "days", label: "dana" },
  { key: "hours", label: "sati" },
  { key: "minutes", label: "min" },
  { key: "seconds", label: "sek" },
] as const;

function remaining(now: number) {
  const total = Math.max(0, Math.floor((saleDeadline() - now) / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

/** Odbrojavanje do kraja akcije. Posle roka nestaje samo. */
export function SaleCountdown() {
  const active = useSaleActive();
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const clock = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(clock);
  }, []);

  if (!active) return null;
  const left = now === null ? null : remaining(now);

  return (
    <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <p className="text-lg font-bold sm:text-xl">
        {NEW_YEAR_SALE.title}: −{NEW_YEAR_SALE.percent}% na sve pakete
        <span className="block text-sm font-normal text-zinc-400">Važi do {NEW_YEAR_SALE.untilLabel}</span>
      </p>
      <ul className="flex gap-5 sm:gap-7" role="timer" aria-label={`Preostalo do ${NEW_YEAR_SALE.untilLabel}`}>
        {UNITS.map((unit) => (
          <li key={unit.key} className="min-w-12">
            <p className="font-heading text-3xl font-black italic leading-none tabular-nums sm:text-4xl">
              {left ? String(left[unit.key]).padStart(2, "0") : "--"}
            </p>
            <p className="mt-1 text-xs text-zinc-400">{unit.label}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
