import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import ImageStory from "@/components/page/ImageStory";
import JsonLd from "@/components/page/JsonLd";
import FaqDirectory from "@/components/info/FaqDirectory";
import InfoCards from "@/components/info/InfoCards";
import Testimonials from "@/components/home/Testimonials";
import { faqGroups } from "@/lib/info-faqs";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers to common questions about custom jewelry, engagement rings, repairs, watches, and visiting Marzavas & Son Jewelers in Lorain, Ohio.",
  alternates: { canonical: "/faqs" },
};

/** FAQs: built on the Figma Custom Jewelry template (2040:7151). */
export default function FaqsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Customer Care"
        title="Questions, answered."
        text="Everything you’d like to know about designing, buying, and caring for fine jewelry and watches, from the family that has served Lorain since 1957."
        cta={{ label: "Browse Questions", href: "#questions" }}
        image="/images/info/faqs-hero.jpg"
        alt="Hands wearing gold rings against a dark background"
        imageClass="object-[78%_center] md:object-right"
        shade="strong"
      />
      <FaqDirectory groups={faqGroups} />
      <InfoCards
        tone="surface"
        title="More ways we can help"
        text="Guides for the questions that need more than a sentence."
        columns={4}
        cards={[
          { icon: "/images/icons/diamond.svg", title: "Ring Sizing", text: "Find your size at home with our chart and size finder.", href: "/ring-sizing" },
          { icon: "/images/icons/repair-dark.svg", title: "Jewelry Care", text: "Keep gold, diamonds, pearls, and silver looking their best.", href: "/jewelry-care" },
          { icon: "/images/icons/gift.svg", title: "Shipping & Returns", text: "In-store pickup, shipping, and what to know about returns.", href: "/shipping-returns" },
          { icon: "/images/icons/calendar.svg", title: "Appointments", text: "Book time in store or a virtual appointment with our team.", href: "/appointment" },
        ]}
      />
      <ImageStory
        image="/images/info/faqs-ring.jpg"
        alt="Hand wearing stacked gold and silver bands"
        title="Still have a question?"
        paragraphs={[
          "Some answers are easier in person. Call, stop by the store on Broadway, or send us a note and a member of the Marzavas family will get back to you.",
        ]}
        primary={{ label: "Contact Us", href: "/contact" }}
        secondary={{ label: "Book an Appointment", href: "/appointment" }}
      />
      <Testimonials />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqGroups.flatMap((g) =>
            g.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          ),
        }}
      />
    </main>
  );
}
