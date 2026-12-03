import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import RingCatalog from "@/components/engagement/RingCatalog";
import Faq from "@/components/home/Faq";
import Testimonials from "@/components/home/Testimonials";
import { ringsFaqs } from "@/lib/faqs";
import { collections } from "@/lib/ring-collections";

export const metadata: Metadata = {
  title: "Rings",
  description:
    "Browse custom ring designs from Marzavas & Son Jewelers in Lorain, Ohio, then personalize the stone, setting, and metal with our designers.",
  alternates: { canonical: "/rings" },
};

/** Rings: the Figma "Engagement Rings" layout (2062:26157) with the live site's custom ring designs. */
export default function RingsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Designed and Crafted in Lorain."
        eyebrowCase="normal"
        title={
          <>
            Rings as individual
            <br />
            as you are.
          </>
        }
        text="Explore custom ring designs from our workshop. Choose a starting point, then make it yours with our guidance."
        cta={{ label: "Explore Ring Styles", href: "#ring-styles" }}
        image="/images/rings-catalog/302a.jpg"
        alt="Blue cushion gemstone ring with marquise diamonds"
        imageClass="object-[70%_center] md:object-[65%_center]"
      />
      <RingCatalog collection={collections.rings} />
      <Faq items={ringsFaqs} spacing="full" />
      <Testimonials />
    </main>
  );
}
