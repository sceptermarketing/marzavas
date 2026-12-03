import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductOverview from "./ProductOverview";
import DesignDetails from "./DesignDetails";
import MoreDesigns from "./MoreDesigns";
import Faq from "../home/Faq";
import Testimonials from "../home/Testimonials";
import type { Faq as FaqItem } from "@/lib/faqs";
import { findRing, ringHref, type RingCollection } from "@/lib/ring-collections";

/** Page metadata for one ring of a collection. */
export function ringDetailMetadata(collection: RingCollection, slug: string): Metadata {
  const ring = findRing(collection, slug);
  if (!ring) return {};
  return {
    title: ring.metaTitle ?? `${ring.title[0]}${collection.noun === "engagement ring" ? " Engagement Ring" : " Ring"}`,
    description:
      collection.noun === "watch"
        ? `${ring.details[0]} Ask about this watch at Marzavas & Son Jewelers in Lorain, Ohio.`
        : `${ring.text} Personalize this ${ring.name.toLowerCase()} ${collection.noun}'s stone, setting, and metal with Marzavas & Son Jewelers in Lorain, Ohio.`,
    alternates: { canonical: ringHref(collection, slug) },
    openGraph: { images: [{ url: ring.photo }] },
  };
}

/** Figma "Classic solitaire — Product detail" (2026:18719), shared by every ring collection. */
export default function RingDetail({
  collection,
  slug,
  faqs,
}: {
  collection: RingCollection;
  slug: string;
  faqs: Pick<FaqItem, "q" | "a">[];
}) {
  const ring = findRing(collection, slug);
  if (!ring) notFound();
  return (
    <main>
      <ProductOverview ring={ring} collection={collection} />
      <DesignDetails ring={ring} collection={collection} />
      <MoreDesigns collection={collection} current={ring.slug} />
      <Faq items={faqs} spacing="full" />
      <Testimonials />
    </main>
  );
}
