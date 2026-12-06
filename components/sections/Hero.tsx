import { ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { clients } from "@/data/clients";
import { hero } from "@/data/hero";
import { sectionIds } from "@/data/navigation";
import { works } from "@/data/works";

const mosaic = works.filter((work) => work.category === "thumbnails");
const featured = clients.filter((client) => client.avatar).slice(0, 3);
const restCount = Math.max(clients.length - featured.length, 0);

/** Hero u stilu studijskog sajta: mozaik radova iza velikog naslova. */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-naslov"
      className="relative -mt-(--nav-height) min-h-svh overflow-hidden pt-(--nav-height)"
    >
      <HeroMosaic />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-5 pb-16 pt-10 text-center sm:px-8 sm:pt-16 lg:pb-24 lg:pt-20">
        <p className="hero-enter inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-1.5 text-xs font-semibold text-zinc-100 backdrop-blur-md sm:text-sm">
          <span aria-hidden="true" className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-ghost-purple opacity-75 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-ghost-purple" />
          </span>
          {hero.badge}
        </p>

        <h1
          id="hero-naslov"
          className="hero-enter mt-6 flex max-w-5xl flex-col items-center font-heading font-extrabold uppercase leading-[0.88] tracking-tight"
          style={{ animationDelay: "0.06s" }}
        >
          <span className="text-[2.6rem] text-white sm:text-6xl lg:text-7xl">Izdvoji se</span>
          <span className="mt-2 flex items-center justify-center gap-3 sm:mt-3 sm:gap-5">
            <span className="text-[2.6rem] font-normal not-italic normal-case text-white sm:text-6xl lg:text-7xl">
              od
            </span>
            <span className="bg-[linear-gradient(100deg,#67b7ff,#3b82f6)] bg-clip-text text-[3.1rem] font-extrabold italic text-transparent sm:text-7xl lg:text-[6.6rem]">
              konkurencije
            </span>
          </span>
        </h1>

        <div className="hero-enter mt-10 flex flex-col items-center" style={{ animationDelay: "0.18s" }}>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-400">
            {hero.clientsLabel}
          </p>
          <ul className="mt-4 flex max-w-3xl flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {featured.map((client) => (
              <li key={client.name}>
                <a
                  href={`/#${sectionIds.works}`}
                  className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-[#0b1020]/80 py-1.5 pl-1.5 pr-5 text-left shadow-[0_10px_30px_-16px_rgba(0,0,0,0.9)] backdrop-blur-md transition hover:border-white/20 hover:bg-[#12182b]"
                >
                  <span className="relative size-12 shrink-0 overflow-hidden rounded-full">
                    <Image
                      src={client.avatar!}
                      alt=""
                      fill
                      sizes="48px"
                      className="object-cover"
                      style={{ objectPosition: client.avatarPosition ?? "center" }}
                    />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-[15px] font-bold tracking-tight text-white">{client.name}</span>
                    <span className="block text-xs text-zinc-400">
                      {client.type} {client.followers}
                    </span>
                  </span>
                </a>
              </li>
            ))}
            {restCount > 0 ? (
              <li>
                <a
                  href={`/#${sectionIds.works}`}
                  className="inline-flex h-[3.4rem] items-center rounded-full border border-white/10 bg-black/40 px-5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-white/25 hover:bg-black/60"
                >
                  +{restCount} brendova
                </a>
              </li>
            ) : null}
          </ul>
        </div>

        <div
          className="hero-enter mt-8 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row"
          style={{ animationDelay: "0.24s" }}
        >
          <ButtonLink
            href={hero.secondaryCta.href}
            size="lg"
            variant="secondary"
            className="group h-12 w-full border-0 bg-[linear-gradient(100deg,#67b7ff,#3b82f6)] px-7 text-[15px] font-semibold text-white shadow-[0_12px_30px_-14px_rgba(59,130,246,0.95)] hover:border-0 hover:bg-[linear-gradient(100deg,#67b7ff,#3b82f6)] hover:brightness-110 sm:w-auto sm:min-w-52"
          >
            {hero.secondaryCta.label}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </ButtonLink>
          <Link
            href={hero.primaryCta.href}
            className="inline-flex h-12 w-full items-center justify-center rounded-full border border-[#ff2a4a]/70 bg-[#ff2a4a]/15 px-7 text-[15px] font-black uppercase italic tracking-tight text-white shadow-[0_0_22px_rgba(255,42,74,0.28)] transition hover:border-[#ff2a4a] hover:bg-[#ff2a4a]/25 sm:w-auto sm:min-w-52"
          >
            {hero.primaryCta.label}
          </Link>
        </div>

        <a
          href={`/#${sectionIds.works}`}
          className="hero-enter mt-10 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400 transition hover:text-white"
          style={{ animationDelay: "0.36s" }}
        >
          Skroluj dole
          <ChevronDown className="bounce-y size-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

const COLUMN_COUNT = 7;
const CARDS_PER_COLUMN = 12;
const COLUMN_DURATION = [72, 90, 108, 78, 96, 114, 84];

function HeroMosaic() {
  const columns = Array.from({ length: COLUMN_COUNT }, (_, column) =>
    Array.from({ length: CARDS_PER_COLUMN }, (_, index) => mosaic[(column * 3 + index) % mosaic.length]),
  );

  return (
    <div aria-hidden="true" className="thumb-wall pointer-events-none">
      <div className="thumb-wall-in">
        {columns.map((items, column) => (
          <ThumbColumn key={column} items={items} duration={COLUMN_DURATION[column]} />
        ))}
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_58%_54%_at_50%_46%,rgba(5,2,8,0.9)_0%,rgba(5,2,8,0.72)_42%,rgba(5,2,8,0.38)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-ghost-black" />
    </div>
  );
}

function ThumbColumn({ items, duration }: { items: typeof mosaic; duration: number }) {
  const loop = [...items, ...items];

  return (
    <div className="thumb-col">
      <div className="thumb-track" style={{ animationDuration: `${duration}s` }}>
        {loop.map((work, index) => (
          <div key={`${work.id}-${index}`} className="thumb-card relative aspect-video w-full overflow-hidden rounded-2xl">
            <Image src={work.image} alt="" fill sizes="320px" className="object-cover brightness-[0.7]" />
          </div>
        ))}
      </div>
    </div>
  );
}
