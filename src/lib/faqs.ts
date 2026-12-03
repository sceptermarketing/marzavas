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

/** Engagement Rings page FAQs (Figma "Engagement Rings" 2026:18323). */
export const engagementFaqs: Pick<Faq, "q" | "a">[] = [
  {
    q: "What styles of engagement rings do you offer?",
    a: "We offer a wide selection of engagement ring styles, ranging from timeless traditional designs to contemporary looks, helping you find a ring that reflects your personal style.",
  },
  {
    q: "Can I customize my engagement ring?",
    a: "Yes. Start with any design, then choose the stone, setting, and metal with our team in a personal consultation.",
  },
  {
    q: "What metals are available for engagement rings?",
    a: "We work with white, yellow, and rose gold as well as platinum. Ask our team which metals suit the design you love.",
  },
  {
    q: "Can I choose a traditional or modern engagement ring design?",
    a: "Absolutely. From classic solitaires to vintage-inspired pavé and two-tone designs, we will help you find the look that feels like you.",
  },
  {
    q: "Can I choose different gemstone settings for my ring?",
    a: "Yes. We can talk through settings and center stones together, and we hand select diamonds and gemstones for color, brightness, cut, and clarity.",
  },
  {
    q: "Do you offer engagement rings in 14K and 18K gold?",
    a: "Gold karat options vary by design. Ask our team which settings are available in 14K or 18K gold.",
  },
  {
    q: "How do I get started choosing an engagement ring?",
    a: "Pick a starting style you love, then book a consultation. We will help you refine the stone, setting, and metal from there.",
  },
];

/** Anniversary page FAQs (same layout as Engagement Rings). */
export const anniversaryFaqs: Pick<Faq, "q" | "a">[] = [
  {
    q: "What styles of anniversary rings do you offer?",
    a: "From three-stone and birthstone rings to colored gemstones and two-tone bands, we offer anniversary styles that celebrate the years you have shared.",
  },
  {
    q: "Can I customize an anniversary ring?",
    a: "Yes. Start with any design, then choose the stones, setting, and metal with our team in a personal consultation.",
  },
  {
    q: "Can you add birthstones or a family stone to my ring?",
    a: "Yes. We can set birthstones for each of you or your whole family, and we can work with stones you already own.",
  },
  {
    q: "What metals are available for anniversary rings?",
    a: "We work with white, yellow, and rose gold as well as platinum. Ask our team which metals suit the design you love.",
  },
  {
    q: "Can you redesign my engagement ring for our anniversary?",
    a: "Yes. We can update a setting, add stones, or create a matching band so your ring grows with your story.",
  },
  {
    q: "How long does a custom anniversary ring take?",
    a: "Timing depends on the design and stones. Tell us your anniversary date during your consultation and we will plan around it.",
  },
  {
    q: "How do I get started choosing an anniversary ring?",
    a: "Pick a starting style you love, then book a consultation. We will help you refine the stones, setting, and metal from there.",
  },
];

/** Rings page FAQs (same layout as Engagement Rings). */
export const ringsFaqs: Pick<Faq, "q" | "a">[] = [
  {
    q: "What kinds of rings do you design?",
    a: "Everything from engagement rings and wedding bands to gemstone cocktail rings, men’s rings, and signet rings. The styles on this page are a selection of pieces from our workshop.",
  },
  {
    q: "Can I have one of these rings made for me?",
    a: "Yes. Any design can be a starting point. We can recreate it as shown or adjust the stone, setting, and metal to make it yours.",
  },
  {
    q: "Can you use my own stone or a family heirloom?",
    a: "Yes. Bring in a stone or a piece you already own and we will talk through how to give it new life.",
  },
  {
    q: "What metals can I choose from?",
    a: "We work with white, yellow, and rose gold as well as platinum, and we can combine them in two-tone designs.",
  },
  {
    q: "Do you make men’s rings and signet rings?",
    a: "Yes. From bold gemstone rings to monogram signets, we design men’s rings with the same care as every other piece.",
  },
  {
    q: "How long does a custom ring take?",
    a: "Timing depends on the design and stones. We will give you a clear timeline during your consultation.",
  },
  {
    q: "How do I get started?",
    a: "Pick a style you love, then book a consultation. We will help you refine the stone, setting, and metal from there.",
  },
];

