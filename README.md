# Ghost Force Studio

Produkcioni landing sajt za **Ghost Force Studio** (Ognjen Blažić) — thumbnail dizajn, video editing, motion design i web dizajn.

Jedna dugačka, tamna landing stranica (srpski, latinica) bez login-a, naloga i baze. Svi CTA vode na WhatsApp / Discord / Instagram / email.

## Pokretanje

```bash
# iz foldera projekta (gde je package.json)
npm install
npm run dev
```

Otvori [http://localhost:3000](http://localhost:3000).

| Komanda | Šta radi |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Produkcijski build |
| `npm run start` | Pokreće build lokalno |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript provera |
| `npm run placeholders` | Regeneriše SVG placeholdere |

## Gde šta menjam

### Kontakt, ime, cene, statistike — `lib/config.ts`

```ts
export const OWNER_NAME = "Ognjen Blažić";
export const WHATSAPP_URL = "https://wa.me/3816xxxxxxx";
export const DISCORD_URL = "https://discord.gg/...";
export const INSTAGRAM_URL = "https://instagram.com/...";
export const EMAIL = "kontakt@tvojdomen.com";

export const STATS = { projects: 500, creators: 50, ... };
export const PRICES = { starter: 15, popular: 60, pro: 199 };
```

**Pre objave obavezno zameni** WhatsApp, Discord, Instagram i email.

### Tekstovi i sadržaj — folder `data/`

| Fajl | Sadržaj |
| --- | --- |
| `data/hero.ts` | Hero naslov, dugmad, kolaž |
| `data/stats.ts` | Kartice statistika |
| `data/clients.ts` | Marquee klijenata |
| `data/works.ts` | Portfolio (kategorije, radovi, pre/posle) |
| `data/services.ts` | Usluge |
| `data/tools.ts` | Alati (Photoshop, AE, Premiere, Figma, Blender) |
| `data/process.ts` | Koraci procesa |
| `data/about.ts` | Biografija Ognjena |
| `data/reviews.ts` | Recenzije + screenshot poruka |
| `data/audience.ts` | Za koga je / nije |
| `data/pricing.ts` | Opisi paketa (iznosi su u `lib/config.ts`) |
| `data/comparison.ts` | Ghost Force vs ostali |
| `data/faq.ts` | FAQ accordion |
| `data/contact.ts` | Finalni CTA + tekstovi forme |
| `data/navigation.ts` | Navbar linkovi, banner, floating CTA |
| `data/seo.ts` | SEO naslov i opis |
| `data/legal.ts` | Uslovi i privatnost |

Reči između `*zvezdica*` u naslovima renderuju se u ljubičasto-roza gradijentu.

### Slike — `public/`

| Šta | Folder | Podešavanje |
| --- | --- | --- |
| Portfolio radovi | `public/works/` | `data/works.ts` → polje `image` |
| Pre / posle | `public/works/` | `data/works.ts` → `beforeAfter` |
| Screenshot poruka | `public/messages/` | `data/reviews.ts` |
| Foto (Ognjen) | `public/images/` | `data/about.ts` |

Uputstvo za radove: [`public/works/README.md`](public/works/README.md).

Primer u `data/works.ts`:

```ts
{
  id: "thumb-01",
  category: "thumbnails",
  client: "Ime kanala",
  title: "Gaming thumbnail serija",
  result: "CTR sa 4% na 9%",
  image: "/works/moji-rad.jpg",          // ← tvoja slika
  // videoUrl: "https://youtube.com/watch?v=...",  // za video → embed u modalu
  // liveUrl: "https://primer.com",                // za web → link ka sajtu
}
```

### Dizajn (boje, fontovi)

- CSS varijable i stilovi: `app/globals.css` (`--ghost-black`, `--ghost-purple`, `--ghost-pink`…)
- Tailwind tokeni: `tailwind.config.ts`
- Fontovi (Space Grotesk + Inter): `app/layout.tsx`

## Kontakt forma i Resend

Forma šalje na `POST /api/contact` (`app/api/contact/route.ts`).

1. Kopiraj `.env.example` → `.env.local`
2. Popuni:

```env
NEXT_PUBLIC_SITE_URL=https://tvojdomen.com
RESEND_API_KEY=re_xxx
CONTACT_TO_EMAIL=kontakt@tvojdomen.com
CONTACT_FROM_EMAIL=Ghost Force Studio <forma@tvojdomen.com>
```

Bez `RESEND_API_KEY` forma i dalje radi: posetiocu se nude WhatsApp / mailto sa već popunjenom porukom. Validacija je preko Zod-a; honeypot polje filtrira spam.

## Struktura projekta

```
app/
  page.tsx                 # landing (sve sekcije)
  layout.tsx               # navbar, footer, SEO, JSON-LD
  globals.css
  api/contact/route.ts     # kontakt forma
  uslovi/  privatnost/     # pravne stranice
  sitemap.ts  robots.ts
components/
  layout/                  # TopBanner, Navbar, Footer, FloatingContact
  sections/                # Hero, Stats, Works, Services, Tools, …
  ui/                      # dugmad, modal, marquee, forma, …
data/                      # sav sadržaj (tekst, radovi, cene opisi…)
lib/config.ts              # kontakt, STATS, PRICES
public/works/              # ← tvoji radovi
```

## Deploy na Vercel

1. Gurni repo na GitHub (ili poveži folder direktno).
2. [vercel.com/new](https://vercel.com/new) → importuj projekat.
3. **Root Directory**: ako je projekat u podfolderu `ghostforcenew/`, podesi to u Vercel podešavanjima.
4. Environment Variables (isto kao `.env.local`):
   - `NEXT_PUBLIC_SITE_URL`
   - `RESEND_API_KEY` (opciono)
   - `CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL` (opciono)
5. Deploy.

CLI alternativa:

```bash
npx vercel
```

## Checklist pre objave

- [ ] Kontakt linkovi i email u `lib/config.ts`
- [ ] `NEXT_PUBLIC_SITE_URL` u env
- [ ] Pravi radovi umesto placeholder-a u `public/works/`
- [ ] Foto u `public/images/`
- [ ] Cene i paketi (`lib/config.ts` + `data/pricing.ts`)
- [ ] FAQ odgovori usklađeni sa tvojim pravilima rada
- [ ] Resend (ako želiš email iz forme)
- [ ] `npm run build` prolazi bez grešaka
