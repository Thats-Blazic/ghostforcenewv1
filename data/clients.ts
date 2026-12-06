/**
 * Klijenti u marquee traci.
 *
 * VAŽNO: imena ispod su IZMIŠLJENI PRIMERI. Zameni ih pravim kanalima i
 * brendovima sa kojima si radio pre nego što objaviš sajt.
 */
export const clientsCopy = {
  title: "Kreatori i brendovi koji nam veruju",
};

export type Client = {
  name: string;
  /** Broj pratilaca / pretplatnika, npr. "320K" */
  followers: string;
  /** Platforma ili tip klijenta */
  type: string;
  /** Okrugla slika u hero karticama, npr. "/clients/goldenito.png" */
  avatar?: string;
  /** Gde se seče krug (lice gore: "center 20%") */
  avatarPosition?: string;
};

export const clients: Client[] = [
  {
    name: "Goldenito",
    followers: "320K",
    type: "YouTube",
    avatar: "/clients/goldenito.png",
    avatarPosition: "center 18%",
  },
  {
    name: "Nauči dizajn",
    followers: "185K",
    type: "YouTube",
    avatar: "/clients/nauci-dizajn.png",
    avatarPosition: "center",
  },
  {
    name: "LaVidaLoca",
    followers: "94K",
    type: "YouTube",
    avatar: "/clients/lavadaloca.png",
    avatarPosition: "center 12%",
  },
  { name: "NoxPlay", followers: "320K", type: "YouTube" },
  { name: "Vuk Vlogs", followers: "185K", type: "YouTube" },
  { name: "PixelBalkan", followers: "94K", type: "YouTube" },
  { name: "TechUgao", followers: "140K", type: "YouTube" },
  { name: "StreamKralj", followers: "410K", type: "Twitch" },
  { name: "Drift Garaža", followers: "210K", type: "YouTube" },
  { name: "FitZona", followers: "76K", type: "Instagram" },
  { name: "KuhinjaLab", followers: "58K", type: "TikTok" },
  { name: "Urban Kafa", followers: "22K", type: "Brend" },
  { name: "Nordia Wear", followers: "35K", type: "Brend" },
];
