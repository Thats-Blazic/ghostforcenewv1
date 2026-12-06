import type { Metadata } from "next";
import { seo } from "@/data/seo";
import { STUDIO_NAME } from "@/lib/config";

const shareImage = {
  url: "/og.png",
  width: 1024,
  height: 537,
  alt: seo.ogImageAlt,
};

/** Metadata za podstranice (naslov, opis, canonical, Open Graph i Twitter kartica). */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  /** Putanja stranice, npr. "/uslovi" */
  path: string;
}): Metadata {
  const fullTitle = `${title} · ${STUDIO_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "sr_RS",
      url: path,
      siteName: STUDIO_NAME,
      title: fullTitle,
      description,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [shareImage.url],
    },
  };
}
