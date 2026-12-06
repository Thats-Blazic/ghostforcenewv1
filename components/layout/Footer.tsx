import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { SocialLinks, contactChannels } from "@/components/ui/SocialLinks";
import { footer, navLinks } from "@/data/navigation";

const headingClasses = "font-heading text-lg font-black italic uppercase tracking-tight text-white";
const linkClasses = "text-sm text-zinc-400 transition hover:text-white";

export function Footer() {
  return (
    <footer className="px-5 pb-28 pt-4 sm:px-8 md:pb-12">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[1.8rem] border border-white/10 bg-[radial-gradient(120%_140%_at_0%_0%,rgba(96,165,250,0.38),rgba(8,12,28,0.08)_42%,#070b16_72%)] px-6 py-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:px-10 sm:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 -top-16 size-56 rounded-full bg-[rgba(96,165,250,0.45)] blur-3xl"
        />

        <div className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-5">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-zinc-400">{footer.description}</p>
            <SocialLinks />
          </div>

          <nav aria-label="Sekcije sajta">
            <h2 className={headingClasses}>{footer.sectionsTitle}</h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <Link href={link.href} className={linkClasses}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={headingClasses}>{footer.contactTitle}</h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {contactChannels.map((channel) => (
                <li key={channel.id}>
                  <a
                    href={channel.href}
                    {...(channel.id !== "email" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={linkClasses}
                  >
                    {channel.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Pravne stranice">
            <h2 className={headingClasses}>{footer.legalTitle}</h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {footer.legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClasses}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="relative mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-sm text-zinc-400 sm:flex-row sm:items-center">
          <p>{footer.copyright}</p>
          <ul className="flex gap-5">
            {footer.legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
