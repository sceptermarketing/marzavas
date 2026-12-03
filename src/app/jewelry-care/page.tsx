import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import ImageStory from "@/components/page/ImageStory";
import InfoCards from "@/components/info/InfoCards";
import Faq from "@/components/home/Faq";
import Testimonials from "@/components/home/Testimonials";
import { jewelryCareFaqs } from "@/lib/info-faqs";

export const metadata: Metadata = {
  title: "Jewelry Care Guide",
  description:
    "How to clean, store, and care for gold, platinum, silver, diamonds, pearls, and gemstones, from the jewelers at Marzavas & Son in Lorain, Ohio.",
  alternates: { canonical: "/jewelry-care" },
};

/** Jewelry Care: built on the Figma Custom Jewelry template (2040:7151). */
export default function JewelryCarePage() {
  return (
    <main>
      <PageHero
        eyebrow="Jewelry Care"
        title="Made to last. Cared for to shine."
        text="A few simple habits keep your jewelry bright and secure for generations. Here’s how we care for the pieces we love."
        cta={{ label: "Care by Material", href: "#materials" }}
        image="/images/info/care-hero.jpg"
        alt="Hands with a diamond engagement ring resting on white lace"
        imageClass="object-[35%_center] md:object-center"
        shade="strong"
        mirror
      />
      <InfoCards
        title="Everyday habits that make a difference."
        text="Most wear and tear comes from daily life. These four habits prevent nearly all of it."
        columns={4}
        cards={[
          { num: "01", title: "Last on, first off", text: "Put jewelry on after lotion, perfume, and hair spray, and take it off before bed." },
          { num: "02", title: "Skip the pool", text: "Chlorine, salt water, and hot tubs weaken metal and dull stones. Leave rings at home." },
          { num: "03", title: "Store pieces apart", text: "Diamonds scratch other stones and metal. Keep each piece in its own pouch or compartment." },
          { num: "04", title: "Check the setting", text: "Tap rings gently near your ear. A rattle or snag means a prong needs attention." },
        ]}
      />
      <InfoCards
        id="materials"
        tone="surface"
        title="Care by material."
        text="Every metal and stone has its own needs. Find yours below."
        cards={[
          {
            eyebrow: "Metal",
            title: "Gold",
            text: "Durable, but softer than you might think, and it can scratch.",
            points: ["Warm water, mild soap, soft brush", "Polish with a jewelry cloth", "Remove for heavy work and sports"],
          },
          {
            eyebrow: "Metal",
            title: "Platinum",
            text: "Strong and naturally white; it develops a soft patina over time.",
            points: ["Clean like gold", "Polish in store to restore the shine", "Store away from softer metals"],
          },
          {
            eyebrow: "Metal",
            title: "Sterling Silver",
            text: "Bright and beautiful, but it tarnishes when it meets air and moisture.",
            points: ["Wear it often; it helps", "Use a silver polishing cloth", "Store in an anti-tarnish bag"],
          },
          {
            eyebrow: "Stone",
            title: "Diamonds",
            text: "The hardest stone, but oils and lotion dim their sparkle quickly.",
            points: ["Soak and brush behind the stone", "Avoid touching the top of the stone", "Have prongs checked twice a year"],
          },
          {
            eyebrow: "Stone",
            title: "Pearls",
            text: "Organic and delicate; acids, perfume, and even sweat affect their luster.",
            points: ["Wipe with a soft damp cloth after wear", "Store flat, never hanging", "Restring every few years"],
          },
          {
            eyebrow: "Stone",
            title: "Colored Gemstones",
            text: "Emeralds, opals, and treated stones need a gentler hand.",
            points: ["Mild soap and water only", "No ultrasonic or steam cleaners", "Keep away from heat and sudden temperature changes"],
          },
        ]}
      />
      <ImageStory
        image="/images/jewelry-repair/cleaning.jpg"
        alt="A jeweler cleaning a ring"
        title="Cleaning & inspection in store"
        paragraphs={[
          "Bring your jewelry to our Lorain store and we’ll clean it, polish it, and check every prong, clasp, and setting under magnification.",
          "If something needs attention, we’ll show you and explain the repair before any work begins.",
        ]}
        highlights={[
          { text: "Professional cleaning and polishing" },
          { text: "Prong, setting, and clasp inspection" },
          { text: "Rhodium plating for white gold" },
          { text: "Pearl restringing and chain repair" },
        ]}
        primary={{ label: "Book a Visit", href: "/appointment" }}
        secondary={{ label: "Jewelry Repair", href: "/jewelry-repair" }}
      />
      <Faq items={jewelryCareFaqs} title="Jewelry Care Questions" intro="Quick answers for keeping your pieces at their best." />
      <Testimonials />
    </main>
  );
}