/** Necklaces page FAQs (same layout as Engagement Rings). */
export const necklacesFaqs: Pick<Faq, "q" | "a">[] = [
  {
    q: "What kinds of necklaces do you design?",
    a: "Pendants, crosses, nameplates, statement necklaces, and more. The styles on this page are a selection of pieces from our workshop.",
  },
  {
    q: "Can I have one of these necklaces made for me?",
    a: "Yes. Any design can be a starting point. We can recreate it as shown or adjust the stones, setting, and metal to make it yours.",
  },
  {
    q: "Can you turn my own stone or heirloom into a pendant?",
    a: "Yes. Bring in a loose stone, a ring you no longer wear, or a family piece, and we will talk through how to give it new life as a pendant.",
  },
  {
    q: "What metals can I choose from?",
    a: "We work with white, yellow, and rose gold as well as platinum, and we can combine them in two-tone designs.",
  },
  {
    q: "What chain length should I choose?",
    a: "Most pendants sit well on a 16 to 20 inch chain. We can help you choose a length and chain style that suit the piece and the way you like to wear it.",
  },
  {
    q: "How long does a custom necklace take?",
    a: "Timing depends on the design and stones. We will give you a clear timeline during your consultation.",
  },
  {
    q: "How do I get started?",
    a: "Pick a style you love, then book a consultation. We will help you refine the stones, setting, and metal from there.",
  },
];

/** Bracelets page FAQs (same layout as Engagement Rings). */
export const braceletsFaqs: Pick<Faq, "q" | "a">[] = [
  {
    q: "What kinds of bracelets do you design?",
    a: "Bangles, cuffs, link and curb chains, ID bracelets, and diamond tennis-style pieces. The styles on this page are a selection of pieces from our workshop.",
  },
  {
    q: "Can I have one of these bracelets made for me?",
    a: "Yes. Any design can be a starting point. We can recreate it as shown or adjust the stones, setting, and metal to make it yours.",
  },
  {
    q: "Can you engrave a name or message on a bracelet?",
    a: "Yes. From ID bracelets to bangles with a hidden message, we can add names, dates, or words that mean something to you.",
  },
  {
    q: "What metals can I choose from?",
    a: "We work with white, yellow, and rose gold as well as platinum, and we can combine them in two-tone designs.",
  },
  {
    q: "How do I find the right bracelet size?",
    a: "Measure snugly around your wrist and add about half an inch to an inch for comfort, or visit us and we will size you in person.",
  },
  {
    q: "How long does a custom bracelet take?",
    a: "Timing depends on the design and stones. We will give you a clear timeline during your consultation.",
  },
  {
    q: "How do I get started?",
    a: "Pick a style you love, then book a consultation. We will help you refine the stones, setting, and metal from there.",
  },
];

/** Earrings page FAQs (same layout as Engagement Rings). */
export const earringsFaqs: Pick<Faq, "q" | "a">[] = [
  {
    q: "What kinds of earrings do you design?",
    a: "Studs, halo studs, drops, hoops, and more. The styles on this page are a selection of pieces from our workshop, and we design new earrings to order.",
  },
  {
    q: "Can I have these earrings made for me?",
    a: "Yes. Any design can be a starting point. We can recreate it as shown or adjust the stones, setting, and metal to make it yours.",
  },
  {
    q: "Can you make earrings to match my ring or necklace?",
    a: "Yes. We can design earrings that match a piece you already own, or create a set together from the start.",
  },
  {
    q: "What metals can I choose from?",
    a: "We work with white, yellow, and rose gold as well as platinum, and we can combine them in two-tone designs.",
  },
  {
    q: "Which earring back should I choose?",
    a: "Push backs are the most common, screw backs add extra security for valuable studs, and lever backs suit drops and hoops. We will help you choose.",
  },
  {
    q: "How long do custom earrings take?",
    a: "Timing depends on the design and stones. We will give you a clear timeline during your consultation.",
  },
  {
    q: "How do I get started?",
    a: "Pick a style you love, then book a consultation. We will help you refine the stones, setting, and metal from there.",
  },
];

