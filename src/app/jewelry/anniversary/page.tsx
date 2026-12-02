import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import RingCollection from "@/components/engagement/RingCollection";
import Faq from "@/components/home/Faq";
import Testimonials from "@/components/home/Testimonials";
import { anniversaryFaqs } from "@/lib/faqs";
import { collections } from "@/lib/ring-collections";

export const metadata: Metadata = {
  title: "Anniversary Rings",
  description:
    "Celebrate the years together with an anniversary ring from Marzavas & Son Jewelers in Lorain, Ohio. Choose a starting style and personalize the stones, setting, and metal.",
  alternates: { canonical: "/jewelry/anniversary" },
};

/** Anniversary rings: the Figma "Engagement Rings" layout (2026:18323) with anniversary content. */
export default function AnniversaryPage() {
  return (
    <main>
      <PageHero
        eyebrow="Celebrate Every Year Together."
        eyebrowCase="normal"
        title={
          <>
            A ring for every
            <br />
            year of your story.
          </>
        }
        text="Explore a starting point for your anniversary ring. Choose the stones, setting, and details with our guidance."
        cta={{ label: "Explore Anniversary Styles", href: "#ring-styles" }}
        image="/images/col-anniversary.jpg"
        alt="Hand holding three diamond rings beside a gift box"
        imageClass="object-[65%_center] md:object-[center_45%]"
      />
      <RingCollection collection={collections.anniversary} />
      <Faq items={anniversaryFaqs} spacing="full" />
      <Testimonials />
    </main>
  );
}
