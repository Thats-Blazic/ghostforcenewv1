import { EMAIL, NEW_YEAR_SALE, PRICES, formatMoney, salePrice } from "@/lib/config";
import { faqs } from "@/data/faq";
import { isSaleActive } from "@/lib/sale";

export type BotReply = {
  text: string;
  /** Kad bot nema tačan odgovor, čet nudi link ka kontaktu. */
  contact?: boolean;
};

const money = (amount: number) => formatMoney(amount);
const saleLine = () => isSaleActive() ? `${NEW_YEAR_SALE.title} je −${NEW_YEAR_SALE.percent}% na sve pakete, do ${NEW_YEAR_SALE.untilLabel}. ` : "";
const priced = (amount: number) => isSaleActive() ? `${money(salePrice(amount))} umesto ${money(amount)}` : money(amount);

function fold(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "dj");
}

function faq(question: string) {
  const item = faqs.find((entry) => entry.question === question);
  if (!item) throw new Error(`Nedostaje odgovor: ${question}`);
  return item.answer;
}

type Topic = {
  id: string;
  keys: string[];
  answer: string | (() => string);
};

const topics: Topic[] = [
  {
    id: "hello",
    keys: ["zdravo", "cao", "hello", "hej", "pozdrav", "ko si", "sta umes", "sta znas"],
    answer:
      "Zdravo, ja sam Ghost Bot. Pitaj me za cenu, rok, korekcije, formate, Creator paket, Pro ili Ghost Pack.",
  },
  {
    id: "pack",
    keys: ["ghost pack", "ghost force pack", "gfx", "cutout", "tekstur", "besplatn", "payhip", "rar"],
    answer: faq("Šta je Ghost Force Pack?"),
  },
  {
    id: "creator",
    keys: ["creator", "preporuk", "10 thumbnail", "deset thumbnail"],
    answer: () => `${faq("Šta je u Creator paketu?")} ${saleLine()}Cena je ${priced(PRICES.popular)}.`,
  },
  {
    id: "pro",
    keys: ["pro paket", "pro saradn", "mesecno", "mesečno", "20 thumbnail", "neogranic"],
    answer: () => `${faq("Šta uključuje Pro?")} ${saleLine()}Cena je ${priced(PRICES.pro)} mesečno.`,
  },
  {
    id: "starter",
    keys: ["starter", "jedan thumbnail", "pojedinac"],
    answer: () => `${saleLine()}Starter je ${priced(PRICES.starter)} po thumbnail-u. Uključuje 1 thumbnail po meri, 2 runde korekcija, isporuku za 48h i PNG i JPG spremne za YouTube.`,
  },
  {
    id: "price",
    keys: ["cena", "cene", "kosta", "košta", "koliko kosta", "koliko košta", "eur", "evra", "dinara", "paket"],
    answer: () => `${saleLine()}Starter je ${priced(PRICES.starter)} po thumbnail-u. Creator paket, naša preporuka, je ${priced(PRICES.popular)} za 10 thumbnail-a u željenom stilu. Pro je ${priced(PRICES.pro)} mesečno, do 40 thumbnail-a. Video, motion i sajt idu po dogovoru.`,
  },
  {
    id: "deadline",
    keys: ["koliki je rok", "rok isporuke", "rok", "isporuk", "kada stize", "kada stiže", "brzo", "hitno", "za koliko", "gotov"],
    answer: faq("Koliki je rok isporuke?"),
  },
  {
    id: "revisions",
    keys: ["korekcij", "izmen", "dorad", "rund", "isprav"],
    answer: faq("Koliko korekcija je uključeno?"),
  },
  {
    id: "payment",
    keys: ["plac", "plać", "avans", "uplat", "kartica", "paypal", "faktura", "kako se placa", "kako se plaća"],
    answer: faq("Kako se plaća?"),
  },
  {
    id: "start",
    keys: ["posalj", "pošalj", "materijal", "referenc", "sta treba", "šta treba", "da krenemo", "da krenem"],
    answer: faq("Šta treba da pošaljem da bismo krenuli?"),
  },
  {
    id: "refund",
    keys: ["povrat", "refund", "vracanje", "vraćanje", "nezadovolj", "odustan"],
    answer: faq("Da li postoji povrat novca?"),
  },
  {
    id: "formats",
    keys: ["format", "psd", "jpg", "png", "aep", "svg", "izvorn", "fajl"],
    answer: faq("U kom formatu dobijam fajlove?"),
  },
  {
    id: "process",
    keys: ["saradnja", "korak", "proces", "kako funkcion", "kako radi", "kako izgleda"],
    answer: faq("Kako izgleda saradnja?"),
  },
  {
    id: "account",
    keys: ["nalog", "registr", "prijav", "checkout", "korpa"],
    answer: faq("Da li moram da otvorim nalog?"),
  },
  {
    id: "services",
    keys: ["uslug", "sta radite", "šta radite", "montaz", "montaž", "motion", "logo", "editing", "web sajt", "3d"],
    answer:
      "Radimo YouTube thumbnail-e, video editing, motion, 3D, web, logo, grafike za mreže i overlay. Thumbnail paketi imaju javnu cenu. Video, motion i sajt idu po dogovoru.",
  },
  {
    id: "contact",
    keys: ["kontakt", "whatsapp", "instagram", "discord", "mejl", "mail", "javiti", "pisati", "broj"],
    answer:
      `Piši na WhatsApp, Instagram, Discord ili na ${EMAIL}. Forma je na dnu sajta, u sekciji za kontakt.`,
  },
];

const fallback: BotReply = {
  text: "To nemam među odgovorima o studiju. Pitaj za cenu, rok, korekcije, formate ili Ghost Pack, ili piši direktno pa dobijaš tačan odgovor.",
  contact: true,
};

/** Odgovor iz znanja sajta. Nema spoljnog modela, da radi i bez API ključa. */
export function answerQuestion(question: string): BotReply {
  const query = fold(question.trim());
  if (query.length < 2) return fallback;

  let best: Topic | null = null;
  let bestScore = 0;

  for (const topic of topics) {
    const score = topic.keys.reduce((total, key) => {
      const folded = fold(key);
      return query.includes(folded) ? total + folded.length : total;
    }, 0);
    if (score > bestScore) {
      best = topic;
      bestScore = score;
    }
  }

  if (!best || bestScore < 3) return fallback;

  const asksDeadline = /rok|isporuk|hitno|za koliko/.test(query);
  const asksMoney = /cena|kosta|eur|evra|paket/.test(query);
  if (asksDeadline && !asksMoney && best.id !== "deadline" && best.id !== "revisions") {
    return { text: faq("Koliki je rok isporuke?") };
  }

  return { text: typeof best.answer === "string" ? best.answer : best.answer() };
}

export const botPrompts = [
  "Koliko košta?",
  "Koliki je rok?",
  "Koliko korekcija?",
  "Kako se plaća?",
  "Šta da pošaljem?",
  "U kom formatu stiže?",
  "Kako izgleda saradnja?",
  "Šta je Ghost Pack?",
];

export const botGreeting =
  "Zdravo. Pitaj za cenu, rok, fajlove, pakete ili Ghost Pack. Odgovaram odmah, iz onoga što studio stvarno radi.";
