import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import RingCatalog from "@/components/engagement/RingCatalog";
import Faq from "@/components/home/Faq";
import Testimonials from "@/components/home/Testimonials";
import { watchFaqs } from "@/lib/faqs";
import { collections } from "@/lib/ring-collections";

export const metadata: Metadata = {
  title: "Watch Brands",
  description:
    "Explore fine watches from Omega, IWC, Vacheron Constantin and more at Marzavas & Son Jewelers in Lorain, Ohio, with bracelet sizing and watch repair on site.",
  alternates: { canonical: "/general-brand-list" },
};

/** Engagement Rings layout (Figma 2062:26157) with the live site's General Brand List copy and sample listings. */
export default function GeneralBrandListPage() {
  return (
    <main>
      <PageHero
        eyebrow="General Brand List"
        title={
          <>
            Fine watches,
            <br />
            chosen with care.
          </>
        }
        text="We inventory a variety of watches. We’re working to get more of our products online, so check back soon or contact us about a specific brand."
        cta={{ label: "Explore Watches", href: "#ring-styles" }}
        image="/images/watches/hero-brands.jpg"
        alt="Woman wearing a white leather strap watch and a gold cuff"
        imageClass="object-[45%_center] md:object-[center_55%]"
        shade="strong"
      />
      <RingCatalog collection={collections.brandWatches} />
      <Faq items={watchFaqs} spacing="full" />
      <Testimonials />
    </main>
  );
}
