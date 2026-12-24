import type { CSSProperties } from "react";
import { Section, SectionTitle } from "@/components/ui/Section";
import { sectionIds } from "@/data/navigation";
import { processCopy, processSteps } from "@/data/process";

/**
 * Koraci saradnje kao slojevi u After Effects timeline-u: svaki sledeći počinje
 * kasnije, a playhead prelazi preko njih dok posetilac skroluje.
 */
export function Process() {
  return (
    <Section id={sectionIds.process}>
      <SectionTitle id={sectionIds.process} title={processCopy.title} lead={processCopy.subtitle} />

      <div className="timeline">
        <div aria-hidden="true" className="timeline-ruler" />
        <ol>
          {processSteps.map((step, index) => (
            <li key={step.title} className="timeline-row" style={{ "--step": index } as CSSProperties}>
              <h3 className="flex items-center gap-3 font-bold leading-snug">
                <span aria-hidden="true" className="w-5 shrink-0 font-heading font-black italic text-ghost-sky">
                  {index + 1}
                </span>
                <span className="sr-only">{`Korak ${index + 1}: `}</span>
                {step.title}
              </h3>
              <div className="timeline-lane">
                <p className="timeline-clip">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <div aria-hidden="true" className="timeline-area">
          <div className="timeline-playhead" />
        </div>
      </div>
    </Section>
  );
}
