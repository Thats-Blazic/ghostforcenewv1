import { STUDIO_NAME } from "@/lib/config";
import type { SectionCopy } from "./types";

export const comparisonCopy: SectionCopy = {
  eyebrow: "Poređenje",
  title: `Zašto *${STUDIO_NAME}*`,
  subtitle: "Razlika koju osetiš već posle prve poruke.",
};

export const comparison = {
  us: {
    title: STUDIO_NAME,
    items: [
      {
        title: "Brza isporuka",
        description: "Thumbnail-i za 24 do 48h, sa rokom koji znaš unapred.",
      },
      {
        title: "Korekcije uključene u cenu",
        description: "Doterujemo dok rezultat ne bude ono što si tražio.",
      },
      {
        title: "Sve usluge na jednom mestu",
        description: "Thumbnail, video, motion, web i branding u istom stilu.",
      },
      {
        title: "Direktna komunikacija sa dizajnerom",
        description: "Pišeš osobi koja radi tvoj projekat, bez posrednika.",
      },
    ],
  },
  versusLabel: "VS",
  others: {
    title: "Ostali",
    items: [
      "Čekaš danima, bez jasnog roka",
      "Svaka izmena se dodatno naplaćuje",
      "Poseban freelancer za svaku stvar",
      "Posrednici i poruke koje se gube",
    ],
  },
};
