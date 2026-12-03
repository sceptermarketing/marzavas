import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import RingCatalog from "@/components/engagement/RingCatalog";
import Faq from "@/components/home/Faq";
import Testimonials from "@/components/home/Testimonials";
import { jewelryRepairFaqs } from "@/lib/faqs";
import { collections } from "@/lib/ring-collections";

export const metadata: Metadata = {
  title: "Jewelry Repair",
  description:
    "Jewelry repair at Marzavas & Son Jewelers in Lorain, Ohio: ring sizing, prong and stone repair, chain soldering, pearl restringing, cleaning, and more.",
  alternates: { canonical: "/jewelry-repair" },
};

/** Engagement Rings layout (Figma 2062:26157) with the live site's Jewelry Repair photo and repair services. */
export default function JewelryRepairPage() {
  return (
    <main>
      <PageHero
        eyebrow="Jewelry Repair"
        title={
          <>
            Loved pieces,
            <br />
            made like new.
          </>
        }
        text="We repair and restore all kinds of jewelry in our Lorain workshop, from ring sizing to pearl restringing. Bring yours in for a free estimate."
        cta={{ label: "Explore Repair Services", href: "#ring-styles" }}
        image="/images/jewelry-repair/hero.jpg"
        alt="Jeweler holding an engraved gold ring with tweezers"
        imageClass="object-[70%_center] md:object-center"
        shade="strong"
      />
      <RingCatalog collection={collections.jewelryRepair} />
      <Faq items={jewelryRepairFaqs} spacing="full" />
      <Testimonials />
    </main>
  );
}
