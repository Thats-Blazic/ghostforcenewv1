import Image from "next/image";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";
import { clientsCopy } from "@/data/clients";
import { creators } from "@/data/reviews";

/** Marquee sa istim kreatorima kao u sekciji recenzija. */
export function Clients() {
  return (
    <section aria-labelledby="klijenti-naslov" className="relative py-12 sm:py-16">
      <Reveal>
        <h2
          id="klijenti-naslov"
          className="mb-8 px-5 text-center text-xs font-semibold uppercase tracking-[0.2em] text-ghost-muted sm:text-sm"
        >
          {clientsCopy.title}
        </h2>
        <Marquee duration={45} gap="0.875rem">
          {creators.map((creator) => (
            <div
              key={creator.name}
              className="flex shrink-0 items-center gap-3 rounded-full border border-ghost-line bg-ghost-surface py-2 pl-2 pr-5"
            >
              <span
                className="relative size-10 shrink-0 overflow-hidden rounded-full"
                style={{ background: creator.background ?? "#11131a" }}
              >
                <Image
                  src={creator.image}
                  alt=""
                  fill
                  sizes="40px"
                  className={creator.fit === "contain" ? "object-contain p-1" : "object-cover"}
                  style={{ objectPosition: creator.position ?? "center" }}
                />
              </span>
              <span className="font-heading text-sm font-semibold text-white">{creator.name}</span>
            </div>
          ))}
        </Marquee>
      </Reveal>
    </section>
  );
}
