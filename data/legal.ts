import { EMAIL, OWNER_NAME, STUDIO_NAME } from "@/lib/config";

/**
 * PRAVNE STRANICE (/uslovi i /privatnost)
 * Tekstovi su opšti šablon, a ne pravni savet. Prilagodi ih svom poslovanju
 * (po potrebi uz pomoć pravnika) pre objave sajta.
 */

export type LegalDocument = {
  title: string;
  description: string;
  updated: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
};

const UPDATED = "Poslednja izmena: decembar 2026.";

export const terms: LegalDocument = {
  title: "Uslovi korišćenja",
  description: `Uslovi korišćenja sajta i usluga studija ${STUDIO_NAME}.`,
  updated: UPDATED,
  intro: `Ovi uslovi uređuju korišćenje sajta i usluga koje pruža ${STUDIO_NAME} (u daljem tekstu: „studio“), koji vodi ${OWNER_NAME}. Korišćenjem sajta ili naručivanjem usluge prihvataš ove uslove.`,
  sections: [
    {
      heading: "1. Usluge",
      paragraphs: [
        "Studio pruža usluge dizajna thumbnail-a, video editinga, motion designa, web dizajna i izrade sajtova, kao i brendiranja kanala i izrade grafika za društvene mreže.",
        "Obim posla, cena i rok dogovaraju se za svaki projekat posebno, u direktnoj komunikaciji pre početka rada.",
      ],
    },
    {
      heading: "2. Narudžbine i plaćanje",
      paragraphs: [
        "Sajt ne sadrži korisničke naloge niti online plaćanje. Narudžbina se smatra potvrđenom kada se obe strane u pisanoj formi (poruka ili email) saglase oko obima, cene i roka.",
        "Manji projekti se plaćaju unapred. Za veće projekte se po pravilu plaća avans pre početka rada, a ostatak po odobrenju finalne verzije.",
      ],
    },
    {
      heading: "3. Rokovi i korekcije",
      paragraphs: [
        "Rokovi navedeni na sajtu su okvirni. Obavezujući je rok dogovoren za konkretan projekat i računa se od trenutka kada studio dobije sav potreban materijal.",
        "Broj rundi korekcija zavisi od izabranog paketa ili dogovora. Izmene koje prevazilaze dogovoreni koncept mogu se dodatno naplatiti, uz prethodnu najavu.",
      ],
    },
    {
      heading: "4. Autorska prava i korišćenje radova",
      paragraphs: [
        "Nakon uplate celog iznosa, klijent dobija pravo da isporučene radove koristi za svoj kanal, brend i promociju.",
        "Klijent garantuje da ima pravo na korišćenje materijala koji dostavlja studiju (fotografije, snimci, logotipi, muzika).",
        "Studio zadržava pravo da radove prikaže u svom portfoliju i na društvenim mrežama, osim ako se sa klijentom dogovori drugačije.",
      ],
    },
    {
      heading: "5. Povrat novca",
      paragraphs: [
        "Ako rad nije započet, klijent ima pravo na povrat celog uplaćenog iznosa. Ako je rad započet, povrat se dogovara srazmerno urađenom poslu.",
      ],
    },
    {
      heading: "6. Odgovornost",
      paragraphs: [
        "Studio ne može da garantuje konkretan broj pregleda, klikova ili zaradu, jer oni zavise od više faktora na koje studio ne utiče (sadržaj, algoritmi platformi, publika).",
        "Brojke i rezultati prikazani na sajtu predstavljaju pojedinačne primere i nisu garancija istog ishoda.",
      ],
    },
    {
      heading: "7. Izmene uslova",
      paragraphs: [
        "Studio može povremeno da izmeni ove uslove. Važeća verzija je uvek objavljena na ovoj stranici.",
      ],
    },
    {
      heading: "8. Kontakt",
      paragraphs: [`Za sva pitanja u vezi sa ovim uslovima piši na ${EMAIL}.`],
    },
  ],
};

export const privacy: LegalDocument = {
  title: "Politika privatnosti",
  description: `Kako ${STUDIO_NAME} prikuplja i koristi podatke posetilaca sajta.`,
  updated: UPDATED,
  intro: `Tvoja privatnost nam je važna. Ova stranica objašnjava koje podatke ${STUDIO_NAME} prikuplja preko sajta i kako ih koristi.`,
  sections: [
    {
      heading: "1. Koje podatke prikupljamo",
      paragraphs: [
        "Prikupljamo samo podatke koje nam sam pošalješ preko kontakt forme: ime, kontakt (email, Instagram ili Discord), link ka kanalu, tip usluge i tekst poruke.",
        "Sajt nema korisničke naloge, registraciju ni prijavu.",
      ],
    },
    {
      heading: "2. Kako koristimo podatke",
      paragraphs: [
        "Podatke iz forme koristimo isključivo da bismo odgovorili na tvoj upit i dogovorili saradnju. Ne koristimo ih za slanje reklamnih poruka bez tvoje saglasnosti i ne prodajemo ih trećim licima.",
      ],
    },
    {
      heading: "3. Ko ima pristup podacima",
      paragraphs: [
        "Poruka iz forme se prosleđuje na naš email preko servisa za slanje emailova (Resend), koji podatke obrađuje samo radi isporuke poruke.",
        "Ako nas kontaktiraš preko WhatsApp-a, Discord-a ili Instagram-a, važe i pravila privatnosti tih platformi.",
      ],
    },
    {
      heading: "4. Kolačići i analitika",
      paragraphs: [
        "Sajt ne koristi kolačiće za praćenje ni alate za analitiku. Fontovi se učitavaju sa našeg servera, a ne sa servera trećih strana.",
      ],
    },
    {
      heading: "5. Ugrađeni video sadržaj",
      paragraphs: [
        "Video radovi u portfoliju se učitavaju sa platformi YouTube ili Vimeo tek kada klikneš na njih. Od tog trenutka te platforme mogu da prikupljaju podatke u skladu sa svojim pravilima privatnosti.",
      ],
    },
    {
      heading: "6. Koliko dugo čuvamo podatke",
      paragraphs: [
        "Poruke čuvamo dok traje komunikacija i saradnja, a nakon toga onoliko koliko je potrebno zbog evidencije o izvršenim uslugama.",
      ],
    },
    {
      heading: "7. Tvoja prava",
      paragraphs: [
        `U svakom trenutku možeš da zatražiš uvid u svoje podatke, njihovu ispravku ili brisanje. Dovoljno je da pišeš na ${EMAIL}.`,
      ],
    },
  ],
};

export const legalLabels = {
  backHome: "Nazad na početnu",
};
