import type { SectionCopy } from "./types";

/**
 * PORTFOLIO
 * ------------------------------------------------------------------
 * Slike stavljaš u `public/works/` i ovde upisuješ putanju (npr. "/works/moj-rad.jpg").
 * Sve slike u gridu su 16:9.
 *
 * VAŽNO: klijenti, opisi i rezultati ispod su PRIMERI — zameni ih svojim
 * pravim radovima i brojkama pre objave sajta.
 */

export const worksCopy: SectionCopy = {
  eyebrow: "Naši radovi",
  title: "Ovo ćemo napraviti *za tebe*",
  subtitle: "Klikni na rad da ga pogledaš u punoj veličini.",
};

/** Izdvojeni thumbnail-i. Prvi je velika kartica, ostali idu pored i ispod. */
export const featuredWorkIds = [
  "gta",
  "viral",
  "yasuo",
  "marketing",
  "gastro",
  "moto",
  "borizona",
] as const;

/** Kratki format ispod thumbnail-a. Klipovi su u `public/works/reels/`. */
export const reelWorkIds = ["klip-1", "klip-2", "klip-3", "klip-4"] as const;

export const workCategories = [
  { id: "thumbnails", label: "Thumbnail-i" },
  { id: "video", label: "Video editing" },
  { id: "motion", label: "Motion design" },
  { id: "web", label: "Web dizajn" },
  { id: "branding", label: "Logo/Branding" },
] as const;

export type WorkCategory = (typeof workCategories)[number]["id"];

export type Work = {
  id: string;
  category: WorkCategory;
  /** Naziv klijenta / kanala */
  client: string;
  /** Šta je urađeno */
  title: string;
  /** Kratak opis rezultata, npr. "CTR povećan sa 4% na 9%" */
  result: string;
  /** Slika 16:9 iz `public/works/` (thumbnail, cover videa ili mockup sajta) */
  image: string;
  /** Lokalni mp4, npr. "/works/reels/klip-1.mp4". Kartica ga vrti utišano, modal sa zvukom. */
  videoFile?: string;
  /** Mali klip bez zvuka koji se vrti na kartici */
  previewFile?: string;
  /** Slika kanala pored naslova; bez nje se crta prvo slovo */
  avatar?: string;
  /** YouTube ili Vimeo link — rad dobija play ikonicu i otvara video u modalu */
  videoUrl?: string;
  /** Link ka živom sajtu (za web dizajn) */
  liveUrl?: string;
};

