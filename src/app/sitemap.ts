import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

// Add pages here as they are built.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, priority: 1, changeFrequency: "monthly" },
    { url: `${siteUrl}/custom-jewelry`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${siteUrl}/testimonials`, priority: 0.6, changeFrequency: "monthly" },
    { url: `${siteUrl}/contact`, priority: 0.7, changeFrequency: "yearly" },
    { url: `${siteUrl}/our-story`, priority: 0.6, changeFrequency: "yearly" },
    { url: `${siteUrl}/wedding/engagement-rings`, priority: 0.8, changeFrequency: "monthly" },
  ];
}
