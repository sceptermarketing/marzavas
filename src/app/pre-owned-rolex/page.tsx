import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import RingCatalog from "@/components/engagement/RingCatalog";
import Faq from "@/components/home/Faq";
import Testimonials from "@/components/home/Testimonials";
import { watchFaqs } from "@/lib/faqs";
import { collections } from "@/lib/ring-collections";

export const metadata: Metadata = {
  title: "Pre-Owned Rolex",
  description:
    "Shop pre-owned Rolex watches at Marzavas & Son Jewelers in Lorain, Ohio. Submariner, Datejust, Day-Date and more, inspected by our watch technician.",
  alternates: { canonical: "/pre-owned-rolex" },
};

/** Engagement Rings layout (Figma 2062:26157) with the live site's Pre-Owned Rolex copy and sample listings. */
export default function PreOwnedRolexPage() {
  return (
    <main>
      <PageHero
        eyebrow="Pre-Owned Rolex"
        title={
          <>
            A Rolex with a story,
            <br />
            ready for yours.
          </>
        }
        text="We inventory a variety of pre-owned Rolex watches, each inspected by our watch technician. Visit us in Lorain or ask about a specific model."
        cta={{ label: "Explore Rolex Watches", href: "#ring-styles" }}
        image="/images/watches/hero-rolex.jpg"
        alt="Rolex Sea-Dweller with a black ceramic bezel"
        imageClass="object-[70%_center] md:object-center"
        shade="strong"
      />
      <RingCatalog collection={collections.preOwnedRolex} />
      <Faq items={watchFaqs} spacing="full" />
      <Testimonials />
    </main>
  );
}
