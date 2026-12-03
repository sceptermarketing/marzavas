import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import RingCatalog from "@/components/engagement/RingCatalog";
import Faq from "@/components/home/Faq";
import Testimonials from "@/components/home/Testimonials";
import { braceletsFaqs } from "@/lib/faqs";
import { collections } from "@/lib/ring-collections";

export const metadata: Metadata = {
  title: "Bracelets",
  description:
    "Browse custom bracelet designs from Marzavas & Son Jewelers in Lorain, Ohio, then personalize the stones, setting, and metal with our designers.",
  alternates: { canonical: "/bracelets" },
};

/** Bracelets: the Figma "Engagement Rings" layout (2062:26157) with the live site's bracelet designs. */
export default function BraceletsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Designed and Crafted in Lorain."
        eyebrowCase="normal"
        title={
          <>
            Bracelets made
            <br />
            for every day.
          </>
        }
        text="Explore custom bracelet designs from our workshop. Choose a starting point, then make it yours with our guidance."
        cta={{ label: "Explore Bracelet Styles", href: "#ring-styles" }}
        image="/images/bracelets-catalog/9500-b.jpg"
        alt="Two-tone link bracelet with diamonds"
        imageClass="object-[75%_center] md:object-[85%_center]"
      />
      <RingCatalog collection={collections.bracelets} />
      <Faq items={braceletsFaqs} spacing="full" />
      <Testimonials />
    </main>
  );
}
