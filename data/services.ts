import {
  Box,
  Clapperboard,
  Image as ImageIcon,
  MonitorPlay,
  MonitorSmartphone,
  Palette,
  Share2,
  Sparkles,
} from "lucide-react";
import type { IconComponent, SectionCopy } from "./types";
import type { ToolId } from "./tools";

export const servicesCopy: SectionCopy = {
  eyebrow: "Usluge",
  title: "Sve što tvom kanalu treba",
  subtitle:
    "Od thumbnail-a koji donosi klik do sajta koji prodaje. Jedan studio, jedan stil, jedna osoba za komunikaciju.",
};

export type Service = {
  id: string;
  icon: IconComponent;
  title: string;
  description: string;
  /** Alati iz `data/tools.ts` čiji se badge prikazuje na kartici */
  tools: ToolId[];
  /** Dodatne tekstualne oznake (npr. tehnologije koje nisu u listi alata) */
  extraBadges?: string[];
};

export const services: Service[] = [
  {
    id: "thumbnails",
    icon: ImageIcon,
    title: "YouTube thumbnail-i",
    description: "Pojedinačni thumbnail-i i cele serije u stilu tvog kanala.",
    tools: ["photoshop"],
  },
  {
    id: "video-editing",
    icon: Clapperboard,
    title: "Video editing",
    description: "Montaža za YouTube, reklame i short form.",
    tools: ["premiere", "aftereffects"],
  },
  {
    id: "motion-design",
    icon: Sparkles,
    title: "Motion design i animacije",
    description: "Intro, outro, lower thirds i motion grafika.",
    tools: ["aftereffects"],
  },
  {
    id: "3d-vfx",
    icon: Box,
    title: "3D i vizuelni efekti",
    description: "3D modeli, renderi i efekti koji izdvajaju kadar.",
    tools: ["blender", "aftereffects"],
  },
  {
    id: "web-design",
    icon: MonitorSmartphone,
    title: "Web dizajn i izrada sajtova",
    description: "Landing stranice, portfolio i sajtovi za brendove.",
    tools: ["figma"],
    extraBadges: ["Next.js"],
  },
  {
    id: "branding",
    icon: Palette,
    title: "Logo i branding kanala",
    description: "Logo, banner, avatar i vizuelni identitet kanala.",
    tools: ["photoshop", "figma"],
  },
  {
    id: "social",
    icon: Share2,
    title: "Social media grafike",
    description: "Objave, story šabloni i cover slike za mreže.",
    tools: ["photoshop", "figma"],
  },
  {
    id: "overlays",
    icon: MonitorPlay,
    title: "Overlay i packaging",
    description: "End screen, watermark i overlay za stream.",
    tools: ["photoshop", "aftereffects"],
  },
];

/** Poslednja kartica u gridu — poziv na akciju */
export const servicesCta = {
  title: "Treba ti nešto što nije na listi?",
  description:
    "Podcast cover, overlay za stream, prezentacija za sponzore... Opiši šta ti treba i reći ćemo ti da li možemo da pomognemo.",
  button: "Pošalji upit",
};
