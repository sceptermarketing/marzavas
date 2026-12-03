import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import ImageStory from "@/components/page/ImageStory";
import InfoCards from "@/components/info/InfoCards";
import SizeChart from "@/components/info/SizeChart";
import Faq from "@/components/home/Faq";
import Testimonials from "@/components/home/Testimonials";
import { ringSizingFaqs } from "@/lib/info-faqs";

export const metadata: Metadata = {
  title: "Ring Size Guide",
  description:
    "Find your ring size at home with our US ring size chart and size finder, or visit Marzavas & Son Jewelers in Lorain, Ohio for a professional fitting.",
  alternates: { canonical: "/ring-sizing" },
};

/** Ring Sizing: built on the Figma Custom Jewelry template (2040:7151). */
export default function RingSizingPage() {
  return (
    <main>
      <PageHero
        eyebrow="Ring Size Guide"
        title="The right fit, every time."
        text="Measure at home with our chart and size finder, or stop by the store and we’ll size you in a minute, no appointment needed."
        cta={{ label: "Find Your Size", href: "#size-chart" }}
        image="/images/info/ring-sizing-hero.jpg"
        alt="Close-up of a patterned band on a finger"
        imageClass="object-[30%_center] md:object-center"
        shade="strong"
        mirror
      />
      <InfoCards
        title="Three ways to find your size."
        text="Each one works. A fitting in store is the most accurate, especially for engagement rings and wide bands."
        cta={{ label: "Book a Fitting", href: "/appointment" }}
        cards={[
          {
            num: "01",
            title: "Measure a ring that fits",
            text: "Lay a ring you already wear on a ruler and measure straight across the inside, edge to edge, in millimeters.",
          },
          {
            num: "02",
            title: "Measure your finger",
            text: "Wrap a strip of paper or string around the base of your finger, mark where it meets, then measure the length in millimeters.",
          },
          {
            num: "03",
            title: "Visit for a fitting",
            text: "We’ll size you with professional ring sizers in our Lorain store and check the fit over your knuckle, too.",
          },
        ]}
      />
      <SizeChart />
      <ImageStory
        image="/images/info/ring-sizing-tape.jpg"
        alt="A rolled measuring tape on a grey surface"
        title="Tips for an accurate measurement"
        paragraphs={["A few small things make a big difference to how a ring feels day to day."]}
        highlights={[
          { lead: "Measure late in the day.", text: "Fingers are smallest in the morning and in the cold." },
          { lead: "Mind the knuckle.", text: "The ring has to slide over it, so check both the base and the knuckle." },
          { lead: "Wide bands fit tighter.", text: "Bands over 6 mm usually need a quarter to half size larger." },
          { lead: "Between sizes?", text: "Choose the larger size; we can fine-tune it in store." },
          { lead: "Buying a surprise?", text: "Borrow a ring from the right finger and bring it in." },
        ]}
        primary={{ label: "Book a Fitting", href: "/appointment" }}
        secondary={{ label: "Ring Resizing", href: "/jewelry-repair/ring-sizing" }}
        imageRight
      />
      <Faq items={ringSizingFaqs} title="Ring Sizing Questions" intro="What people ask us most about size and fit." />
      <Testimonials />
    </main>
  );
}
