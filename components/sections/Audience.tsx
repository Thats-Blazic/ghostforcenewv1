import { Check, X } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { audience, audienceCopy } from "@/data/audience";
import { sectionIds } from "@/data/navigation";

const SECTION_ID = sectionIds.audience;

/** "Za koga je / Za koga nije": dve kolone sa checkmark i X listom. */
export function Audience() {
  return (
    <Section id={SECTION_ID}>
      <SectionHeading id={SECTION_ID} copy={audienceCopy} />

      <div className="grid gap-5 lg:grid-cols-2">
        <Reveal className="h-full">
          <div className="relative h-full rounded-2xl bg-ghost-gradient p-px shadow-glow">
            <div className="flex h-full flex-col gap-5 rounded-[calc(1rem-1px)] bg-ghost-surface p-6 sm:p-8">
              <h3 className="font-heading text-xl font-bold sm:text-2xl">{audience.forYou.title}</h3>
              <ul className="flex flex-col gap-3.5">
                {audience.forYou.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-zinc-200">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-ghost-gradient-strong">
                      <Check className="size-3.5 text-white" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal className="h-full" delay={0.1}>
          <div className="card flex h-full flex-col gap-5 p-6 sm:p-8">
            <h3 className="font-heading text-xl font-bold text-zinc-200 sm:text-2xl">
              {audience.notForYou.title}
            </h3>
            <ul className="flex flex-col gap-3.5">
              {audience.notForYou.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-ghost-muted">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-rose-400/40 bg-rose-500/10">
                    <X className="size-3.5 text-rose-300" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
