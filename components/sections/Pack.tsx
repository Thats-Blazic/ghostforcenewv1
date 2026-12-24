import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Container } from "@/components/ui/Section";
import { packCopy, packItems, PACK_URL } from "@/data/pack";
import { sectionIds } from "@/data/navigation";

export function Pack() {
  return (
    <section id={sectionIds.pack} aria-labelledby={`${sectionIds.pack}-naslov`} className="relative py-10">
      <Container>
        <Reveal>
          <div className="relative grid items-center gap-6 overflow-hidden rounded-3xl border border-[#ff2a4a]/25 bg-[radial-gradient(90%_120%_at_20%_50%,#2a060e,#0b0406_65%)] p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:p-8">
            <div className="relative">
              <Image
                src="/pack/ghost-pack.png"
                alt="Kutija Ghost Force Pack, neon duh na crnoj pozadini"
                width={1024}
                height={895}
                className="pack-image mx-auto w-full max-w-md object-contain lg:max-w-none"
              />
            </div>

            <div className="relative">
              <p className="inline-flex items-center rounded-full bg-[#ff2a4a] px-3 py-1 text-sm font-bold text-white">
                {packCopy.badge}
              </p>
              <h2
                id={`${sectionIds.pack}-naslov`}
                className="display-title mt-4 text-[clamp(2.3rem,5vw,4rem)]"
              >
                {packCopy.title}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">{packCopy.lead}</p>

              <ul className="mt-7 grid grid-cols-3 gap-x-4 gap-y-5 sm:flex sm:flex-wrap sm:gap-x-8">
                {packItems.map((item) => (
                  <li key={item.label} className="sm:min-w-20">
                    <p className="font-heading text-3xl font-black italic text-white">{item.value}</p>
                    <p className="text-sm text-zinc-400">{item.label}</p>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-sm text-zinc-300">{packCopy.file}</p>

              <a
                href={PACK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex h-12 items-center rounded-full bg-[#d9143a] px-6 text-[0.95rem] font-semibold text-white transition hover:brightness-110"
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
