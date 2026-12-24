"use client";

import { useSyncExternalStore } from "react";
import { NEW_YEAR_SALE } from "@/lib/config";

/** Kraj akcije: poslednji sekund dana iz `NEW_YEAR_SALE.untilLabel` ("31.01.2027"). */
export function saleDeadline() {
  const [day, month, year] = NEW_YEAR_SALE.untilLabel.split(".").map(Number);
  return new Date(year, month - 1, day, 23, 59, 59).getTime();
}

export const isSaleActive = () => Date.now() < saleDeadline();

function subscribe(notify: () => void) {
  const timer = window.setInterval(notify, 15_000);
  return () => window.clearInterval(timer);
}

/** Kad akcija istekne, baner, odbrojavanje i snižene cene se sami sklanjaju. */
export function useSaleActive() {
  return useSyncExternalStore(subscribe, isSaleActive, () => true);
}
