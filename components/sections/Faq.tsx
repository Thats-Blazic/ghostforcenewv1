import { GhostBot } from "@/components/sections/GhostBot";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { faqs } from "@/data/faq";
import { sectionIds } from "@/data/navigation";

/** JSON-LD ostaje, da pretraživači i dalje vide odgovore. Čet je ono što posetilac koristi. */
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export function Faq() {
  return (
    <Section id={sectionIds.faq}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <Reveal>
        <GhostBot headingId={`${sectionIds.faq}-naslov`} />
      </Reveal>
    </Section>
  );
}
