"use client";

import { useEffect, useState } from "react";
import { NEW_YEAR_SALE } from "@/lib/config";

const UNITS = [
  { key: "days", label: "Dana" },
  { key: "hours", label: "Sati" },
  { key: "minutes", label: "Min" },
  { key: "seconds", label: "Sek" },
] as const;

function saleDeadline(label: string) {
  const [day, month, year] = label.split(".").map(Number);
  return new Date(year, month - 1, day, 23, 59, 59).getTime();
}

function remaining(until: number, now: number) {
  const total = Math.max(0, Math.floor((until - now) / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

/** Odbrojavanje novogodišnjeg popusta, iznad thumbnail paketa. */
export function SaleCountdown() {
  const until = saleDeadline(NEW_YEAR_SALE.untilLabel);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const clock = window.setInterval(tick, 1000);
    return () => window.clearInterval(clock);
  }, []);

  const clock = now === null ? null : remaining(until, now);

  return (
    <div className="my-8 flex flex-col gap-6 rounded-[1.6rem] border border-white/10 bg-white/[0.04] px-5 py-5 sm:my-10 sm:px-7 sm:py-6 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <p className="text-sm font-semibold text-[#ff8fa3]">−{NEW_YEAR_SALE.percent}% na sve pakete</p>
        <p className="mt-1 font-heading text-3xl font-black uppercase italic leading-none tracking-tight text-white sm:text-4xl">
          {NEW_YEAR_SALE.title}
        </p>
        <p className="mt-2 text-sm text-zinc-400">Važi do {NEW_YEAR_SALE.untilLabel}</p>
      </div>
      <ul className="grid grid-cols-4 gap-2 sm:gap-3" aria-label={`Preostalo do ${NEW_YEAR_SALE.untilLabel}`}>
        {UNITS.map((unit) => (
          <li key={unit.key} className="min-w-16 rounded-2xl border border-white/10 bg-black/40 px-2 py-3 text-center sm:min-w-20 sm:px-4">
            <p className="font-heading text-3xl font-black italic tabular-nums leading-none text-white sm:text-4xl">
              {String(clock?.[unit.key] ?? 0).padStart(2, "0")}
            </p>
            <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">{unit.label}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
