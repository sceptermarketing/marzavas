import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import RingCatalog from "@/components/engagement/RingCatalog";
import Faq from "@/components/home/Faq";
import Testimonials from "@/components/home/Testimonials";
import { repairFaqs } from "@/lib/faqs";
import { collections } from "@/lib/ring-collections";

export const metadata: Metadata = {
  title: "Clock & Watch Repair",
  description:
    "Clock and watch repair at Marzavas & Son Jewelers in Lorain, Ohio: batteries, bracelet sizing, overhauls, pocket watches, and grandfather, wall, and mantel clocks.",
  alternates: { canonical: "/clock-watch-repair" },
};

/** Engagement Rings layout (Figma 2062:26157) with the live site's Clock & Watch Repair copy and repair services. */
export default function ClockWatchRepairPage() {
  return (
    <main>
      <PageHero
        eyebrow="Clock & Watch Repair"
        title={
          <>
            Keep every moment
            <br />
            on time.
          </>
        }
        text="We repair a variety of clocks and watches, from a quick battery change to a full restoration. Bring yours in for a free estimate."
        cta={{ label: "Explore Repair Services", href: "#ring-styles" }}
        image="/images/repair/hero.jpg"
        alt="Three antique pendulum wall clocks"
        imageClass="object-[80%_center] md:object-[center_40%]"
        shade="strong"
      />
      <RingCatalog collection={collections.repair} />
      <Faq items={repairFaqs} spacing="full" />
      <Testimonials />
    </main>
  );
}
