import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import ImageStory from "@/components/page/ImageStory";
import InfoCards from "@/components/info/InfoCards";
import PolicyList from "@/components/info/PolicyList";
import Faq from "@/components/home/Faq";
import Testimonials from "@/components/home/Testimonials";
import { shippingFaqs } from "@/lib/info-faqs";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description:
    "In-store pickup, shipping, returns, and exchanges at Marzavas & Son Jewelers in Lorain, Ohio. Questions? Call (440) 244-0426.",
  alternates: { canonical: "/shipping-returns" },
};

// TODO(client): confirm shipping carriers, return window, and exchange terms before launch.
const policies = [
  {
    id: "pickup",
    title: "In-store pickup",
    paragraphs: [
      `Most of our customers collect their pieces in person at ${site.address.street}, ${site.address.city}. It’s the best way to receive fine jewelry: we check the fit, clean the piece, and answer any questions before you leave.`,
      "We’ll call or email as soon as your purchase, custom piece, or repair is ready.",
    ],
    points: ["Pickup during store hours, Monday to Saturday", "Bring the receipt or repair ticket you were given", "Someone else collecting? Let us know their name ahead of time"],
  },
  {
    id: "shipping",
    title: "Shipping",
    paragraphs: [
      `If you can’t make it to Lorain, call us at ${site.phone} and we’ll talk through shipping options for your purchase, including timing and cost.`,
      "Fine jewelry and watches are packed securely and discreetly. We’ll share tracking details once your package is on its way.",
    ],
  },
  {
    id: "returns",
    title: "Returns & exchanges",
    paragraphs: [
      "We want you to love what you take home. Ask about our return and exchange terms when you buy, and keep your receipt.",
      "Returned or exchanged pieces should be unworn and in their original condition, with any appraisal, certificate, or paperwork that came with them.",
    ],
    points: [
      "Custom, engraved, and resized pieces are made for you and usually can’t be returned",
      "Pre-owned watches are sold as described; ask us about any watch before you buy",
      "Gift receipts are available on request",
    ],
  },
  {
    id: "repairs",
    title: "Repairs & after care",
    paragraphs: [
      "Every repair starts with an inspection and an estimate. We won’t begin any work until you’ve approved it.",
      "If something isn’t right with a repair we made, bring it back and we’ll take another look.",
    ],
  },
];

/** Shipping & Returns: built on the Figma Custom Jewelry template (2040:7151). */
export default function ShippingReturnsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Shipping & Returns"
        title="From our hands to yours."
        text="Pick up in store, ask about shipping, and know where you stand with returns and exchanges. Straightforward, the way a family business should be."
        cta={{ label: "Read Our Policies", href: "#pickup" }}
        image="/images/info/shipping-hero.jpg"
        alt="A gold band in an open dark gift box"
        imageClass="object-[80%_center] md:object-right"
        shade="strong"
      />
      <InfoCards
        title="Simple, personal, and secure."
        text="Questions about an order? A real person at our Lorain store will answer."
        cta={{ label: "Contact Us", href: "/contact" }}
        cards={[
          { icon: "/images/icons/marker-pin.svg", title: "Pick up in store", text: "Collect in Lorain, with a fit check and a fresh clean before you go." },
          { icon: "/images/icons/gift.svg", title: "Ask about shipping", text: "Can’t visit? Call us and we’ll talk through shipping for your piece." },
          { icon: "/images/icons/phone.svg", title: "Help with returns", text: "Unsure about a purchase? Talk to us. We’ll walk you through your options." },
        ]}
      />
      <PolicyList
        title="Our policies"
        text="The details, in plain language."
        policies={policies}
        note={`Policies may change. Please call ${site.phone} to confirm the terms for your purchase.`}
      />
      <ImageStory
        image="/images/info/shipping-gift.jpg"
        alt="A wrapped gift tied with a black velvet ribbon"
        title="Giving it as a gift?"
        paragraphs={[
          "Tell us it’s a gift and we’ll present it beautifully, include a gift receipt on request, and help make sure the size is right before the big day.",
        ]}
        primary={{ label: "Visit the Store", href: "/contact" }}
        secondary={{ label: "Ring Size Guide", href: "/ring-sizing" }}
        imageRight
      />
      <Faq items={shippingFaqs} title="Shipping & Returns Questions" intro="Quick answers about pickup, shipping, and returns." />
      <Testimonials />
    </main>
  );
}
