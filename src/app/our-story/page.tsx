import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import ImageStory from "@/components/page/ImageStory";
import Faq from "@/components/home/Faq";
import Testimonials from "@/components/home/Testimonials";
import { historyFaqs } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Our History",
  description:
    "Since 1957, Marzavas & Son Jewelers has served Lorain County: from James Marzavas’s watchmaking trade shop to a father and son partnership in fine jewelry.",
  alternates: { canonical: "/our-story" },
};

/** Figma "Our History" (2040:7465). Lives at /our-story, where the menu's Our Story links point. */
export default function OurHistoryPage() {
  return (
    <main>
      <PageHero
        eyebrow="Our History"
        title={
          <>
            A Family Legacy
            <br />
            Since 1957
          </>
        }
        text="Discover the story of Marzavas & Son Jewelers, built on generations of experience, honest service, and a shared passion for fine jewelry."
        cta={{ label: "Explore Our History", href: "#established" }}
        image="/images/history/hero.jpg"
        alt="The original Swiss American Jewelers storefront"
        imageClass="object-[30%_center] md:object-[center_40%]"
      />
      <ImageStory
        id="established"
        imageRight
        image="/images/history/established.jpg"
        alt="Woman wearing a diamond ring and earring"
        title="Established in 1957"
        paragraphs={[
          "James Marzavas began serving the community of Lorain County as a master watchmaker and fine jewelry trade shop. He soon began working directly with the public through his small retail store.",
          "For more than 60 years, he has been respected throughout the area for his ability in providing generations of customers with an honest and experienced understanding of their fine jewelry needs.",
        ]}
        primary={{ label: "Contact Us", href: "/contact" }}
      />
      <ImageStory
        tone="surface"
        image="/images/history/partnership.jpg"
        alt="Gemstone ring in a Marzavas & Son ring box"
        title="Father & Son Partnership in 1992"
        paragraphs={[
          "John James Marzavas joined his father after graduating from the Gemological Institute of America along with apprenticeships at advanced jewelry designing studios. The father and son teamed together to complete three major expansions to their family’s business and have established themselves as the area’s fine jewelry specialists.",
          "The Marzavas Family strives to provide our customers only the finest selection of hand-crafted jewelry using only the highest quality diamonds. We provide our customers with personal service in a comfortable, family atmosphere. Our customers have trusted in the integrity of our family’s passion for fine jewelry, and we invite you to experience the quality of our service yourself.",
        ]}
        primary={{ label: "Contact Us", href: "/contact" }}
      />
      <Faq items={historyFaqs} spacing="full" />
      <Testimonials />
    </main>
  );
}
