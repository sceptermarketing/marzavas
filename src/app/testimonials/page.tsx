import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import ImageStory from "@/components/page/ImageStory";
import Faq from "@/components/home/Faq";
import Testimonials from "@/components/home/Testimonials";
import { testimonialsFaqs } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Read what customers say about Marzavas & Son Jewelers in Lorain, Ohio: quality jewelry, custom designs, and personal service trusted for generations.",
  alternates: { canonical: "/testimonials" },
};

/** Figma "Testimonials" (2040:7703). */
export default function TestimonialsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Testimonials"
        title="Stories of Trust, Quality & Satisfaction"
        text="Our customers are at the heart of everything we do. Discover their experiences and see why generations of customers trust Marzavas & Son Jewelers for quality jewelry and personal service."
        cta={{ label: "Read Customer Reviews", href: "#testimonials" }}
        image="/images/testimonials/hero.jpg"
        alt="Smiling woman showing her ring"
        imageClass="object-[40%_center] md:object-center"
        mirror
      />
      <Testimonials variant="page" />
      <ImageStory
        tone="surface"
        image="/images/testimonials/trust.jpg"
        alt="Hands wearing a diamond ring"
        title="Trusted by Customers for Generations"
        paragraphs={[
          "For over 20 years, customers have continued to trust Marzavas & Son Jewelers for beautiful jewelry, creative designs, and exceptional service.",
          "From custom jewelry creations to selecting the perfect stones, we value every relationship and take pride in making each customer’s experience memorable.",
        ]}
        primary={{ label: "Contact Us", href: "/contact" }}
      />
      <Faq items={testimonialsFaqs} spacing="full" last />
    </main>
  );
}
