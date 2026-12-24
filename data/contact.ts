import { STUDIO_NAME } from "@/lib/config";

/** Finalni CTA + kontakt forma */
export const finalCta = {
  eyebrow: "Kontakt",
  /** Reči između *zvezdica* su u gradijentu */
  title: "Spreman da podigneš svoj *kanal ili brend* na novi nivo?",
  subtitle:
    "Javi se danas i opiši šta ti treba. Dobijaš jasan predlog, cenu i rok, bez obaveze.",
  primaryButton: "Piši na WhatsApp",
  whatsappMessage: `Zdravo! Javljam se preko sajta ${STUDIO_NAME}. Zanima me saradnja.`,
  channelsLabel: "Ili nas pronađi ovde",
  channels: {
    discord: "Uđi na server",
    instagram: "Pogledaj profil",
    email: "Piši na email",
  },
};

/** Vrednosti koje forma šalje serveru (ne menjaj bez izmene i u `serviceOptions`) */
export const SERVICE_VALUES = [
  "thumbnail",
  "video-editing",
  "motion-design",
  "web-dizajn",
  "logo-branding",
  "drugo",
] as const;

export type ServiceValue = (typeof SERVICE_VALUES)[number];

export const serviceOptions: { value: ServiceValue; label: string }[] = [
  { value: "thumbnail", label: "Thumbnail" },
  { value: "video-editing", label: "Video editing" },
  { value: "motion-design", label: "Motion design" },
  { value: "web-dizajn", label: "Web dizajn" },
  { value: "logo-branding", label: "Logo i branding" },
  { value: "drugo", label: "Drugo" },
];

export function serviceLabel(value: string): string {
  return serviceOptions.find((option) => option.value === value)?.label ?? value;
}

export const contactForm = {
  title: "Pošalji upit",
  subtitle: "Popuni formu i javljamo ti se u najkraćem roku.",
  fields: {
    name: { label: "Ime", placeholder: "Kako se zoveš?" },
    contact: {
      label: "Email, Instagram ili Discord",
      placeholder: "Gde da ti odgovorimo?",
    },
    channel: {
      label: "Kanal / link",
      placeholder: "youtube.com/@tvojkanal",
      optional: "opciono",
    },
    service: { label: "Tip usluge", placeholder: "Izaberi uslugu" },
    message: {
      label: "Poruka",
      placeholder: "Opiši ukratko šta ti treba, rok i reference ako ih imaš.",
    },
  },
  submit: "Pošalji poruku",
  submitting: "Slanje...",
  success: {
    title: "Poruka je poslata!",
    text: "Hvala na javljanju. Odgovaramo ti u najkraćem roku.",
    again: "Pošalji novu poruku",
  },
  /** Prikazuje se kada email slanje nije podešeno ili ne uspe */
  fallback: {
    title: "Još jedan klik do slanja",
    text: "Tvoja poruka je spremna. Pošalji je direktno preko WhatsApp-a ili emaila:",
    whatsapp: "Pošalji preko WhatsApp-a",
    email: "Pošalji emailom",
    back: "Nazad na formu",
  },
  error: "Proveri označena polja i pokušaj ponovo.",
  privacyNote: "Slanjem poruke prihvataš",
  privacyLink: "politiku privatnosti",
  emailSubject: `Upit sa sajta — ${STUDIO_NAME}`,
};

/** Poruke o greškama (validacija na serveru) */
export const contactErrors = {
  name: "Unesi ime (najmanje 2 karaktera).",
  contact: "Unesi email, Instagram ili Discord da bismo mogli da ti odgovorimo.",
  channel: "Link je predugačak.",
  service: "Izaberi tip usluge.",
  messageShort: "Poruka je prekratka (najmanje 10 karaktera).",
  messageLong: "Poruka je predugačka (najviše 2000 karaktera).",
  invalid: "Neispravan zahtev.",
};
