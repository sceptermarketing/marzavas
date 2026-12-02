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

/** Custom Jewelry page FAQs (Figma "Custom Jewelry" 2040:7151). */
export const customJewelryFaqs: Pick<Faq, "q" | "a">[] = [
  {
    q: "What is custom jewelry design?",
    a: "Custom jewelry design allows you to create a unique piece by choosing your preferred style, setting, precious metals, diamonds, and gemstones.",
  },
  {
    q: "Can I customize a ring to match my personal style?",
    a: "Yes. Start with any of our ring styles, then choose the center stone, metal, and details together with our designer until it feels entirely yours.",
  },
  {
    q: "What types of custom jewelry can you create?",
    a: "Engagement rings, wedding bands, anniversary pieces, pendants, earrings, and more. We can also redesign a family piece or reset a stone you already own.",
  },
  {
    q: "How do you select diamonds and gemstones for custom jewelry?",
    a: "We hand select the diamonds and gemstones for each creation to get the best match of color and brightness and to ensure proper cut and clarity.",
  },
  {
    q: "Is custom-designed jewelry affordable?",
    a: "Custom designed jewelry is exciting as well as affordable. Share your budget during the consultation and we will design around it.",
  },
];

/** Testimonials page FAQs (Figma "Testimonials" 2040:7703). */
export const testimonialsFaqs: Pick<Faq, "q" | "a">[] = [
  {
    q: "Why do customers recommend Marzavas & Son Jewelers?",
    a: "We create and inventory a variety of jewelry. Contact us to learn more about our available collections.",
  },
  {
    q: "Do customers share their custom jewelry experiences?",
    a: "Yes. Customers often share how their custom pieces came together, and you can read their experiences in our Google reviews.",
  },
  {
    q: "What do customers say about your jewelry craftsmanship?",
    a: "Customers often mention our handmade, one-of-a-kind pieces and the care we put into every detail.",
  },
  {
    q: "How can I read more customer reviews?",
    a: "Visit our Google Business listing to read all of our customer reviews.",
  },
  {
    q: "How can I share my experience?",
    a: "We would love to hear from you. Leave a review on our Google listing or tell us next time you visit the store.",
  },
];

/** Our History page FAQs (Figma "Our History" 2040:7465); answers drawn from the page's own story. */
export const historyFaqs: Pick<Faq, "q" | "a">[] = [
  {
    q: "When was Marzavas & Son Jewelers established?",
    a: "In 1957, when James Marzavas began serving Lorain County as a master watchmaker and fine jewelry trade shop.",
  },
  {
    q: "Who founded Marzavas & Son Jewelers?",
    a: "James Marzavas, a master watchmaker who soon began working directly with the public through his small retail store.",
  },
  {
    q: "When did John James join the family business?",
    a: "In 1992, after graduating from the Gemological Institute of America and completing apprenticeships at advanced jewelry designing studios.",
  },
  {
    q: "How many major expansions has the business completed?",
    a: "Father and son have completed three major expansions to the family business together.",
  },
  {
    q: "What values define the Marzavas family business?",
    a: "Hand-crafted jewelry, only the highest quality diamonds, and personal service in a comfortable, family atmosphere, built on integrity and a passion for fine jewelry.",
  },
];
