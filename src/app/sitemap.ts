import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

// Only the Home page exists for now; add pages here as they are built.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, priority: 1, changeFrequency: "monthly" }];
}
