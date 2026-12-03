import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import CollectionTiles from "@/components/engagement/CollectionTiles";
import RingCatalog from "@/components/engagement/RingCatalog";
import Faq from "@/components/home/Faq";
import Testimonials from "@/components/home/Testimonials";
import { bandsFaqs } from "@/lib/faqs";
import { collections } from "@/lib/ring-collections";

export const metadata: Metadata = {
  title: "Men’s Wedding Bands",
  description:
    "Discover men’s wedding bands at Marzavas & Son Jewelers in Lorain, Ohio: comfort fit, hammered, brushed, and diamond bands made to be worn every day.",
  alternates: { canonical: "/mens-wedding-bands" },
};

/** Figma "Men’s Wedding Bands" (2116:4267). */
export default function MensWeddingBandsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Men’s Wedding Bands"
        title="A Wedding Band That Lasts a Lifetime"
        text="Discover men's wedding bands that bring together timeless style, quality craftsmanship, and personal expression. Find a ring that represents your commitment and feels uniquely yours."
        cta={{ label: "Explore Wedding Bands", href: "#ring-styles" }}
        image="/images/bands/hero-mens.jpg"
        alt="Groom wearing a wedding band"
        imageClass="object-[65%_center] md:object-center"
      />
      <CollectionTiles />
      <RingCatalog collection={collections.mensBands} layout="bands" />
      <Faq items={bandsFaqs} spacing="full" />
      <Testimonials />
    </main>
  );
}
