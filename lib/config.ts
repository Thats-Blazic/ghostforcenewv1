/**
 * GLAVNA PODEŠAVANJA SAJTA
 * ------------------------------------------------------------------
 * Ovde menjaš kontakt linkove, ime, brojeve (statistike) i cene.
 * Tekstovi sekcija, radovi, recenzije i pitanja su u folderu `data/`.
 */

/* ----------------------------- Identitet ----------------------------- */

export const STUDIO_NAME = "Ghost Force Studio";
export const OWNER_NAME = "Dizajner";

/** Javna adresa sajta (bez kose crte na kraju). Može i preko env: NEXT_PUBLIC_SITE_URL */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://ghostforcestudio.com"
).replace(/\/$/, "");

/** Godina u footeru ("© 2026 Ghost Force Studio") */
export const COPYRIGHT_YEAR = 2026;

/* ------------------------------ Kontakt ------------------------------ */
/* ZAMENI ove vrednosti svojim pravim linkovima pre objave sajta.        */

/** WhatsApp: https://wa.me/<broj u međunarodnom formatu, bez + i razmaka> */
export const WHATSAPP_URL = "https://wa.me/381612378859";
/** Discord: pozivnica na server ili link ka profilu */
export const DISCORD_URL = "https://discord.gg/bUnrTdR3SE";
export const INSTAGRAM_URL = "https://instagram.com/ghostforcestudio";
export const EMAIL = "ghostforcestudio@gmail.com";

/* ----------------------------- Statistike ---------------------------- */
/* Brojevi se koriste u sekcijama: Hero, Statistike i "Ko stoji iza".    */

export const STATS = {
  /** Završenih projekata (prikazuje se kao "500+") */
  projects: 500,
  /** Kreatora i brendova sa kojima je studio radio ("50+") */
  creators: 50,
  /** Pregleda na videima klijenata, u milionima ("3M+") */
  viewsMillions: 3,
  /** Prosečna isporuka u satima ("48h") */
  deliveryHours: 48,
  /** Godina iskustva ("5+") */
  yearsExperience: 5,
} as const;

/* -------------------------------- Cene ------------------------------- */
/* Opisi paketa su u `data/pricing.ts`, ovde su samo iznosi.             */

export const CURRENCY = "€";

export const PRICES = {
  /** Starter — jedan thumbnail */
  starter: 15,
  /** Naša preporuka — paket od 10 thumbnail-a */
  popular: 60,
  /** Pro — mesečna saradnja */
  pro: 199,
} as const;

/** Novogodišnja akcija. Pune cene ostaju u PRICES, sajt prikazuje umanjene. */
export const NEW_YEAR_SALE = {
  percent: 30,
  untilLabel: "31.01.2027",
  title: "Novogodišnji popust",
} as const;

/** Akcijske cene. Starter i Pro su zaokruženi na ,99, Creator je tačnih −30%. */
const SALE_PRICE = {
  [PRICES.starter]: 9.99,
  [PRICES.popular]: 42,
  [PRICES.pro]: 139.99,
} as const;

export function salePrice(amount: number): number {
  return SALE_PRICE[amount as keyof typeof SALE_PRICE] ?? Math.round(amount * (1 - NEW_YEAR_SALE.percent / 100) * 10) / 10;
}

/** "15€", "9,99€" */
export function formatMoney(amount: number): string {
  const cents = Math.round(amount * 100);
  const text = cents % 100 === 0 ? String(cents / 100) : (cents / 100).toFixed(2).replace(".", ",");
  return `${text}${CURRENCY}`;
}

/* ------------------------------ Pomoćne ------------------------------ */

/** WhatsApp link sa unapred popunjenom porukom */
export function whatsappLink(message?: string): string {
  if (!message) return WHATSAPP_URL;
  const separator = WHATSAPP_URL.includes("?") ? "&" : "?";
  return `${WHATSAPP_URL}${separator}text=${encodeURIComponent(message)}`;
}

/** mailto link sa unapred popunjenim naslovom i porukom */
export function mailtoLink(subject?: string, body?: string): string {
  const params = [
    subject ? `subject=${encodeURIComponent(subject)}` : "",
    body ? `body=${encodeURIComponent(body)}` : "",
  ].filter(Boolean);
  return `mailto:${EMAIL}${params.length ? `?${params.join("&")}` : ""}`;
}
