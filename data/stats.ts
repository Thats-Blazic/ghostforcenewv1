import { STATS } from "@/lib/config";

/**
 * Kartice sa brojačima. Same brojke se menjaju u `lib/config.ts` (STATS),
 * ovde su samo oznake i tekst.
 */
export const stats = [
  {
    value: STATS.projects,
    suffix: "+",
    label: "završenih projekata",
    description: "Thumbnail-i, montaže, animacije i sajtovi",
  },
  {
    value: STATS.creators,
    suffix: "+",
    label: "kreatora i brendova",
    description: "Od malih kanala do velikih imena",
  },
  {
    value: STATS.viewsMillions,
    suffix: "M+",
    label: "pregleda na videima klijenata",
    description: "Na videima sa našim thumbnail-ima",
  },
  {
    value: STATS.deliveryHours,
    suffix: "h",
    label: "prosečna isporuka",
    description: "Za thumbnail-e i manje projekte",
  },
];
