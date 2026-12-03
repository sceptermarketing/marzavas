import type { FaqGroup } from "@/components/info/FaqDirectory";
import { site } from "./site";

/**
 * Questions for the Customer Care pages (FAQs, Ring Sizing, Jewelry Care, Shipping & Returns, Financing, Appointments).
 * Placeholder copy for client review: policies (returns, shipping, financing) must be confirmed with the store.
 */
type QA = { q: string; a: string };

const call = `call us at ${site.phone}`;

export const faqGroups: FaqGroup[] = [
  {
    id: "custom",
    title: "Custom Design",
    items: [
      {
        q: "How do I start a custom jewelry design?",
        a: "Begin with a conversation. Bring a photo, a sketch, a family stone, or just an idea, and we’ll talk through style, stones, metal, budget, and timing before any work starts.",
      },
      {
        q: "How long does a custom piece take?",
        a: "It depends on the design and the stones you choose. We give you a timeline at your consultation, before anything is made.",
      },
      {
        q: "Can you use my own stones or family heirlooms?",
        a: "Yes. We can reset heirloom stones or redesign family pieces into something new while keeping what makes them meaningful.",
      },
    ],
  },
  {
    id: "bridal",
    title: "Engagement & Wedding",
    items: [
      {
        q: "Do you have engagement rings in store?",
        a: "Yes. Visit our Lorain store to try on engagement rings and bridal sets, or start with our online catalog and ask about any design you like.",
      },
      {
        q: "Can I match a wedding band to my engagement ring?",
        a: "Absolutely. Bring your engagement ring and we’ll find, or make, a band that sits right beside it.",
      },
      {
        q: "What if I don’t know her ring size?",
        a: "Borrow a ring she wears on that finger and bring it in, or use our ring size guide. Most rings can be resized after the proposal.",
      },
    ],
  },
  {
    id: "repair",
    title: "Repair & Care",
    items: [
      {
        q: "What repairs do you handle?",
        a: "Ring sizing, prong re-tipping, stone setting, chain and clasp repair, pearl restringing, rhodium plating, plus watch and clock repair.",
      },
      {
        q: "Do you give estimates before repairing?",
        a: "Yes. We look over every piece first and tell you what it needs and what it will cost before any work begins.",
      },
      {
        q: "How often should my jewelry be checked?",
        a: "Pieces you wear every day, especially rings with set stones, are worth checking about twice a year. Stop in and we’ll take a look.",
      },
    ],
  },
  {
    id: "watches",
    title: "Watches",
    items: [
      {
        q: "Do you sell pre-owned Rolex watches?",
        a: "Yes. Our pre-owned selection changes often, so ask about current availability or a specific model you’re looking for.",
      },
      {
        q: "Can you service my watch or clock?",
        a: "Yes. From battery and band changes to movement servicing and antique clock repair, our team will look it over and quote it first.",
      },
    ],
  },
  {
    id: "visit",
    title: "Visiting & Orders",
    items: [
      {
        q: "Where are you located?",
        a: `We’re at ${site.address.street} in ${site.address.city}, ${site.address.region}, open Monday to Friday 9am to 5pm and Saturday 9am to 4pm.`,
      },
      {
        q: "Do I need an appointment?",
        a: "Walk-ins are always welcome. For custom design, bridal, or anything you’d like time to talk through, booking ahead means we’ll be ready for you.",
      },
      {
        q: "Do you offer financing?",
        a: "Ask us about payment options when you visit or call. We’ll explain what’s available for your purchase.",
      },
      {
        q: "Can you ship my purchase?",
        a: `Most customers pick up in store, but we can talk about shipping options. Please ${call}.`,
      },
    ],
  },
];

