/** FAQ entries. `topics` controls which pages show each one. Answers are placeholder copy for client review. */
export type Faq = { q: string; a: string; topics: ("home" | "custom" | "wedding" | "jewelry" | "repair" | "watches" | "visit")[] };

export const faqs: Faq[] = [
  {
    q: "How do I start a custom jewelry design?",
    a: "Begin with a conversation. Share your inspiration, budget, and timeline, and our team will guide you through sketches, stone selection, and every detail until your piece is complete.",
    topics: ["home", "custom"],
  },
  {
    q: "Do you offer jewelry repair and watch service?",
    a: "Yes. We handle ring sizing, stone tightening, chain repair and restoration, plus careful service and repair for watches and clocks.",
    topics: ["home", "repair", "watches"],
  },
  {
    q: "Can I schedule a private consultation?",
    a: "Absolutely. Book an in-store or virtual appointment and we’ll set aside time to talk through your ideas one-on-one.",
    topics: ["home", "custom", "wedding", "visit"],
  },
  {
    q: "How should I care for my jewelry at home?",
    a: "Store pieces separately, remove them before swimming or cleaning, and wipe them with a soft cloth. Bring them in for an inspection and cleaning any time.",
    topics: ["home", "jewelry", "repair"],
  },
  {
    q: "Do you work with existing stones or family heirlooms?",
    a: "Yes. We can reset heirloom stones or redesign family pieces into something new while keeping what makes them meaningful.",
    topics: ["home", "custom", "wedding"],
  },
  {
    q: "How long does a custom piece take?",
    a: "It depends on the design and the stones you choose. We’ll give you a timeline at your consultation, before any work begins.",
    topics: ["custom", "wedding"],
  },
  {
    q: "Can you resize my ring?",
    a: "Most rings can be resized in store. Bring it in and we’ll check the band and setting, then tell you what’s possible.",
    topics: ["wedding", "jewelry", "repair"],
  },
  {
    q: "Do I need an appointment to visit?",
    a: "Walk-ins are always welcome during business hours. For custom design or bridal, booking ahead means a designer is ready for you.",
    topics: ["visit", "wedding", "custom"],
  },
  {
    q: "Do you sell pre-owned Rolex watches?",
    a: "Yes, we keep a hand-picked selection of pre-owned Rolex watches. Stock changes often, so call or visit to see what’s available.",
    topics: ["watches"],
  },
];

export const faqsFor = (topic: Faq["topics"][number]) => faqs.filter((f) => f.topics.includes(topic));
