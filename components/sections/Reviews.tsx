"use client";

import { ChevronLeft, ChevronRight, Pause, Play, Star } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Section, SectionTitle } from "@/components/ui/Section";
import { sectionIds } from "@/data/navigation";
import { creators, reviewsCopy, type CreatorCard } from "@/data/reviews";
import { cn } from "@/lib/utils";

const TOTAL = creators.length;
const SWIPE = 40;

/**
 * Špil kreatora: gornja karta odleti, sledeća dođe, a citat se ispisuje reč po reč.
 * Traka ispod aktivnog kreatora meri vreme; kad se napuni, ide sledeći.
 * Staje pod mišem, van ekrana, na pauzu i uz „smanji animacije“. Podaci: `data/reviews.ts`.
 */
export function Reviews() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);

  const move = useCallback((step: number) => setActive((current) => (current + step + TOTAL) % TOTAL), []);

  useEffect(() => {
    if (!stage.current) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Section id={sectionIds.reviews} className="overflow-hidden">
      <SectionTitle id={sectionIds.reviews} title={reviewsCopy.title} lead={reviewsCopy.subtitle} />

      <div ref={stage} className="review-stage" data-running={inView && !paused}>
        <div
          className="grid items-center gap-10 lg:grid-cols-[25rem_1fr] lg:gap-20"
          onTouchStart={(event) => {
            touchX.current = event.touches[0].clientX;
          }}
          onTouchEnd={(event) => {
            if (touchX.current === null) return;
            const distance = event.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(distance) > SWIPE) move(distance < 0 ? 1 : -1);
          }}
        >
          <div aria-hidden="true" className="review-deck">
            {creators.map((creator, index) => {
              const place = (index - active + TOTAL) % TOTAL;
              return (
                <div
                  key={creator.name}
                  className="review-photo"
                  data-place={place === TOTAL - 1 ? "gone" : Math.min(place, 3)}
                  style={{ background: creator.background ?? "#111830" }}
                >
                  <CreatorImage creator={creator} sizes="400px" padding="p-10" />
                </div>
              );
            })}
          </div>

          <div className="grid" aria-live={paused ? "polite" : "off"}>
            {creators.map((creator, index) => (
              <Quote key={creator.name} creator={creator} active={index === active} />
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-10">
          <ul className="grid flex-1 gap-1.5 sm:gap-3" style={{ gridTemplateColumns: `repeat(${TOTAL}, minmax(0, 1fr))` }}>
            {creators.map((creator, index) => (
              <li key={creator.name}>
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  aria-label={`Recenzija: ${creator.name}`}
                  aria-current={index === active}
                  className="review-pick"
                >
                  <span
                    className="relative block aspect-square w-full max-w-14 overflow-hidden rounded-full"
                    style={{ background: creator.background ?? "#111830" }}
                  >
                    <CreatorImage creator={creator} sizes="56px" padding="p-1" />
                  </span>
                  <span className="hidden text-center text-sm leading-tight lg:block">{creator.name}</span>
                  <span className="review-bar">
                    {index === active ? <span key={active} onAnimationEnd={() => move(1)} /> : null}
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <div className="flex justify-center gap-2">
            <RoundButton label="Prethodna recenzija" onClick={() => move(-1)}>
              <ChevronLeft className="size-5" aria-hidden="true" />
            </RoundButton>
            <RoundButton label={paused ? "Nastavi smenjivanje" : "Pauziraj smenjivanje"} onClick={() => setPaused((value) => !value)}>
              {paused ? <Play className="size-4 fill-current" aria-hidden="true" /> : <Pause className="size-4 fill-current" aria-hidden="true" />}
            </RoundButton>
            <RoundButton label="Sledeća recenzija" onClick={() => move(1)}>
              <ChevronRight className="size-5" aria-hidden="true" />
            </RoundButton>
          </div>
        </div>
      </div>
    </Section>
  );
}

function CreatorImage({ creator, sizes, padding }: { creator: CreatorCard; sizes: string; padding: string }) {
  return (
    <Image
      src={creator.image}
      alt=""
      fill
      sizes={sizes}
      className={creator.fit === "contain" ? cn("object-contain", padding) : "object-cover"}
      style={{ objectPosition: creator.position ?? "center" }}
    />
  );
}

/** Svi citati dele isto polje, pa visina ne skače kad se smene. */
function Quote({ creator, active }: { creator: CreatorCard; active: boolean }) {
  const words = `„${creator.quote}“`.split(" ");
  const rating = Math.max(0, Math.min(5, Math.round(creator.rating)));

  return (
    <figure className="review-quote" data-active={active} aria-hidden={!active}>
      <blockquote className="text-[clamp(1.3rem,2.5vw,2.1rem)] font-semibold leading-[1.35] text-pretty">
        {words.map((word, index) => (
          <span key={index}>
            <span className="review-word" style={{ "--i": index } as CSSProperties}>
              {word}
            </span>{" "}
          </span>
        ))}
      </blockquote>
      <figcaption className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className="review-name font-heading text-2xl font-black uppercase italic tracking-tight text-ghost-sky">
          {creator.name}
        </span>
        <span role="img" aria-label={`Ocena ${rating} od 5`} className="flex gap-1">
          {Array.from({ length: 5 }, (_, index) => (
            <Star
              key={index}
              aria-hidden="true"
              className={cn("review-star size-5", index < rating ? "fill-amber-400 text-amber-400" : "text-white/25")}
              style={{ "--i": index } as CSSProperties}
            />
          ))}
        </span>
      </figcaption>
    </figure>
  );
}

function RoundButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="panel panel-link grid size-12 place-items-center rounded-full"
    >
      {children}
    </button>
  );
}
