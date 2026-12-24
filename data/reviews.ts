import type { SectionCopy } from "./types";

/**
 * ISKUSTVA KLIJENATA
 * ------------------------------------------------------------------
 * Imena, slike i recenzije su prave.
 */

export const reviewsCopy: SectionCopy = {
  eyebrow: "Iskustva klijenata",
  title: "Šta kažu kreatori sa kojima radimo",
  subtitle: "Kanali i brendovi koji nose naš potpis.",
};

export type CreatorCard = {
  name: string;
  image: string;
  /** cover seče fotografiju, contain čuva logo ceo */
  fit: "cover" | "contain";
  /** Pozicija lica kod cover slika */
  position?: string;
  /** Pozadina iza logotipa */
  background?: string;
  /** Recenzija tog kreatora. */
  quote: string;
  /** Ocena 1–5, crta se kao zvezdice. */
  rating: number;
};

/** Prava imena, slike i recenzije. */
export const creators: CreatorCard[] = [
  {
    name: "ST Moto",
    image: "/creators/st-moto.png",
    fit: "cover",
    position: "center 30%",
    quote:
      "Iskreno, nisam znao šta da očekujem, ali thumbnail je ispao baš onako kako sam hteo. Poslao ideju, dobio sliku i samo okačio video.",
    rating: 5,
  },
  {
    name: "Gastro Tražilica",
    image: "/creators/gastro-trazilica.png",
    fit: "contain",
    background: "#000",
    quote: "Ljudi sad čim vide video u feedu znaju da je naš. Zadovoljan, nastavljamo.",
    rating: 5,
  },
  {
    name: "Moto Dnevnik",
    image: "/creators/moto-dnevnik.png",
    fit: "contain",
    background: "#fff",
    quote: "Stiglo na vreme, ništa nisam morao da popravljam. To mi je najvažnije.",
    rating: 5,
  },
  {
    name: "Goldenito",
    image: "/creators/goldenito.png",
    fit: "cover",
    position: "center 22%",
    quote:
      "Malo sam sumnjao jer sam do sad imao loša iskustva, ali pogledao je moj kanal i odmah znao šta mi treba. Ne volim da objašnjavam sve iz početka, pa mi je to puno značilo.",
    rating: 5,
  },
  {
    name: "Nauči dizajn",
    image: "/creators/nauci-dizajn.png",
    fit: "cover",
    quote: "Konačno thumbnail koji lepo izgleda i tekst se vidi i na telefonu. Preporuka.",
    rating: 5,
  },
  {
    name: "LaVidaLoca",
    image: "/creators/lavadaloca.png",
    fit: "cover",
    position: "center 18%",
    quote: "Brzo odrađeno, a opet izgleda kao moje, ne kao tuđe. Doći ću opet.",
    rating: 5,
  },
  {
    name: "Petar Cuts",
    image: "/creators/petar-cuts.png",
    fit: "cover",
    position: "center 28%",
    quote: "Nema muke. Napišem šta mi treba i već sutradan imam gotovo.",
    rating: 5,
  },
  {
    name: "Luka Silni",
    image: "/creators/luka-silni.png",
    fit: "cover",
    position: "center 18%",
    quote: "Fino se uklopilo uz video. Nije ispalo da je nešto nalepljeno, a to me je najviše brinulo.",
    rating: 5,
  },
  {
    name: "Mihajlo Madić",
    image: "/creators/mihajlo-madic.png",
    fit: "cover",
    position: "center 28%",
    quote: "Lako se dogovorimo, i uglavnom bude kako sam zamislio. Nekad i bolje.",
    rating: 5,
  },
  {
    name: "Uroš Djurdjević",
    image: "/creators/uros-djurdjevic.jpg",
    fit: "cover",
    quote: "Pomogao mi je da izvučem svoj brend i biznis na najveći nivo... Čista preporuka 10/10!!",
    rating: 5,
  },
];

export type Review = {
  name: string;
  /** Kanal ili brend, npr. "Gaming kanal · 180K pretplatnika" */
  channel: string;
  /** Kratak istaknut rezultat iznad citata */
  highlight: string;
  quote: string;
};

export const reviews: Review[] = [
  {
    name: "Marko J.",
    channel: "Gaming kanal · 180K pretplatnika",
    highlight: "CTR sa 4% na 9%",
    quote:
      "Otkad dizajner radi naše thumbnail-e, CTR nam je skočio sa 4% na 9%. Prvi put imam osećaj da neko zaista razume kako YouTube funkcioniše.",
  },
  {
    name: "Stefan R.",
    channel: "Vlog kanal · 95K pretplatnika",
    highlight: "Prva verzija preko noći",
    quote:
      "Poslao sam ideju uveče, ujutru me je čekala prva verzija. Takvu brzinu i komunikaciju do sada nisam imao ni sa kim.",
  },
  {
    name: "Nikola P.",
    channel: "Tech kanal · 62K pretplatnika",
    highlight: "Sve na jednom mestu",
    quote:
      "Montaža, thumbnail i animacije na jednom mestu. Uštedeo sam sate dopisivanja sa tri različita čoveka.",
  },
  {
    name: "Luka M.",
    channel: "Fitness kanal · 76K pratilaca",
    highlight: "Novi identitet kanala",
    quote:
      "Novi banner i logo su potpuno promenili utisak o kanalu. Sponzori su počeli sami da se javljaju.",
  },
  {
    name: "Jovana S.",
    channel: "Osnivačica brenda",
    highlight: "Sajt za 3 nedelje",
    quote:
      "Sajt koji smo dobili izgleda bolje od sajtova duplo skupljih agencija, a bio je gotov za tri nedelje.",
  },
  {
    name: "Ana K.",
    channel: "Lifestyle kreatorka · 140K pratilaca",
    highlight: "200K+ pregleda po videu",
    quote:
      "Reels montaže su nam podigle preglede sa par hiljada na preko 200 hiljada po videu. Preporuka bez razmišljanja.",
  },
];

/**
 * Screenshot-ovi poruka koji se automatski skrolaju.
 * Slike stavi u `public/messages/` i upiši stvarne dimenzije (širina × visina),
 * da se ništa ne iseče i ne razvuče.
 */
export const messagesCopy = {
  title: "Poruke koje stižu posle isporuke",
};

export const messageScreenshots = [
  { src: "/messages/msg-01.svg", width: 720, height: 440, alt: "Screenshot poruke klijenta 1" },
  { src: "/messages/msg-02.svg", width: 720, height: 520, alt: "Screenshot poruke klijenta 2" },
  { src: "/messages/msg-03.svg", width: 720, height: 400, alt: "Screenshot poruke klijenta 3" },
  { src: "/messages/msg-04.svg", width: 720, height: 480, alt: "Screenshot poruke klijenta 4" },
  { src: "/messages/msg-05.svg", width: 720, height: 440, alt: "Screenshot poruke klijenta 5" },
  { src: "/messages/msg-06.svg", width: 720, height: 520, alt: "Screenshot poruke klijenta 6" },
];
