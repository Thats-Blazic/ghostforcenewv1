import { OWNER_NAME, STUDIO_NAME } from "@/lib/config";

/** Tekstovi za Google, Open Graph (Facebook, Discord, WhatsApp...) i Twitter/X kartice. */
export const seo = {
  title: `${STUDIO_NAME}  `,
  titleTemplate: `%s · ${STUDIO_NAME}`,
  description: `${STUDIO_NAME} · ${OWNER_NAME} — thumbnail dizajn za YouTubere i kreatore, video editing, motion design i web dizajn. Brza isporuka i direktna komunikacija.`,
  keywords: [
    "thumbnail dizajn",
    "YouTube thumbnail",
    "video editing",
    "video montaža",
    "motion design",
    "web dizajn",
    "izrada sajtova",
    "YouTube branding",
    "banner za YouTube",
    "logo dizajn",
    STUDIO_NAME,
    OWNER_NAME,
  ],
  ogImageAlt: `${STUDIO_NAME} — thumbnail-i, video i dizajn koji teraju ljude da kliknu`,
  /** Opis u JSON-LD (Organization) */
  organizationDescription:
    "Kreativni studio za YouTubere, kreatore i brendove: thumbnail dizajn, video editing, motion design, web dizajn i branding kanala.",
  founderJobTitle: "Osnivač, dizajner i video editor",
};
