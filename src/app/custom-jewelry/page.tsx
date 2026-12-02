import type { Metadata } from "next";
import CustomHero from "@/components/custom/CustomHero";
import CustomSteps from "@/components/custom/CustomSteps";
import CraftStory from "@/components/custom/CraftStory";
import RingDesign from "@/components/home/RingDesign";
import Faq from "@/components/home/Faq";
import Testimonials from "@/components/home/Testimonials";
import { customJewelryFaqs } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Custom Jewelry",
  description:
    "Design custom jewelry with Marzavas & Son Jewelers in Lorain, Ohio. Bring an idea, a gemstone, or a family piece and our designers will craft it into something entirely yours.",
  alternates: { canonical: "/custom-jewelry" },
};

export default function CustomJewelryPage() {
  return (
    <main>
      <CustomHero />
      <CustomSteps />
      <RingDesign
        title="Find a direction you love."
        intro="Explore custom designs, discover your style, and create jewelry that’s uniquely yours."
      />
      <CraftStory />
      <Faq items={customJewelryFaqs} spacing="flush" />
      <Testimonials />
    </main>
  );
}
