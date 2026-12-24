"use client";

import { AnimatePresence, m } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { headerLinks, navCta, navLinks, sectionIds } from "@/data/navigation";
import { cn } from "@/lib/utils";

const SECTION_IDS = navLinks.map((link) => link.id);

/** Vraća ID sekcije koja je trenutno na sredini ekrana (za isticanje linka u navbaru). */
function useActiveSection(ids: string[]) {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    const onScreen = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) onScreen.add(entry.target.id);
          else onScreen.delete(entry.target.id);
        }
        setActive(ids.find((id) => onScreen.has(id)) ?? null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => {
      observer.disconnect();
      setActive(null);
    };
    // `pathname`: sekcije postoje samo na početnoj, pa se posmatranje obnavlja pri promeni stranice
  }, [ids, pathname]);

  return active;
}

/** Sticky navbar sa blur pozadinom, anchor linkovima i hamburger menijem na mobilnom. */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-colors duration-300",
        scrolled || menuOpen ? "bg-ghost-black/85 backdrop-blur-xl" : "bg-transparent",
      )}
    >
      <div className="mx-auto grid h-(--nav-height) w-full max-w-7xl grid-cols-[1fr_auto] items-center gap-3 px-4 sm:gap-4 sm:px-8 lg:grid-cols-[1fr_auto_1fr]">
        <Logo onClick={closeMenu} />

        <nav aria-label="Glavna navigacija" className="hidden lg:block">
          <ul className="flex items-center gap-5 xl:gap-8">
            {headerLinks.map((link) => (
              <li key={link.id}>
                <Link
                  href={link.href}
                  aria-current={active === link.id ? "location" : undefined}
                  className={cn(
                    "text-[15px] font-medium transition",
                    active === link.id ? "text-white" : "text-zinc-300 hover:text-white",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center justify-end gap-2">
          <Link
            href={`/#${sectionIds.pack}`}
            aria-current={active === sectionIds.pack ? "location" : undefined}
            className="hidden h-11 items-center whitespace-nowrap gap-1.5 rounded-full border border-[#ff2a4a]/70 bg-[#ff2a4a]/15 px-3.5 text-sm font-black uppercase italic tracking-tight text-white transition hover:bg-[#ff2a4a]/30 md:inline-flex"
          >
            Ghost Pack
            <span className="rounded-full bg-[#ff2a4a] px-1.5 py-px text-[10px] font-bold not-italic leading-4 tracking-normal">
              Free
            </span>
          </Link>
          <ButtonLink href={navCta.href} size="sm" className="max-sm:!hidden px-5">
            {navCta.label}
          </ButtonLink>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobilni-meni"
            aria-label={menuOpen ? "Zatvori meni" : "Otvori meni"}
            className="grid size-11 place-items-center rounded-full border border-ghost-line-strong bg-white/5 text-white transition hover:bg-white/10 lg:hidden"
          >
            {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <m.nav
            id="mobilni-meni"
            aria-label="Mobilna navigacija"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-ghost-line lg:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 sm:px-8">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    aria-current={active === link.id ? "location" : undefined}
                    className={cn(
                      "block rounded-xl px-4 py-3 font-heading text-lg font-semibold transition",
                      link.id === sectionIds.pack
                        ? "border border-[#ff2a4a]/50 bg-[#ff2a4a]/15 text-white"
                        : active === link.id
                          ? "bg-white/10 text-white"
                          : "text-zinc-300 hover:bg-white/5 hover:text-white",
                    )}
                  >
                    {link.label}
                    {link.id === sectionIds.pack ? (
                      <span className="ml-2 rounded-full bg-[#ff2a4a] px-2 py-0.5 align-middle text-[10px] font-bold not-italic tracking-normal">
                        Free
                      </span>
                    ) : null}
                  </Link>
                </li>
              ))}
              <li className="pt-3">
                <ButtonLink href={navCta.href} onClick={closeMenu} className="w-full">
                  {navCta.label}
                </ButtonLink>
              </li>
            </ul>
          </m.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
