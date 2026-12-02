import type { Metadata } from "next";
import { Cormorant_Garamond, Gilda_Display } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/page/JsonLd";
import ScrollReveal from "@/components/ScrollReveal";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { indexable, siteUrl, storeSchema } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["700"],
});

const gilda = Gilda_Display({
  variable: "--font-gilda",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} | Lorain, OH`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: { siteName: site.name, type: "website", locale: "en_US", images: [{ url: "/images/hero.png" }] },
  // Kept out of search engines until launch (set SITE_INDEXABLE=true in Vercel).
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Arm scroll reveals before first paint so nothing flashes; skipped for reduced motion. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('reveal-ready')",
          }}
        />
      </head>
      <body
        className={`${cormorant.variable} ${gilda.variable} antialiased`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-[8px] focus:bg-black focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <div id="main">{children}</div>
        <Footer />
        <ScrollReveal />
        <JsonLd data={storeSchema} />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
