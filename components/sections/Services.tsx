import Image from "next/image";
import { Tools } from "@/components/sections/Tools";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionTitle } from "@/components/ui/Section";
import { sectionIds } from "@/data/navigation";
import { services, servicesCopy, type Service } from "@/data/services";

const find = (id: string) => services.find((service) => service.id === id)!;
const thumbnails = find("thumbnails");
const withFrame = [
  { service: find("video-editing"), image: "/works/reels/web/klip-3.jpg" },
  { service: find("motion-design"), image: "/works/reels/web/klip-1.jpg" },
];
const shown = new Set([thumbnails.id, ...withFrame.map((item) => item.service.id)]);
const others = services.filter((service) => !shown.has(service.id));
const fan = ["/works/yasuo.jpg", "/works/moto.jpg", "/works/viral-ideas.jpg"];

/** Tri glavne usluge su prikazane pravim radovima, ostale su lista. Tekstovi: `data/services.ts`. */
export function Services() {
  return (
    <Section id={sectionIds.services}>
      <SectionTitle id={sectionIds.services} title={servicesCopy.title} lead={servicesCopy.subtitle} />

      <Reveal>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <li className="panel relative flex min-h-[26rem] flex-col overflow-hidden rounded-3xl p-6 sm:col-span-2 sm:p-8 lg:min-h-[30rem]">
            <ServiceText service={thumbnails} large />
            <div aria-hidden="true" className="thumb-fan">
              {fan.map((src) => (
                <div key={src}>
                  <Image src={src} alt="" fill sizes="460px" className="object-cover" />
                </div>
              ))}
            </div>
          </li>
          {withFrame.map(({ service, image }) => (
            <li key={service.id} className="relative flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-3xl border border-ghost-line p-6">
              <Image src={image} alt="" fill sizes="(min-width: 1024px) 310px, 50vw" className="object-cover" />
              <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-ghost-black via-ghost-black/85 to-transparent" />
              <div className="relative">
                <ServiceText service={service} />
              </div>
            </li>
          ))}
        </ul>
      </Reveal>

      <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-5">
        {others.map((service) => {
          const Icon = service.icon;
          return (
            <li key={service.id} className="flex gap-4 lg:flex-col lg:gap-3">
              <Icon className="size-6 shrink-0 text-ghost-sky" aria-hidden="true" />
              <ServiceText service={service} small />
            </li>
          );
        })}
      </ul>

      <Tools />
    </Section>
  );
}

function ServiceText({ service, large, small }: { service: Service; large?: boolean; small?: boolean }) {
  return (
    <div>
      <h3 className={large ? "text-2xl font-bold sm:text-3xl" : small ? "font-bold leading-snug" : "text-xl font-bold"}>
        {service.title}
      </h3>
      <p className={large ? "mt-2 max-w-sm text-zinc-300" : "mt-1.5 text-sm leading-relaxed text-zinc-300"}>
        {service.description}
      </p>
    </div>
  );
}