export const works: Work[] = [
  /* ---------------------------- Thumbnail-i ---------------------------- */
  { id: "peki", category: "thumbnails", client: "Peki", title: "Moraš biti bogat", result: "YouTube thumbnail", image: "/works/peki.jpg" },
  { id: "orlando", category: "thumbnails", client: "Orlando Santucci", title: "Taught sales to Zac's clients", result: "YouTube thumbnail", image: "/works/orlando.jpg" },
  { id: "ilovaca", category: "thumbnails", client: "Doktor Habi", title: "Oranje smrznute ilovače", result: "YouTube thumbnail", image: "/works/ilovaca.jpg" },
  { id: "ux-ui", category: "thumbnails", client: "Nauci Dizajn", title: "Dobre i loše strane UX/UI dizajna", result: "YouTube thumbnail", image: "/works/ux-ui.jpg", avatar: "/creators/nauci-dizajn.png" },
  { id: "bodybuilder", category: "thumbnails", client: "Peter", title: "Bodybuilder shape while working 9-5", result: "YouTube thumbnail", image: "/works/bodybuilder.jpg" },
  { id: "baterije", category: "thumbnails", client: "Mindset", title: "Puna i prazna baterija", result: "YouTube thumbnail", image: "/works/baterije.png" },
  { id: "ome-tv", category: "thumbnails", client: "Stefke", title: "OME Live TV", result: "YouTube thumbnail", image: "/works/ome-tv.jpg" },
  { id: "stomatalog", category: "thumbnails", client: "Kristina Horvat", title: "10 stvari bez kojih ne mogu kao stomatolog", result: "YouTube thumbnail", image: "/works/stomatalog.jpg" },
  { id: "marketing", category: "thumbnails", client: "Ivan", title: "Marketing tajne", result: "YouTube thumbnail", image: "/works/marketing-tajne.jpg" },
  { id: "vavada", category: "thumbnails", client: "Šmergut", title: "Vavada live stream", result: "YouTube thumbnail", image: "/works/vavada.jpg" },
  { id: "penzija", category: "thumbnails", client: "Vladimir Đukanović", title: "Penzija te košta 2,5 miliona €", result: "YouTube thumbnail", image: "/works/penzija.jpg" },
  { id: "viral", category: "thumbnails", client: "Lamine", title: "Infinite viral ideas", result: "YouTube thumbnail", image: "/works/viral-ideas.jpg" },
  { id: "direct-action", category: "thumbnails", client: "Vartalaap", title: "Direct Action Day", result: "YouTube thumbnail", image: "/works/direct-action.jpg" },
  { id: "telegram", category: "thumbnails", client: "Ramiz", title: "Unlocking Telegram for mobile growth", result: "YouTube thumbnail", image: "/works/telegram.jpg" },
  { id: "yasuo", category: "thumbnails", client: "Krtoni", title: "Najbolji balkanski Yasuo / Yone", result: "YouTube thumbnail", image: "/works/yasuo.jpg" },
  { id: "moto", category: "thumbnails", client: "ST Moto", title: "Pobjednik klase?", result: "YouTube thumbnail", image: "/works/moto.jpg", avatar: "/creators/st-moto.png" },
  { id: "epic-fail", category: "thumbnails", client: "Andrew", title: "Epic Fail", result: "YouTube thumbnail", image: "/works/epic-fail.jpg" },
  { id: "gastro", category: "thumbnails", client: "Gastro", title: "Novogodišnji specijal", result: "YouTube thumbnail", image: "/works/gastro.jpg", avatar: "/creators/gastro-trazilica.png" },
  { id: "dizne", category: "thumbnails", client: "Ivkee", title: "Otišle dizne", result: "YouTube thumbnail", image: "/works/dizne.jpg" },
  { id: "suma", category: "thumbnails", client: "Sergej", title: "Noć u šumi", result: "YouTube thumbnail", image: "/works/suma.jpg" },
  { id: "borizona", category: "thumbnails", client: "Borizona", title: "Live Borizona", result: "YouTube thumbnail", image: "/works/borizona.jpg" },
  { id: "stream", category: "thumbnails", client: "Mihajlo Madic", title: "Stream počinje uskoro", result: "YouTube thumbnail", image: "/works/stream.jpg", avatar: "/creators/mihajlo-madic.png" },
  { id: "gta", category: "thumbnails", client: "Luka Obradović", title: "GTA maraton", result: "YouTube thumbnail", image: "/works/gta-maraton.jpg" },

  /* ---------------------------- Kratki format --------------------------- */
  {
    id: "klip-1",
    category: "video",
    client: "Ghost Force",
    avatar: "/brand/favicon.png",
    title: "Boost CTR Now",
    result: "Boost CTR Now",
    image: "/works/reels/web/klip-1.jpg",
    previewFile: "/works/reels/web/klip-1-preview.mp4",
    videoFile: "/works/reels/web/klip-1.mp4",
  },
  {
    id: "klip-2",
    category: "video",
    client: "Djurdjevic Tattoo",
    avatar: "/creators/uros-djurdjevic.jpg",
    title: "Healing Process",
    result: "Short form",
    image: "/works/reels/web/healing-process.jpg",
    previewFile: "/works/reels/web/healing-process-preview.mp4",
    videoFile: "/works/reels/web/healing-process.mp4",
  },
  {
    id: "klip-3",
    category: "video",
    client: "Luka Silni",
    avatar: "/creators/luka-silni.png",
    title: "Najava za vlog",
    result: "Short form",
    image: "/works/reels/web/klip-3.jpg",
    previewFile: "/works/reels/web/klip-3-preview.mp4",
    videoFile: "/works/reels/web/klip-3.mp4",
  },
  {
    id: "klip-4",
    category: "video",
    client: "Nikola",
    title: "SinoBridge Reklama",
    result: "Short form",
    image: "/works/reels/web/klip-4.jpg",
    previewFile: "/works/reels/web/klip-4-preview.mp4",
    videoFile: "/works/reels/web/klip-4.mp4",
  },

  /* --------------------------- Video editing --------------------------- */
  /* Video linkovi ispod su slobodni Blender filmovi, samo kao primer.     */
  {
    id: "video-01",
    category: "video",
    client: "Vuk Vlogs",
    title: "Montaža YouTube vloga (12 min)",
    result: "Prosečno gledanje duže za 38%",
    image: "/works/video-01.svg",
    videoUrl: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
  },
  {
    id: "video-02",
    category: "video",
    client: "Urban Kafa",
    title: "Reklamni spot za brend",
    result: "480K pregleda na Instagramu",
    image: "/works/video-02.svg",
    videoUrl: "https://www.youtube.com/watch?v=eRsGyueVLvQ",
  },
  {
    id: "video-03",
    category: "video",
    client: "KuhinjaLab",
    title: "Short form paket (Reels / TikTok)",
    result: "3 videa sa preko 200K pregleda",
    image: "/works/video-03.svg",
    videoUrl: "https://vimeo.com/1084537",
  },

  /* --------------------------- Motion design --------------------------- */
  {
    id: "motion-01",
    category: "motion",
    client: "StreamKralj",
    title: "Animirani intro i overlay paket",
    result: "Prepoznatljiv izgled na svakom streamu",
    image: "/works/motion-01.svg",
    videoUrl: "https://www.youtube.com/watch?v=R6MlUcmOul8",
  },
  {
    id: "motion-02",
    category: "motion",
    client: "Nordia Wear",
    title: "Logo animacija i motion grafika",
    result: "Korišćeno u celoj kampanji brenda",
    image: "/works/motion-02.svg",
    videoUrl: "https://www.youtube.com/watch?v=WhWc3b3KhnY",
  },
  {
    id: "motion-03",
    category: "motion",
    client: "TechUgao",
    title: "3D animacija proizvoda",
    result: "Video izabran za preporučene",
    image: "/works/motion-03.svg",
    videoUrl: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
  },

  /* ----------------------------- Web dizajn ---------------------------- */
  {
    id: "web-01",
    category: "web",
    client: "Urban Kafa",
    title: "Landing stranica za brend",
    result: "Stopa upita veća za 40%",
    image: "/works/web-01.svg",
    liveUrl: "https://example.com",
  },
  {
    id: "web-02",
    category: "web",
    client: "NoxPlay",
    title: "Sajt i shop za kreatora",
    result: "Učitavanje ispod 1 sekunde",
    image: "/works/web-02.svg",
    liveUrl: "https://example.com",
  },
  {
    id: "web-03",
    category: "web",
    client: "Nordia Wear",
    title: "Portfolio sajt",
    result: "Dizajn i razvoj za 3 nedelje",
    image: "/works/web-03.svg",
    liveUrl: "https://example.com",
  },

  /* --------------------------- Logo / Branding ------------------------- */
  {
    id: "brand-01",
    category: "branding",
    client: "PixelBalkan",
    title: "Logo, banner i avatar kanala",
    result: "Kompletan novi identitet kanala",
    image: "/works/brand-01.svg",
  },
  {
    id: "brand-02",
    category: "branding",
    client: "FitZona",
    title: "Rebrand i social media šabloni",
    result: "+12K pratilaca za 2 meseca",
    image: "/works/brand-02.svg",
  },
  {
    id: "brand-03",
    category: "branding",
    client: "StreamKralj",
    title: "Twitch i YouTube branding paket",
    result: "Isti stil na svim platformama",
    image: "/works/brand-03.svg",
  },
];

/** Pre / Posle slider ispod grida */
export const beforeAfter = {
  eyebrow: "Pre / Posle",
  title: "Isti video. *Drugačiji thumbnail.*",
  description:
    "Prevuci klizač i vidi razliku. Isti kadar, ali jasnija priča, jači kontrast i tekst koji se čita i na telefonu.",
  client: "NoxPlay",
  result: "CTR povećan sa 3,8% na 9,1%",
  before: { src: "/works/before.svg", alt: "Thumbnail pre redizajna", label: "Pre" },
  after: { src: "/works/after.svg", alt: "Thumbnail posle redizajna", label: "Posle" },
  sliderLabel: "Pomeri klizač za poređenje pre i posle",
};

/** Tekstovi u modalu / na karticama */
export const worksLabels = {
  tabsLabel: "Kategorije radova",
  open: "Otvori rad",
  playVideo: "Pusti video",
  liveBadge: "Live sajt",
  visitSite: "Poseti sajt",
  wantThis: "Želim ovako nešto",
  close: "Zatvori",
  shortForm: "Kratki format",
  thumbnailTag: "Thumbnail",
  reelTag: "Reel",
  seeAll: "Pogledaj sve thumbnail-e",
  hideAll: "Prikaži manje",
};
