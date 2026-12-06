import type { CSSProperties } from "react";
import { Mail } from "lucide-react";
import { SiDiscord, SiInstagram, SiWhatsapp } from "react-icons/si";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { Container } from "@/components/ui/Section";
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
    card: "bg-[radial-gradient(125%_110%_at_0%_0%,rgba(34,197,94,0.45),rgba(6,22,12,0.1)_48%,#070b16_78%)]",
    glow: "rgba(34, 197, 94, 0.65)",
  },
  {
    href: INSTAGRAM_URL,
    external: true,
    label: finalCta.channels.instagram,
    name: "Instagram",
    icon: SiInstagram,
    iconClass: "bg-[linear-gradient(145deg,#fb7185,#a855f7)]",
    card: "bg-[radial-gradient(125%_110%_at_100%_0%,rgba(236,72,153,0.45),rgba(24,8,20,0.1)_48%,#070b16_78%)]",
    glow: "rgba(236, 72, 153, 0.65)",
  },
  {
    href: DISCORD_URL,
    external: true,
    label: finalCta.channels.discord,
    name: "Discord",
    icon: SiDiscord,
    iconClass: "bg-[linear-gradient(145deg,#818cf8,#5865F2)]",
    card: "bg-[radial-gradient(120%_130%_at_0%_100%,rgba(88,101,242,0.5),rgba(8,12,32,0.1)_48%,#070b16_78%)]",
    glow: "rgba(88, 101, 242, 0.7)",
  },
  {
    href: mailtoLink(),
    external: false,
    label: finalCta.channels.email,
    name: EMAIL,
    icon: Mail,
    iconClass: "bg-[linear-gradient(145deg,#67b7ff,#2563eb)]",
    card: "bg-[radial-gradient(125%_120%_at_100%_100%,rgba(59,130,246,0.5),rgba(8,16,32,0.1)_48%,#070b16_78%)]",
    glow: "rgba(59, 130, 246, 0.7)",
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
        <Reveal className="mb-8 max-w-5xl sm:mb-10">
          <h2
            id={`${sectionIds.contact}-naslov`}
            className="text-left font-heading text-[2.6rem] font-black italic uppercase leading-[0.9] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            {finalCta.title.replace(/\*/g, "")}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">{finalCta.subtitle}</p>
        </Reveal>

        <div className="grid items-start gap-4 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {channels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <li key={channel.name}>
                    <a
                      href={channel.href}
                      {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className={`service-card flex items-center gap-4 rounded-[1.4rem] border border-white/10 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] ${channel.card}`}
                      style={{ "--service-glow": channel.glow } as CSSProperties}
                    >
                      <span className={`service-icon relative z-10 grid size-12 shrink-0 place-items-center rounded-2xl text-white ${channel.iconClass}`}>
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="relative z-10 min-w-0">
                        <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-400">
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
              className="service-card rounded-[1.6rem] border border-white/10 bg-[radial-gradient(120%_140%_at_100%_0%,rgba(96,165,250,0.4),rgba(8,12,28,0.12)_42%,#070b16_74%)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-8"
              style={{ "--service-glow": "rgba(96, 165, 250, 0.7)" } as CSSProperties}
            >
              <h3 className="relative z-10 font-heading text-3xl font-black italic uppercase tracking-tight text-white">
                {contactForm.title}
              </h3>
              <p className="relative z-10 mb-6 mt-2 text-sm leading-relaxed text-zinc-400 sm:text-base">
                {contactForm.subtitle}
              </p>
              <div className="relative z-10">
                <ContactForm />
              </div>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
