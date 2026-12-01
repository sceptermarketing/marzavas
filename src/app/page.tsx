import Hero from "@/components/home/Hero";
import Collections from "@/components/home/Collections";
import FamilyStory from "@/components/home/FamilyStory";
import RingDesign from "@/components/home/RingDesign";
import CustomProcess from "@/components/home/CustomProcess";
import Bridal from "@/components/home/Bridal";
import BeginHere from "@/components/home/BeginHere";
import Elevate from "@/components/home/Elevate";
import Services from "@/components/home/Services";
import Faq from "@/components/home/Faq";
import Testimonials from "@/components/home/Testimonials";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <main>
      <Hero />
      <Collections />
      <FamilyStory />
      <RingDesign />
      <CustomProcess />
      <Bridal />
      <BeginHere />
      <Elevate />
      <Services />
      <Faq />
      <Testimonials />
    </main>
  );
}
