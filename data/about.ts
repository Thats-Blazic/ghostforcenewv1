import { OWNER_NAME, STATS, STUDIO_NAME } from "@/lib/config";
import type { ToolId } from "./tools";

/**
 * O NAMA / KO STOJI IZA STUDIJA
 * Fotografiju stavi u `public/images/` i upiši putanju u `photo.src`
 * (preporuka: uspravna slika, odnos 4:5, npr. 800×1000).
 */
export const about = {
  eyebrow: "Ko stoji iza studija",
  title: OWNER_NAME,
  role: `Osnivač · ${STUDIO_NAME}`,
  photo: {
    src: "/images/ognjen.svg",
    alt: `${OWNER_NAME}, osnivač studija ${STUDIO_NAME}`,
    width: 800,
    height: 1000,
  },
  bio: [
    `Ja sam ${OWNER_NAME}, osnivač studija ${STUDIO_NAME}. Dizajniram thumbnail-e, montiram video, radim motion design i pravim sajtove za kreatore i brendove koji žele da izgledaju ozbiljno.`,
    "Studio sam pokrenuo sa jednostavnom idejom: kreator ne treba da juri pet različitih freelancera. Sve što tvoja publika vidi, od thumbnail-a do sajta, može da stigne sa jednog mesta, u istom stilu i bez čekanja.",
    "Sa svakim klijentom radim direktno. Nema posrednika: ti kažeš šta ti treba, ja to napravim.",
  ],
  /** Brojke dolaze iz `lib/config.ts` (STATS) */
  stats: [
    { value: STATS.yearsExperience, suffix: "+", label: "godina iskustva" },
    { value: STATS.projects, suffix: "+", label: "projekata" },
    { value: STATS.creators, suffix: "+", label: "klijenata" },
  ],
  toolsLabel: "Alati u kojima radim",
  tools: ["photoshop", "aftereffects", "premiere", "figma", "blender"] satisfies ToolId[],
  cta: "Radi direktno sa mnom",
};
