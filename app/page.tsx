import { Clients } from "@/components/sections/Clients";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { Pack } from "@/components/sections/Pack";
import { Pricing } from "@/components/sections/Pricing";
import { Process } from "@/components/sections/Process";
import { Reviews } from "@/components/sections/Reviews";
import { Services } from "@/components/sections/Services";
import { Works } from "@/components/sections/Works";
import type { Metadata } from "next";

/* Naslov, opis i Open Graph dolaze iz `app/layout.tsx` (tekstovi su u `data/seo.ts`). */
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/**
 * Početna stranica. Sekcije idu redom kojim su ovde navedene;
 * da promeniš redosled ili sakriješ sekciju, pomeri ili obriši njen red.
 * (Top banner, navbar, footer i plutajući kontakt su u `app/layout.tsx`.)
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Clients />
      <Works />
      <Services />
      <Pack />
      <Process />
      <Reviews />
      <Pricing />
      <Faq />
      <FinalCta />
    </>
  );
}
