import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import ImageStory from "@/components/page/ImageStory";
import InfoCards from "@/components/info/InfoCards";
import AppointmentSection from "@/components/info/AppointmentSection";
import Faq from "@/components/home/Faq";
import Testimonials from "@/components/home/Testimonials";
import { appointmentFaqs } from "@/lib/info-faqs";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Book an in-store or virtual appointment with Marzavas & Son Jewelers in Lorain, Ohio for engagement rings, custom design, repairs, and watches.",
  alternates: { canonical: "/appointment" },
};

/** Appointments: built on the Figma Custom Jewelry template (2040:7151). */
export default function AppointmentsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Appointments"
        title="Time set aside for you."
        text="Visit our Lorain store or meet us by video. We’ll have pieces ready, answer every question, and never rush you."
        cta={{ label: "Request a Time", href: "#book" }}
        image="/images/info/appointment-hero.jpg"
        alt="Gold necklaces displayed in a lit showcase"
        imageClass="object-[85%_center] md:object-right"
        shade="strong"
      />
      <InfoCards
        title="Choose your appointment."
        text="Walk-ins are always welcome. Booking ahead means the right person and the right pieces are ready for you."
        columns={4}
        cards={[
          { icon: "/images/icons/diamond.svg", title: "Bridal & engagement", text: "Try on engagement rings and bands, and learn the 4Cs with no pressure.", href: "#book", linkLabel: "Book this" },
          { icon: "/images/icons/pencil.svg", title: "Custom design", text: "Share your ideas, sketches, or heirloom stones and start designing together.", href: "#book", linkLabel: "Book this" },
          { icon: "/images/icons/repair-dark.svg", title: "Repair consultation", text: "Bring in jewelry, watches, or clocks for an inspection and estimate.", href: "#book", linkLabel: "Book this" },
          { icon: "/images/icons/video.svg", title: "Virtual appointment", text: "See pieces up close over video and ask questions from home.", href: "/appointment?type=virtual#book", linkLabel: "Book this" },
        ]}
      />
      <AppointmentSection />
      <ImageStory
        tone="surface"
        image="/images/info/appointment-showcase.jpg"
        alt="A showcase of gold necklaces"
        title="What to expect"
        paragraphs={[
          "Your appointment is a conversation, not a sales pitch. We’ll listen first, then show you pieces that fit your style and budget.",
        ]}
        highlights={[
          { lead: "A dedicated jeweler.", text: "One person looks after you from start to finish." },
          { lead: "Pieces ready to see.", text: "We pull options before you arrive, based on your request." },
          { lead: "Honest advice.", text: "On stones, metals, sizing, and care, with no obligation." },
          { lead: "30 to 60 minutes.", text: "Longer if you’re designing something custom." },
        ]}
        primary={{ label: "Request a Time", href: "#book" }}
        secondary={{ label: "Read FAQs", href: "/faqs" }}
      />
      <Faq items={appointmentFaqs} title="Appointment Questions" intro="Everything to know before your visit." spacing="full" />
      <Testimonials />
    </main>
  );
}