/** Wedding band page FAQs (Men's and Women's Wedding Bands). */
export const bandsFaqs: Pick<Faq, "q" | "a">[] = [
  {
    q: "What styles of wedding bands do you offer?",
    a: "Classic comfort fit, flat and domed profiles, hammered and brushed finishes, diamond bands, and bands designed to match an engagement ring.",
  },
  {
    q: "Can I customize my wedding band?",
    a: "Yes. Choose the metal, width, profile, and finish, add diamonds or engraving, and we will make it yours.",
  },
  {
    q: "What metals are available for wedding bands?",
    a: "We work with white, yellow, and rose gold and platinum, as well as alternative metals. Ask our team which suit the way you live.",
  },
  {
    q: "What is a comfort fit band?",
    a: "A comfort fit band is slightly rounded on the inside, so it slides on easily and sits comfortably all day.",
  },
  {
    q: "Can you match a band to my engagement ring?",
    a: "Yes. Bring in your engagement ring and we will design or fit a band that sits beautifully beside it.",
  },
  {
    q: "Can you engrave my wedding band?",
    a: "Yes. A name, a date, or a few words that mean something to you can be engraved inside the band.",
  },
  {
    q: "How do I get started?",
    a: "Pick a style you love, then book a consultation. We will help you choose the metal, width, finish, and size from there.",
  },
];

/** Watch page FAQs (Pre-Owned Rolex and General Brand List). */
export const watchFaqs: Pick<Faq, "q" | "a">[] = [
  {
    q: "Are your pre-owned watches authentic?",
    a: "Yes. Every watch is checked by our watch technician before it goes on display, and we are happy to talk you through what we found.",
  },
  {
    q: "Do your watches come with box and papers?",
    a: "Some do and some don’t. Ask about a specific watch and we will tell you exactly what is included.",
  },
  {
    q: "Can you size the bracelet for me?",
    a: "Yes. We size bracelets in store, usually while you wait, and can fit a new strap if you prefer.",
  },
  {
    q: "Do you take watches in trade?",
    a: "Ask our team. We are happy to look at your watch and talk about a trade toward one in our case.",
  },
  {
    q: "Can you service my watch?",
    a: "Yes. Our clock and watch repair service handles batteries, bands, cleaning, and repairs on site in Lorain.",
  },
  {
    q: "Is the watch I saw online still available?",
    a: "Our inventory changes often. Call or request a quote and we will confirm availability and pricing.",
  },
];

/** Clock & Watch Repair FAQs. */
export const repairFaqs: Pick<Faq, "q" | "a">[] = [
  {
    q: "What kinds of clocks and watches do you repair?",
    a: "Wristwatches, pocket watches, and wall, mantel, and grandfather clocks, from everyday quartz watches to antique heirlooms.",
  },
  {
    q: "Can you replace my watch battery while I wait?",
    a: "Usually, yes. Most battery replacements take just a few minutes, and we check the watch keeps time before you leave.",
  },
  {
    q: "How much will my repair cost?",
    a: "Estimates are free. Our technician looks at your watch or clock and gives you a price before any work begins.",
  },
  {
    q: "How long does a repair take?",
    a: "Batteries, straps, and bracelet sizing are often done while you wait. Overhauls and clock repairs take longer; we will give you a timeline with your estimate.",
  },
  {
    q: "Do you make house calls for grandfather clocks?",
    a: "Call us to talk about your clock. We will let you know the best way to get it serviced.",
  },
  {
    q: "Do you service luxury watches?",
    a: "Yes. We service fine mechanical watches, and we also carry pre-owned Rolex and other watch brands.",
  },
];

/** Jewelry Repair FAQs. */
export const jewelryRepairFaqs: Pick<Faq, "q" | "a">[] = [
  {
    q: "What kinds of jewelry do you repair?",
    a: "Rings, necklaces, chains, bracelets, earrings, and pendants in gold, platinum, and silver, from everyday pieces to family heirlooms.",
  },
  {
    q: "Can you resize my ring?",
    a: "Yes. Most rings can be sized up or down. Our jeweler will check the design and stones and let you know the best way to do it.",
  },
  {
    q: "How much will my repair cost?",
    a: "Estimates are free. Our jeweler looks at your piece and gives you a price before any work begins.",
  },
  {
    q: "How long does a jewelry repair take?",
    a: "Many repairs take just a few days. We will give you a timeline with your estimate, and let you know if a rush is possible.",
  },
  {
    q: "Is my jewelry safe while it is being repaired?",
    a: "Yes. Repairs are done in our own Lorain workshop, and we note the condition of your piece when you drop it off.",
  },
  {
    q: "How often should I have my jewelry checked?",
    a: "We recommend a check of prongs and clasps about once a year, along with a professional cleaning.",
  },
];
