import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import ImageStory from "@/components/page/ImageStory";
import InfoCards from "@/components/info/InfoCards";
import Faq from "@/components/home/Faq";
import Testimonials from "@/components/home/Testimonials";
import { financingFaqs } from "@/lib/info-faqs";

export const metadata: Metadata = {
  title: "Financing",
  description:
    "Ask about payment options for engagement rings, custom jewelry, and watches at Marzavas & Son Jewelers in Lorain, Ohio.",
  alternates: { canonical: "/financing" },
};

// TODO(client): name the financing provider, terms, and accepted payment methods once confirmed.
/** Financing: built on the Figma Custom Jewelry template (2040:7151). */
export default function FinancingPage() {
  return (
    <main>
      <PageHero
        eyebrow="Financing"
        title={<>The right piece,<br />on your terms.</>}
        text="An engagement ring or a family heirloom is worth getting right. Ask us about payment options that fit your budget."
        cta={{ label: "How It Works", href: "#how-it-works" }}
        image="/images/info/financing-hero.jpg"
        alt="Fingers holding a diamond ring against a warm background"
        imageClass="object-[80%_center] md:object-right"
        shade="strong"
      />
      <InfoCards
        id="how-it-works"
        title="Three simple steps."
        text="No pressure and no surprises. We explain everything before you decide."
        cta={{ label: "Book a Consultation", href: "/appointment" }}
        cards={[
          { num: "01", title: "Find your piece", text: "Browse in store or online, or design something custom with our team." },
          { num: "02", title: "Talk through options", text: "We’ll go over the payment options available for your purchase, in person or by phone." },
          { num: "03", title: "Take it home", text: "Once everything is settled, we’ll clean, check, and present your piece." },
        ]}
      />
      <InfoCards
        tone="surface"
        columns={4}
        title="Worth investing in."
        text="Every purchase comes with the care of a family jeweler that has served Lorain since 1957."
        cards={[
          { icon: "/images/icons/diamond.svg", title: "Honest guidance", text: "We’ll show you beautiful options at every budget, never just the most expensive." },
          { icon: "/images/icons/shield.svg", title: "Care after purchase", text: "Cleaning, inspections, and repairs by the same team that sold you the piece." },
          { icon: "/images/icons/watch-dark.svg", title: "Watches too", text: "Ask about payment options for pre-owned Rolex and other fine watches." },
          { icon: "/images/icons/calendar.svg", title: "Time to decide", text: "Ask us about holding a piece while you think it over." },
        ]}
      />
      <ImageStory
        image="/images/info/financing-hands.jpg"
        alt="Two hands joined, one wearing a wedding band"
        title="Let’s talk it through."
        paragraphs={[
          "Every budget and every story is different. Call or visit and we’ll explain the payment options available, answer your questions, and help you plan the purchase that’s right for you.",
          "There’s never any obligation; a conversation is the best place to start.",
        ]}
        primary={{ label: "Contact Us", href: "/contact" }}
        secondary={{ label: "Book an Appointment", href: "/appointment" }}
        imageRight
      />
      <Faq items={financingFaqs} title="Financing Questions" intro="What to know about paying for your piece." />
      <Testimonials />
    </main>
  );
}
