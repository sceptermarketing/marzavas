import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import CollectionTiles from "@/components/engagement/CollectionTiles";
import RingCatalog from "@/components/engagement/RingCatalog";
import Faq from "@/components/home/Faq";
import Testimonials from "@/components/home/Testimonials";
import { bandsFaqs } from "@/lib/faqs";
import { collections } from "@/lib/ring-collections";

export const metadata: Metadata = {
  title: "Women’s Wedding Bands",
  description:
    "Discover women’s wedding bands and bridal sets at Marzavas & Son Jewelers in Lorain, Ohio, designed to match your engagement ring.",
  alternates: { canonical: "/womens-wedding-bands" },
};

/** Figma "Men’s Wedding Bands" layout (2116:4267) with the live site’s bridal sets. */
export default function WomensWeddingBandsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Women’s Wedding Bands"
        title="A Perfect Match for Your Forever Ring"
        text="Discover women's wedding bands and bridal sets designed to sit beautifully beside your engagement ring. Find a band that celebrates your commitment and feels uniquely yours."
        cta={{ label: "Explore Wedding Bands", href: "#ring-styles" }}
        image="/images/bands/tile-engagement.jpg"
        alt="Bride wearing a diamond ring and band"
        imageClass="object-[60%_center] md:object-[center_58%]"
      />
      <CollectionTiles />
      <RingCatalog collection={collections.womensBands} layout="bands" />
      <Faq items={bandsFaqs} spacing="full" />
      <Testimonials />
    </main>
  );
}
