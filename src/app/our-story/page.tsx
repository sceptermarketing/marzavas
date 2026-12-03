import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import ImageStory from "@/components/page/ImageStory";
import MissionVision from "@/components/about/MissionVision";
import Testimonials from "@/components/home/Testimonials";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Marzavas & Son Jewelers has served Lorain since 1957: a family tradition of fine jewelry, skilled craftsmanship, and personal service.",
  alternates: { canonical: "/our-story" },
};

/** Figma "About Us" (2102:3418). Lives at /our-story, where the menu's Our Story and About Us links point. */
export default function AboutUsPage() {
  return (
    <main>
      <PageHero
        size="compact"
        eyebrow="Our Story"
        title={
          <>
            A Family Legacy of Fine
            <br className="hidden md:block" /> Jewelry Since 1957
          </>
        }
        text="Discover a family tradition built on exceptional craftsmanship, personal service, and a lasting passion for fine jewelry."
        cta={{ label: "Explore Our Story", href: "#legacy" }}
        image="/images/about/hero.jpg"
        alt="Close-up of a round diamond ring"
        imageClass="object-[70%_center] md:object-center"
      />
      <ImageStory
        id="legacy"
        image="/images/history/hero.jpg"
        alt="The original Swiss American Jewelers storefront"
        title="A Legacy That Began in 1957"
        paragraphs={[
          "Founded by James Marzavas in 1957, our family business began with master watchmaking and fine jewelry craftsmanship. In 1992, his son John James Marzavas joined the business, bringing advanced jewelry design training and a shared vision for the future.",
        ]}
        highlights={[
          { lead: "1957 – A Family Business Begins:", text: "James Marzavas establishes his watchmaking and jewelry trade business." },
          { lead: "1992 – The Next Generation:", text: "John James joins his father after graduating from the Gemological Institute of America." },
          { lead: "Today – A Continuing Tradition:", text: "The Marzavas family continues its commitment to fine jewelry, quality, and personal service." },
        ]}
        primary={{ label: "Contact Us", href: "/contact" }}
      />
      <ImageStory
        tone="muted"
        imageRight
        photoShade
        image="/images/custom/craft.jpg"
        alt="Jeweler setting a diamond into a ring"
        title="Every Detail Crafted With Purpose"
        paragraphs={[
          "Quality is at the heart of everything we do. From carefully selected diamonds and gemstones to beautifully finished designs, we value skilled workmanship and materials that stand the test of time.",
        ]}
        highlights={[{ text: "Hand-Selected Gemstones" }, { text: "Expert Jewelry Design" }, { text: "Quality Materials & Workmanship" }]}
        primary={{ label: "Contact Us", href: "/contact" }}
      />
      <ImageStory
        photoShade
        image="/images/about/loupe.jpg"
        alt="Jeweler examining a gemstone through a loupe"
        imageClass="object-[72%_center]"
        title="Personal Service. Meaningful Connections."
        paragraphs={[
          "At Marzavas & Son, we believe choosing fine jewelry should feel personal. We take time to understand your style, preferences, and special moments, helping you find or create a piece worth cherishing for generations.",
        ]}
        highlights={[{ text: "Personalized Attention" }, { text: "Honest Guidance" }, { text: "Lasting Relationships" }]}
        primary={{ label: "Contact Us", href: "/contact" }}
      />
      <MissionVision />
      <Testimonials />
    </main>
  );
}
