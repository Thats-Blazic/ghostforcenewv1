import type { CSSProperties } from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { sectionIds } from "@/data/navigation";
import { creators, reviewsCopy } from "@/data/reviews";

const CARD_WASH = [
  "bg-[radial-gradient(125%_110%_at_0%_0%,rgba(99,102,241,0.55),rgba(8,16,32,0.08)_46%,#070b16_78%)]",
  "bg-[radial-gradient(125%_110%_at_100%_0%,rgba(236,72,153,0.45),rgba(24,8,20,0.08)_48%,#070b16_78%)]",
  "bg-[radial-gradient(120%_130%_at_0%_0%,rgba(34,211,238,0.45),rgba(8,18,36,0.08)_42%,#070b16_76%)]",
  "bg-[radial-gradient(130%_140%_at_100%_0%,rgba(249,115,22,0.5),rgba(24,12,6,0.08)_50%,#070b16_78%)]",
  "bg-[radial-gradient(125%_110%_at_0%_100%,rgba(16,185,129,0.45),rgba(6,22,18,0.08)_48%,#070b16_78%)]",
  "bg-[radial-gradient(125%_110%_at_100%_100%,rgba(168,85,247,0.5),rgba(16,8,28,0.08)_46%,#070b16_78%)]",
  "bg-[radial-gradient(125%_120%_at_0%_0%,rgba(244,63,94,0.45),rgba(20,8,12,0.08)_48%,#070b16_78%)]",
];

const CARD_GLOW = [
  "rgba(99, 102, 241, 0.7)",
  "rgba(236, 72, 153, 0.65)",
  "rgba(34, 211, 238, 0.6)",
  "rgba(249, 115, 22, 0.65)",
  "rgba(16, 185, 129, 0.65)",
  "rgba(168, 85, 247, 0.65)",
  "rgba(244, 63, 94, 0.65)",
];

function Stars({ rating }: { rating: number }) {
  const filled = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <span className="inline-flex items-center gap-1" aria-label={`Ocena ${filled} od 5`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          aria-hidden="true"
          className={
            index < filled
              ? "size-[15px] fill-amber-400 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.45)]"
              : "size-[15px] fill-white/10 text-white/20"
          }
        />
      ))}
    </span>
  );
}

/** Recenzije: širok kadar, zvezdice i citat. Ocena je u `data/reviews.ts`. */
export function Reviews() {
  return (
    <Section id={sectionIds.reviews}>
      <Reveal className="mb-8 max-w-5xl sm:mb-10">
        <h2
          id={`${sectionIds.reviews}-naslov`}
          className="text-left font-heading text-[2.6rem] font-black italic uppercase leading-[0.9] tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          {reviewsCopy.title}
        </h2>
      </Reveal>

      <Stagger as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {creators.map((creator, index) => (
          <StaggerItem as="li" key={creator.name} className="h-full">
            <article
              className={`service-card group flex h-full flex-col rounded-[1.6rem] border border-white/10 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] ${CARD_WASH[index % CARD_WASH.length]}`}
              style={{ "--service-glow": CARD_GLOW[index % CARD_GLOW.length] } as CSSProperties}
            >
              <span
                className="relative aspect-video overflow-hidden rounded-[1.15rem] ring-1 ring-white/10"
                style={{ background: creator.background ?? "#070b16" }}
              >
                <Image
                  src={creator.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 380px, 50vw"
                  className={
                    creator.fit === "contain"
                      ? "object-contain p-8 transition duration-700 ease-out group-hover:scale-[1.04]"
                      : "object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                  }
                  style={{ objectPosition: creator.position ?? "center" }}
                />
                {creator.fit === "cover" ? (
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
                ) : null}
              </span>

              <div className="relative z-10 flex flex-1 flex-col px-2.5 pb-2 pt-4">
                <Stars rating={creator.rating} />
                <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed text-zinc-200">
                  <span className="mr-1 font-heading text-2xl font-black italic leading-none text-gradient" aria-hidden="true">
                    „
                  </span>
                  {creator.quote}“
                </blockquote>
                <h3 className="mt-4 font-heading text-lg font-bold tracking-tight text-white">{creator.name}</h3>
              </div>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
