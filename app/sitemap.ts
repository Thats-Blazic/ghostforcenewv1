import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";

/** Kada dodaš novu stranicu, upiši je i ovde. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/uslovi`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/privatnost`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
