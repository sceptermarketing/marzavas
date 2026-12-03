import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import RingCatalog from "@/components/engagement/RingCatalog";
import Faq from "@/components/home/Faq";
import Testimonials from "@/components/home/Testimonials";
import { earringsFaqs } from "@/lib/faqs";
import { collections } from "@/lib/ring-collections";

export const metadata: Metadata = {
  title: "Earrings",
  description:
    "Browse custom earring designs from Marzavas & Son Jewelers in Lorain, Ohio, then personalize the stones, setting, and metal with our designers.",
  alternates: { canonical: "/earrings" },
};

/** Earrings: the Figma "Engagement Rings" layout (2062:26157) with the live site's earring designs. */
export default function EarringsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Designed and Crafted in Lorain."
        eyebrowCase="normal"
        title={
          <>
            Earrings that
            <br />
            catch the light.
          </>
        }
        text="Explore custom earring designs from our workshop. Choose a starting point, then make it yours with our guidance."
        cta={{ label: "Explore Earring Styles", href: "#ring-styles" }}
        image="/images/earrings-catalog/0156a.jpg"
        alt="Diamond halo stud earrings"
        imageClass="object-[70%_center] md:object-[80%_center]"
        shade="strong"
      />
      <RingCatalog collection={collections.earrings} />
      <Faq items={earringsFaqs} spacing="full" />
      <Testimonials />
    </main>
  );
}
