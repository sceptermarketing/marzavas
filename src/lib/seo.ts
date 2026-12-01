import type { Metadata } from "next";
import { site } from "./site";

/** Public URL of the site. Set NEXT_PUBLIC_SITE_URL in Vercel once the real domain is live. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://marzavas.vercel.app").replace(/\/$/, "");

/** Search engines stay out until SITE_INDEXABLE=true is set in Vercel (launch day). */
export const indexable = process.env.SITE_INDEXABLE === "true";

export function pageMeta({
  title,
  description,
  path,
  image = "/images/hero.png",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: path,
      siteName: site.name,
      images: [{ url: image }],
      locale: "en_US",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: [image] },
  };
}

/** schema.org JewelryStore for the whole site. */
export const storeSchema = {
  "@context": "https://schema.org",
  "@type": "JewelryStore",
  name: site.name,
  description: site.description,
  url: siteUrl,
  image: `${siteUrl}/images/storefront.jpg`,
  logo: `${siteUrl}/images/logo.png`,
  telephone: site.phone,
  foundingDate: String(site.founded),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  hasMap: site.mapsUrl,
  openingHoursSpecification: site.hours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.schema,
    opens: h.opens,
    closes: h.closes,
  })),
};
