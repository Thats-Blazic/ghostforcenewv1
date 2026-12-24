import type { Metadata, Viewport } from "next";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { TopBanner } from "@/components/layout/TopBanner";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { seo } from "@/data/seo";
import {
  DISCORD_URL,
  EMAIL,
  INSTAGRAM_URL,
  SITE_URL,
  STUDIO_NAME,
} from "@/lib/config";
import "./fonts.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: seo.title,
    template: seo.titleTemplate,
  },
  description: seo.description,
  keywords: seo.keywords,
  applicationName: STUDIO_NAME,
  authors: [{ name: STUDIO_NAME }],
  creator: STUDIO_NAME,
  publisher: STUDIO_NAME,
  openGraph: {
    type: "website",
    locale: "sr_RS",
    url: "/",
    siteName: STUDIO_NAME,
    title: seo.title,
    description: seo.description,
    images: [
      {
        url: "/og.png",
        width: 1024,
        height: 537,
        alt: seo.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#05070f",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

/** Strukturirani podaci za pretraživače: organizacija i njen osnivač. */
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: STUDIO_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/favicon.png`,
  description: seo.organizationDescription,
  email: EMAIL,
  sameAs: [INSTAGRAM_URL, DISCORD_URL],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: EMAIL,
    availableLanguage: ["sr", "en"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="sr"
      data-scroll-behavior="smooth"
    >
      <head>
        <link rel="preload" href="/fonts/poppins-latin-900-italic.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/poppins-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className="min-h-dvh">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {/* Bez JavaScript-a sadržaj ostaje vidljiv (animacije pri skrolu ga inače otkrivaju) */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>

        <a
          href="#sadrzaj"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-semibold focus:text-ghost-black"
        >
          Preskoči na sadržaj
        </a>

        <MotionProvider>
          <TopBanner />
          <Navbar />
          <main id="sadrzaj">{children}</main>
          <Footer />
          <FloatingContact />
        </MotionProvider>
      </body>
    </html>
  );
}
