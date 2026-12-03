import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import RingCatalog from "@/components/engagement/RingCatalog";
import Faq from "@/components/home/Faq";
import Testimonials from "@/components/home/Testimonials";
import { engagementFaqs } from "@/lib/faqs";
import { collections } from "@/lib/ring-collections";

export const metadata: Metadata = {
  title: "Engagement Rings",
  description:
    "Find your starting style for an engagement ring at Marzavas & Son Jewelers in Lorain, Ohio. Customize the setting, stone, and metal with our designers.",
  alternates: { canonical: "/engagement-rings" },
};

/** Figma "Engagement Rings" (2062:26157) with the live site's engagement ring designs. */
export default function EngagementRingsPage() {
  return (
    <main>
      <PageHero
        eyebrow="A Ring as Unique as Your Love Story."
        eyebrowCase="normal"
        title={
          <>
            A ring as individual
            <br />
            as your love.
          </>
        }
        text="Explore a starting point for your forever ring. Choose the setting, stone, and details with our guidance."
        cta={{ label: "Explore Ring Styles", href: "#ring-styles" }}
        image="/images/engagement/hero.jpg"
        alt="Hand wearing an oval diamond engagement ring"
        imageClass="object-[60%_46%] md:object-[center_46%]"
      />
      <RingCatalog collection={collections.engagement} />
      <Faq items={engagementFaqs} spacing="full" />
      <Testimonials />
    </main>
  );
}
