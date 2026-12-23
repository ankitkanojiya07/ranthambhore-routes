import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Analytics, AnalyticsNoscript } from "@/components/Analytics";
import { FloatingWhatsApp, MobileContactBar } from "@/components/sections";
import { JsonLd } from "@/components/ui";
import { site } from "@/data/site";
import { tracking } from "@/data/tracking";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Ranthambore Routes — Luxury Ranthambore Safaris, Stays & Tours",
    template: "%s | Ranthambore Routes",
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    images: [{ url: "/images/photos/61a6468.w1200.webp", width: 1200, height: 727, alt: "Tiger on a forest trail in Ranthambore" }],
  },
  twitter: { card: "summary_large_image", site: "@RRoutessafari" },
  // Google Search Console ownership (both tokens carried over from the old site)
  verification: { google: tracking.googleSiteVerification },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable}`}>
      <body className="min-h-svh pb-16 lg:pb-0">
        <AnalyticsNoscript />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-brand focus:px-5 focus:py-3 focus:text-ink"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <MobileContactBar />
        <FloatingWhatsApp />
        <Analytics />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "TravelAgency",
            name: site.name,
            url: site.url,
            logo: `${site.url}/images/brand/og-logo.png`,
            image: `${site.url}/images/photos/61a6468.w1200.webp`,
            description: site.description,
            telephone: "+917014015365",
            email: site.email,
            founder: { "@type": "Person", name: site.founder },
            address: {
              "@type": "PostalAddress",
              streetAddress: "Ranthambore Road",
              addressLocality: "Sawai Madhopur",
              addressRegion: "Rajasthan",
              addressCountry: "IN",
            },
            areaServed: "Ranthambore National Park, Rajasthan",
            sameAs: site.socials.map((s) => s.href),
          }}
        />
      </body>
    </html>
  );
}
