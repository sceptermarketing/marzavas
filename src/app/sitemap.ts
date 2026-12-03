import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { collections, ringHref } from "@/lib/ring-collections";

// Add pages here as they are built.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, priority: 1, changeFrequency: "monthly" },
    { url: `${siteUrl}/custom-jewelry`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${siteUrl}/testimonials`, priority: 0.6, changeFrequency: "monthly" },
    { url: `${siteUrl}/contact`, priority: 0.7, changeFrequency: "yearly" },
    { url: `${siteUrl}/our-story`, priority: 0.6, changeFrequency: "yearly" },
    { url: `${siteUrl}/engagement-rings`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${siteUrl}/jewelry/anniversary`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${siteUrl}/rings`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${siteUrl}/necklaces`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${siteUrl}/bracelets`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${siteUrl}/earrings`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${siteUrl}/mens-wedding-bands`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${siteUrl}/womens-wedding-bands`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${siteUrl}/pre-owned-rolex`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${siteUrl}/general-brand-list`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${siteUrl}/clock-watch-repair`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${siteUrl}/jewelry-repair`, priority: 0.7, changeFrequency: "monthly" },
    ...["faqs", "ring-sizing", "jewelry-care", "shipping-returns", "financing", "appointment"].map((p) => ({
      url: `${siteUrl}/${p}`,
      priority: 0.5,
      changeFrequency: "yearly" as const,
    })),
    ...Object.values(collections).flatMap((c) =>
      c.rings.map((r) => ({ url: `${siteUrl}${ringHref(c, r.slug)}`, priority: 0.6, changeFrequency: "monthly" as const })),
    ),
  ];
}
