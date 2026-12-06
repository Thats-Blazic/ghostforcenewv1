import { COPYRIGHT_YEAR, NEW_YEAR_SALE, OWNER_NAME, STUDIO_NAME } from "@/lib/config";

/** ID-jevi sekcija (koriste se za anchor linkove, npr. /#radovi) */
export const sectionIds = {
  works: "radovi",
  services: "usluge",
  tools: "alati",
  process: "proces",
  about: "o-nama",
  reviews: "iskustva",
  audience: "za-koga",
  pricing: "cene",
  comparison: "zasto-mi",
  faq: "pitanja",
  contact: "kontakt",
  pack: "pack",
} as const;

/** Link ka kontakt sekciji — na njega vode svi glavni CTA dugmići */
export const CONTACT_HREF = `/#${sectionIds.contact}`;

/** Linkovi u navbaru i footeru */
export const navLinks = [
  { label: "Radovi", href: `/#${sectionIds.works}`, id: sectionIds.works },
  { label: "Usluge", href: `/#${sectionIds.services}`, id: sectionIds.services },
  { label: "Alati", href: `/#${sectionIds.tools}`, id: sectionIds.tools },
  { label: "Proces", href: `/#${sectionIds.process}`, id: sectionIds.process },
  { label: "Iskustva", href: `/#${sectionIds.reviews}`, id: sectionIds.reviews },
  { label: "Paketi", href: `/#${sectionIds.pricing}`, id: sectionIds.pricing },
  { label: "Ghost Bot", href: `/#${sectionIds.faq}`, id: sectionIds.faq },
  { label: "Ghost Pack", href: `/#${sectionIds.pack}`, id: sectionIds.pack },
];

/** Linkovi u sredini navbara (footer i dalje koristi celu listu) */
export const headerLinks = [
  navLinks[0],
  navLinks[1],
  navLinks[3],
  navLinks[5],
  navLinks[6],
];

export const navCta = { label: "Kontaktiraj nas", href: CONTACT_HREF };

/** Tanka traka na vrhu stranice */
export const banner = {
  enabled: true,
  text: `${NEW_YEAR_SALE.title} −${NEW_YEAR_SALE.percent}% na sve pakete do ${NEW_YEAR_SALE.untilLabel}`,
  cta: { label: "Pogledaj pakete", href: `/#${sectionIds.pricing}` },
  closeLabel: "Zatvori obaveštenje",
};

export const footer = {
  description:
    "Thumbnail dizajn, video editing, motion design i web dizajn za kreatore i brendove koji žele da ih publika primeti.",
  sectionsTitle: "Sekcije",
  contactTitle: "Kontakt",
  legalTitle: "Pravno",
  legalLinks: [
    { label: "Uslovi korišćenja", href: "/uslovi" },
    { label: "Privatnost", href: "/privatnost" },
  ],
  copyright: `© ${COPYRIGHT_YEAR} ${STUDIO_NAME} · ${OWNER_NAME}`,
};

/** Plutajući elementi (WhatsApp dugme i mobilna traka) */
export const floating = {
  whatsappLabel: "Piši nam na WhatsApp",
  whatsappMessage: `Zdravo! Javljam se preko sajta ${STUDIO_NAME}.`,
  mobileBarLabel: "Kontaktiraj nas",
};