export const ringSizingFaqs: QA[] = [
  {
    q: "Which finger should I measure?",
    a: "Measure the finger the ring will be worn on, on the hand you’ll wear it. Dominant hands are often a little larger.",
  },
  {
    q: "When is the best time to measure?",
    a: "Late in the day, at room temperature. Fingers are smaller in the cold and larger in the heat or after exercise.",
  },
  {
    q: "What if I’m between sizes?",
    a: "Go with the larger size. Wide bands also fit more snugly, so they often need a quarter to half size larger.",
  },
  {
    q: "Can a ring be resized later?",
    a: "Most rings can be sized up or down in our store. Some, like eternity bands, tension settings, and certain metals, have limits; we’ll tell you what’s possible.",
  },
  {
    q: "Is sizing free?",
    a: "Ask about sizing when you buy. We’ll look over the ring and let you know what’s included before any work begins.",
  },
];

export const jewelryCareFaqs: QA[] = [
  {
    q: "How should I clean my jewelry at home?",
    a: "Soak gold, platinum, and diamond pieces in warm water with a drop of mild dish soap, brush gently with a soft toothbrush, rinse, and pat dry with a lint-free cloth.",
  },
  {
    q: "Are ultrasonic cleaners safe?",
    a: "Not for everything. Pearls, opals, emeralds, and treated or fracture-filled stones can be damaged. When in doubt, bring it to us.",
  },
  {
    q: "How do I stop silver from tarnishing?",
    a: "Store it in an airtight bag or anti-tarnish pouch, wear it often, and wipe it with a silver polishing cloth.",
  },
  {
    q: "Should I take my rings off to work out or swim?",
    a: "Yes. Chlorine, salt water, and impact are hard on metal and settings. Lotions and hair products also dull stones.",
  },
  {
    q: "How often should prongs be checked?",
    a: "About twice a year for pieces worn daily. A loose prong is easy to fix; a lost stone isn’t.",
  },
];

export const shippingFaqs: QA[] = [
  {
    q: "Can I pick up my order in store?",
    a: `Yes. Most of our customers collect in person at ${site.address.street}, ${site.address.city}, where we can check the fit before you leave.`,
  },
  {
    q: "Do you ship jewelry?",
    a: `We can talk through shipping for your purchase. Please ${call} and we’ll explain the options.`,
  },
  {
    q: "Can I return or exchange a purchase?",
    a: "Please ask about our return and exchange terms when you buy. Keep your receipt and bring the piece back unworn, with any paperwork.",
  },
  {
    q: "Are custom pieces returnable?",
    a: "Custom and engraved pieces are made just for you, so they usually can’t be returned. We review every detail with you before anything is made.",
  },
  {
    q: "What if my piece needs a repair after purchase?",
    a: "Bring it in. We’ll look it over and tell you what it needs before any work is done.",
  },
];

export const financingFaqs: QA[] = [
  {
    q: "Do you offer financing?",
    a: "Ask our team about the payment options available for your purchase. We’ll walk you through them in store or over the phone.",
  },
  {
    q: "What payment methods do you accept?",
    a: `Please ${call} to confirm the payment methods we accept before your visit.`,
  },
  {
    q: "Can I put a piece on hold?",
    a: "Ask us about holding a piece while you decide. We’ll tell you what we can do.",
  },
  {
    q: "Can I pay for a custom design in stages?",
    a: "We’ll explain how payment works for custom pieces during your consultation, before any work begins.",
  },
];

export const appointmentFaqs: QA[] = [
  {
    q: "Do I need an appointment to visit?",
    a: "No, walk-ins are always welcome during store hours. An appointment means we’ll set aside time for you and have pieces ready to show.",
  },
  {
    q: "How long is an appointment?",
    a: "Most visits take 30 to 60 minutes. Custom design consultations can run a little longer.",
  },
  {
    q: "How do virtual appointments work?",
    a: "We’ll set up a video call at a time that suits you, show you pieces up close, and answer your questions from home.",
  },
  {
    q: "Can I change or cancel my appointment?",
    a: `Of course. Just ${call} and we’ll find a new time.`,
  },
];
