import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow, Section } from "@/components/ui/Section";
import { ToolBadge } from "@/components/ui/ToolBadge";
import { about } from "@/data/about";
import { CONTACT_HREF, sectionIds } from "@/data/navigation";

/** "Ko stoji iza studija": fotografija, biografija, statistike i alati. Podaci: `data/about.ts`. */
export function About() {
  return (
    <Section id={sectionIds.about}>
      <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal className="relative mx-auto w-full max-w-sm">
          <div
            aria-hidden="true"
            className="absolute -inset-6 bg-[radial-gradient(closest-side,rgba(37,99,235,0.4),transparent)]"
          />
          <div className="relative rounded-3xl bg-ghost-gradient p-px shadow-glow-lg">
            <Image
              src={about.photo.src}
              alt={about.photo.alt}
              width={about.photo.width}
              height={about.photo.height}
              sizes="(min-width: 1024px) 384px, 90vw"
              className="h-auto w-full rounded-[calc(1.5rem-1px)] bg-ghost-surface object-cover"
            />
          </div>
        </Reveal>

        <Reveal className="flex flex-col items-start gap-5" delay={0.1}>
          <Eyebrow>{about.eyebrow}</Eyebrow>
          <div>
            <h2
              id={`${sectionIds.about}-naslov`}
              className="font-heading text-4xl font-bold tracking-tight sm:text-5xl"
            >
              <span className="text-gradient">{about.title}</span>
            </h2>
            <p className="mt-2 text-sm font-semibold uppercase tracking-[0.16em] text-ghost-muted">
              {about.role}
            </p>
          </div>

          <div className="flex flex-col gap-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
            {about.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <ul className="grid w-full grid-cols-3 gap-3">
            {about.stats.map((stat) => (
              <li key={stat.label} className="card flex flex-col gap-1 p-4 text-center">
                <span className="font-heading text-2xl font-bold sm:text-3xl">
                  <span className="text-gradient">
                    <CountUp value={stat.value} suffix={stat.suffix} />
                  </span>
                </span>
                <span className="text-xs text-ghost-muted sm:text-sm">{stat.label}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3">
            <p className="text-sm font-medium text-ghost-muted">{about.toolsLabel}</p>
            <ul className="flex flex-wrap gap-2">
              {about.tools.map((tool) => (
                <li key={tool}>
                  <ToolBadge id={tool} />
                </li>
              ))}
            </ul>
          </div>

          <ButtonLink href={CONTACT_HREF} className="group mt-2">
            {about.cta}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </ButtonLink>
        </Reveal>
      </div>
    </Section>
  );
}
