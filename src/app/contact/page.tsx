import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import ContactSection from "@/components/contact/ContactSection";
import Testimonials from "@/components/home/Testimonials";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Visit Marzavas & Son Jewelers at 800 Broadway Ave in Lorain, Ohio, call (440) 244-0426, or send us a note about a custom piece, repair, or anything you have your eye on.",
  alternates: { canonical: "/contact" },
};

/** Figma "Contact Us" (2040:7932). */
export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Designed Around You"
        title={
          <>
            Every beautiful piece
            <br />
            starts with hello.
          </>
        }
        text="Visit us in Lorain, talk through an idea, or ask about a piece you have your eye on."
        cta={{ label: "Plan Your Visit", href: "#visit-us" }}
        image="/images/contact/hero.jpg"
        alt="The Marzavas & Son storefront, signed Swiss American Jewelers, on Broadway in Lorain"
        imageClass="object-[62%_center] md:object-[center_61%]"
      />
      <ContactSection />
      <Testimonials />
    </main>
  );
}
