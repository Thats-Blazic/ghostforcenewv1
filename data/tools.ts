import type { SectionCopy } from "./types";

/**
 * ALATI
 * ------------------------------------------------------------------
 * Logoi su lokalni SVG fajlovi u `public/logos/` (Simple Icons / zvanični znak).
 * `tint: true` — jednobojni znak, boji se u `color`.
 * `tint: false` — puni višebojni logo (Figma).
 */

export const toolsCopy: SectionCopy = {
  eyebrow: "Alati kojima radimo",
  title: "Alati koje koristimo",
  subtitle:
    "Radimo u istim programima kao i najveći studiji, pa dobijaš fajlove koje svaki profesionalac može da otvori.",
};

export type ToolId = "photoshop" | "aftereffects" | "premiere" | "figma" | "blender";

export type Tool = {
  id: ToolId;
  name: string;
  /** Putanja u `public/logos/` */
  logo: string;
  /** Jednobojni znak koji se boji u `color` */
  tint: boolean;
  color: string;
  usage: string;
  description: string;
};

export const tools: Tool[] = [
  {
    id: "photoshop",
    name: "Adobe Photoshop",
    logo: "/logos/photoshop.png",
    tint: false,
    color: "#31A8FF",
    usage: "Thumbnail-i i grafika",
    description: "Thumbnail, photo editing, banneri i graphic design za social media.",
  },
  {
    id: "aftereffects",
    name: "Adobe After Effects",
    logo: "/logos/aftereffects.png",
    tint: false,
    color: "#9999FF",
    usage: "Motion graphics i animacije",
    description: "Motion graphics, animirani tekst, intro i outro, vizuelni efekti.",
  },
  {
    id: "premiere",
    name: "Adobe Premiere Pro",
    logo: "/logos/premiere.png",
    tint: false,
    color: "#9999FF",
    usage: "Montaža",
    description: "Montaža, ritam, zvuk i kolor za YouTube, reklame i short form.",
  },
  {
    id: "figma",
    name: "Figma",
    logo: "/logos/figma.svg",
    tint: false,
    color: "#A259FF",
    usage: "Web i UI dizajn",
    description: "Web i UI dizajn, wireframe-i i prototipovi pre početka razvoja.",
  },
  {
    id: "blender",
    name: "Blender",
    logo: "/logos/blender.svg",
    tint: true,
    color: "#E87D0D",
    usage: "3D i render",
    description: "3D modeli, scene i renderi koji radovima daju dubinu.",
  },
];

export function getTool(id: ToolId): Tool {
  const tool = tools.find((item) => item.id === id);
  if (!tool) throw new Error(`Nepoznat alat: ${id}`);
  return tool;
}
