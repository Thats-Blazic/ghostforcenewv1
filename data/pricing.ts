import { CURRENCY, NEW_YEAR_SALE, PRICES, STUDIO_NAME } from "@/lib/config";
import type { SectionCopy } from "./types";

/**
 * CENE / PAKETI
 * Iznosi se menjaju u `lib/config.ts` (PRICES i CURRENCY), a opisi ovde.
 * Na sajtu nema plaćanja — svako dugme vodi na WhatsApp sa popunjenom porukom.
 */

export const pricingCopy: SectionCopy = {
  eyebrow: "Cene",
  title: "Thumbnail *paketi*",
  subtitle: "Jasne cene, bez skrivenih troškova. Izaberi paket i javi se.",
};

export type PricingPlan = {
  id: string;
  name: string;
  description: string;
  price: number;
  /** Tekst pored cene, npr. "po thumbnail-u" */
  period: string;
  features: string[];
  cta: string;
  /** Srednja kartica: gradijent ivica + badge */
  featured?: boolean;
  badge?: string;
};

export const pricingPlans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    description: "Za jedan video ili da probaš kako radimo.",
    price: PRICES.starter,
    period: "po thumbnail-u",
    features: [
      "1 thumbnail po meri",
      "2 runde korekcija",
      "Isporuka za 48h",
      "PNG i JPG, spremno za YouTube",
    ],
    cta: "Naruči Starter",
  },
  {
    id: "popular",
    name: "Creator paket",
    description: "Naša preporuka za kreatore koji objavljuju redovno.",
    price: PRICES.popular,
    period: "",
    features: [
      "10 thumbnail-a u željenom stilu",
      "3 runde korekcija po thumbnail-u",
      "Prioritetna isporuka, 24 do 48h",
      "Izvorni PSD fajlovi",
      "Ušteda u odnosu na pojedinačnu cenu",
    ],
    cta: "Naruči Creator paket",
    featured: true,
    badge: "Naša preporuka",
  },
  {
    id: "pro",
    name: "Pro",
    description: "Mesečna saradnja za ozbiljne kanale i brendove.",
    price: PRICES.pro,
    period: "mesečno",
    features: [
      "Do 40 thumbnail-a mesečno",
      "Neograničene korekcije",
      "Isporuka u roku od 24h",
      "Izvorni fajlovi (PSD i AEP)",
      "Direktna linija sa dizajnerom",
      "Popust na video editing i motion",
    ],
    cta: "Dogovori saradnju",
  },
];

export const pricingMeta = {
  currency: CURRENCY,
  /** Poruka koja se popuni u WhatsApp-u kada klijent klikne na paket */
  whatsappMessage: (planName: string, sale: boolean) =>
    `Zdravo! Javljam se preko sajta ${STUDIO_NAME}. Zanima me paket "${planName}"${sale ? ` uz novogodišnji popust od ${NEW_YEAR_SALE.percent}%` : ""}.`,
  note: {
    text: "Video editing, motion design i web dizajn: cena po dogovoru",
    description:
      "Svaki projekat je drugačiji. Pošalji šta ti treba i dobijaš ponudu sa cenom i rokom.",
    button: "Pošalji upit",
  },
};
