import { Mail } from "lucide-react";
import { SiDiscord, SiInstagram, SiWhatsapp } from "react-icons/si";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { Container, SectionTitle } from "@/components/ui/Section";
import { contactForm, finalCta } from "@/data/contact";
import { sectionIds } from "@/data/navigation";
import { DISCORD_URL, EMAIL, INSTAGRAM_URL, mailtoLink, whatsappLink } from "@/lib/config";

const channels = [
  {
    href: whatsappLink(finalCta.whatsappMessage),
    external: true,
    label: finalCta.primaryButton,
    name: "WhatsApp",
    icon: SiWhatsapp,
    iconClass: "bg-[linear-gradient(145deg,#4ade80,#16a34a)]",
  },
  {
    href: INSTAGRAM_URL,
    external: true,
    label: finalCta.channels.instagram,
    name: "Instagram",
    icon: SiInstagram,
    iconClass: "bg-[linear-gradient(145deg,#fb7185,#a855f7)]",
  },
  {
    href: DISCORD_URL,
    external: true,
    label: finalCta.channels.discord,
    name: "Discord",
    icon: SiDiscord,
    iconClass: "bg-[linear-gradient(145deg,#818cf8,#5865F2)]",
  },
  {
    href: mailtoLink(),
    external: false,
    label: finalCta.channels.email,
    name: EMAIL,
    icon: Mail,
    iconClass: "bg-[linear-gradient(145deg,#67b7ff,#2563eb)]",
  },
];

/**
 * Finalni CTA + kontakt (id="kontakt" — ovde vode svi "Kontaktiraj nas" dugmići).
 */
export function FinalCta() {
  return (
    <section
      id={sectionIds.contact}
      aria-labelledby={`${sectionIds.contact}-naslov`}
      className="relative py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <SectionTitle id={sectionIds.contact} title={finalCta.title} lead={finalCta.subtitle} stacked />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <ul className="grid h-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {channels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <li key={channel.name}>
                    <a
                      href={channel.href}
                      {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="panel panel-link flex h-full items-center gap-4 rounded-3xl p-5"
                    >
                      <span className={`grid size-12 shrink-0 place-items-center rounded-2xl text-white ${channel.iconClass}`}>
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm text-zinc-400">
                          {channel.label}
                        </span>
                        <span className="block truncate font-heading text-lg font-bold text-white">{channel.name}</span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <article
              className="panel rounded-3xl p-6 sm:p-8"
            >
              <h3 className="font-heading text-3xl font-black italic uppercase tracking-tight text-white">
                {contactForm.title}
              </h3>
              <p className="mb-6 mt-2 text-sm leading-relaxed text-zinc-400 sm:text-base">
                {contactForm.subtitle}
              </p>
              <div >
                <ContactForm />
              </div>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
