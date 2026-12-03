import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import RingCatalog from "@/components/engagement/RingCatalog";
import Faq from "@/components/home/Faq";
import Testimonials from "@/components/home/Testimonials";
import { necklacesFaqs } from "@/lib/faqs";
import { collections } from "@/lib/ring-collections";

export const metadata: Metadata = {
  title: "Necklaces",
  description:
    "Browse custom necklace and pendant designs from Marzavas & Son Jewelers in Lorain, Ohio, then personalize the stones, setting, and metal with our designers.",
  alternates: { canonical: "/necklaces" },
};

/** Necklaces: the Figma "Engagement Rings" layout (2062:26157) with the live site's necklace designs. */
export default function NecklacesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Designed and Crafted in Lorain."
        eyebrowCase="normal"
        title={
          <>
            Necklaces made
            <br />
            to be treasured.
          </>
        }
        text="Explore custom necklace and pendant designs from our workshop. Choose a starting point, then make it yours with our guidance."
        cta={{ label: "Explore Necklace Styles", href: "#ring-styles" }}
        image="/images/necklaces-catalog/304ca.jpg"
        alt="Pink and diamond halo pendant"
        imageClass="object-[70%_center] md:object-[72%_center]"
      />
      <RingCatalog collection={collections.necklaces} />
      <Faq items={necklacesFaqs} spacing="full" />
      <Testimonials />
    </main>
  );
}
