"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SiWhatsapp } from "react-icons/si";
import { ButtonLink } from "@/components/ui/Button";
import { CONTACT_HREF, floating, sectionIds } from "@/data/navigation";
import { whatsappLink } from "@/lib/config";
import { cn } from "@/lib/utils";

/**
 * Plutajući kontakt:
 * - desktop: okruglo WhatsApp dugme dole desno
 * - mobilni: sticky traka na dnu sa dugmetom "Kontaktiraj nas" + WhatsApp
 *
 * Pojavljuje se kada posetilac prođe hero, a sakriva se dok je kontakt
 * sekcija na ekranu (da ne prekriva formu).
 */
export function FloatingContact() {
  const pathname = usePathname();
  const [pastHero, setPastHero] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // kontakt sekcija postoji samo na početnoj, pa se traži ponovo pri promeni stranice
    const contact = document.getElementById(sectionIds.contact);
    if (!contact) return;

    const observer = new IntersectionObserver(([entry]) => setContactVisible(entry.isIntersecting), {
      rootMargin: "0px 0px -15% 0px",
    });
    observer.observe(contact);
    return () => {
      observer.disconnect();
      setContactVisible(false);
    };
  }, [pathname]);

  const visible = pastHero && !contactVisible;
  const whatsappHref = whatsappLink(floating.whatsappMessage);
  const hiddenClasses = "pointer-events-none translate-y-6 opacity-0";

  return (
    <>
      {/* Desktop: plutajuće WhatsApp dugme */}
      <div
        inert={!visible}
        className={cn(
          "fixed bottom-6 right-6 z-30 hidden transition duration-300 md:block",
          !visible && hiddenClasses,
        )}
      >
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={floating.whatsappLabel}
          className="btn-primary grid size-14 place-items-center rounded-full"
        >
          <SiWhatsapp className="size-7" aria-hidden="true" />
        </a>
      </div>

      {/* Mobilni: sticky traka na dnu */}
      <div
        inert={!visible}
        className={cn(
          "fixed inset-x-0 bottom-0 z-30 border-t border-ghost-line bg-ghost-black/85 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl transition duration-300 md:hidden",
          !visible && hiddenClasses,
        )}
      >
        <div className="mx-auto flex max-w-md items-center gap-3">
          <ButtonLink href={CONTACT_HREF} className="flex-1">
            <MessageCircle className="size-5" aria-hidden="true" />
            {floating.mobileBarLabel}
          </ButtonLink>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={floating.whatsappLabel}
            className="btn-primary grid size-12 shrink-0 place-items-center rounded-full"
          >
            <SiWhatsapp className="size-6" aria-hidden="true" />
          </a>
        </div>
      </div>
    </>
  );
}
