import { STATS } from "@/lib/config";
import { CONTACT_HREF, sectionIds } from "./navigation";

export const hero = {
  badge: "#1 za thumbnail dizajn i editing",
  /** Naslov je složen u Hero.tsx: „Izdvoji se“ / malo „od“ / veliko „konkurencije“. */
  title: "Izdvoji se od konkurencije",
  lead: "Thumbnail, video, motion i sajt za kreatore i brendove koji žele da ih publika primeti.",
  clientsLabel: "Iza najvećih imena",
  primaryCta: { label: "Naruči projekat", href: CONTACT_HREF },
  secondaryCta: { label: "Pogledaj radove", href: `/#${sectionIds.works}` },
  toolsLabel: "Radimo u:",

  /**
   * Kolaž radova pored naslova — tačno 3 slike (16:9).
   * Prva je najveća i u prvom planu. Zameni svojim najboljim radovima.
   */
  collage: [
    { src: "/works/thumb-01.svg", alt: "Primer YouTube thumbnail-a iz portfolija" },
    { src: "/works/thumb-02.svg", alt: "Primer thumbnail-a za gaming kanal" },
    { src: "/works/video-01.svg", alt: "Primer kadra iz video montaže" },
  ],

  /** Dve male "plutajuće" oznake preko kolaža */
  chips: {
    delivery: `Isporuka za ${STATS.deliveryHours}h`,
    projects: `${STATS.projects}+ projekata`,
  },
};
