import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Container } from "@/components/ui/Section";
import { packCopy, packItems, PACK_URL } from "@/data/pack";
import { sectionIds } from "@/data/navigation";

export function Pack() {
  return (
    <section id={sectionIds.pack} aria-labelledby={`${sectionIds.pack}-naslov`} className="relative pb-8 pt-4 sm:pb-12">
      <Container>
        <Reveal>
          <div className="relative grid items-center gap-6 overflow-hidden rounded-[2rem] border border-white/10 bg-[#070b16] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-16 top-0 size-64 rounded-full bg-[rgba(255,42,74,0.35)] blur-3xl"
            />
            <div className="relative">
              <Image
                src="/pack/ghost-pack.png"
                alt="Kutija Ghost Force Pack, neon duh na crnoj pozadini"
                width={1024}
                height={895}
                className="mx-auto w-full max-w-md object-contain lg:max-w-none"
              />
            </div>

            <div className="relative">
              <p className="inline-flex items-center rounded-full bg-[#ff2a4a] px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                {packCopy.badge}
              </p>
              <h2
                id={`${sectionIds.pack}-naslov`}
                className="mt-4 text-left font-heading text-[2.4rem] font-black italic uppercase leading-[0.9] tracking-tight text-white sm:text-6xl"
              >
                {packCopy.title}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">{packCopy.lead}</p>

              <ul className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {packItems.map((item) => (
                  <li key={item.label} className="rounded-2xl border border-white/10 bg-white/5 px-3 py-3">
                    <p className="font-heading text-2xl font-black italic text-white">{item.value}</p>
                    <p className="text-sm text-zinc-400">{item.label}</p>
                  </li>
                ))}
              </ul>

              <p className="mt-4 text-sm text-zinc-400">{packCopy.file}</p>

              <a
                href={PACK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex h-12 items-center rounded-full bg-[linear-gradient(100deg,#ff4d6a,#ff2a4a)] px-6 text-[0.95rem] font-semibold text-white shadow-[0_12px_40px_rgba(255,42,74,0.35)] transition hover:brightness-110"
              >
                {packCopy.cta}
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
