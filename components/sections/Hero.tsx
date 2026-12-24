import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { hero } from "@/data/hero";
import { sectionIds } from "@/data/navigation";
import { creators } from "@/data/reviews";
import { works } from "@/data/works";
import { cn } from "@/lib/utils";

const mosaic = works.filter((work) => work.category === "thumbnails");
const faces = creators.filter((creator) => creator.fit === "cover").slice(0, 5);
const named = faces.slice(0, 3);

/**
 * Zid thumbnail-a u kome su svi prigušeni, a po jedan zasvetli:
 * naslov „Izdvoji se od konkurencije“ prikazan slikom. Kartica zasvetli i pod kursorom.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-naslov"
      className="relative -mt-(--nav-height) grid min-h-[min(100svh,64rem)] overflow-hidden pt-(--nav-height)"
    >
      <HeroMosaic />

      <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center justify-center px-5 pb-24 pt-14 text-center sm:px-8">
        <p className="hero-enter text-base font-semibold text-ghost-sky sm:text-lg">{hero.badge}</p>

        <h1
          id="hero-naslov"
          className="hero-enter mt-5 font-heading font-extrabold uppercase leading-[0.95] tracking-tight text-[clamp(2rem,11vw,8.4rem)]"
          style={{ animationDelay: "0.06s" }}
        >
          <span className="block text-[0.6em] [word-spacing:0.08em]">
            Izdvoji se <span className="font-medium lowercase">od</span>
          </span>
          <span className="hero-word block pr-[0.06em] font-black italic">konkurencije</span>
        </h1>

        <p className="hero-enter mt-7 max-w-xl text-base leading-relaxed text-zinc-200 sm:text-lg" style={{ animationDelay: "0.12s" }}>
          {hero.lead}
        </p>

        <div
          className="hero-enter pointer-events-auto mt-9 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row"
          style={{ animationDelay: "0.18s" }}
        >
          <ButtonLink href={hero.primaryCta.href} size="lg" className="w-full sm:w-auto sm:min-w-52">
            {hero.primaryCta.label}
            <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href={hero.secondaryCta.href} size="lg" variant="secondary" className="w-full bg-black/50 sm:w-auto sm:min-w-52">
            {hero.secondaryCta.label}
          </ButtonLink>
        </div>

        <a
          href={`/#${sectionIds.reviews}`}
          className="hero-enter pointer-events-auto mt-10 flex flex-col items-center gap-3 rounded-2xl text-sm text-zinc-300 transition hover:text-white sm:flex-row"
          style={{ animationDelay: "0.24s" }}
        >
          <span className="flex -space-x-3">
            {faces.map((creator) => (
              <span
                key={creator.name}
                className="relative size-11 overflow-hidden rounded-full border-2 border-ghost-black"
                style={{ background: creator.background ?? "#111830" }}
              >
                <Image
                  src={creator.image}
                  alt=""
                  fill
                  sizes="44px"
                  className="object-cover"
                  style={{ objectPosition: creator.position ?? "center" }}
                />
              </span>
            ))}
          </span>
          <span>
            {named.map((creator) => creator.name).join(", ")} i još {creators.length - named.length} kreatora
          </span>
        </a>
      </div>
    </section>
  );
}

const COLUMN_DURATION = [92, 118, 104, 126, 98, 112, 108];
const CARDS_PER_COLUMN = 12;

function HeroMosaic() {
  return (
    <div aria-hidden="true" className="thumb-wall">
      <div className="thumb-wall-in">
        {COLUMN_DURATION.map((duration, column) => {
          const items = Array.from(
            { length: CARDS_PER_COLUMN },
            (_, index) => mosaic[(column * 5 + index) % mosaic.length],
          );
          return (
            <div key={column} className="thumb-col">
              <div className="thumb-track" style={{ animationDuration: `${duration}s` }}>
                {[...items, ...items].map((work, index) => (
                  <div
                    key={`${work.id}-${index}`}
                    className={cn(
                      "thumb-card relative aspect-video w-full overflow-hidden rounded-xl",
                      (column * 5 + index * 3) % 7 === 0 && "thumb-lit",
                    )}
                    style={{ "--lit-delay": `${((column * 4 + index * 5) % 14) - 14}s` } as CSSProperties}
                  >
                    <Image src={work.image} alt="" fill sizes="340px" className="object-cover" />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <div className="hero-shade" />
    </div>
  );
}
