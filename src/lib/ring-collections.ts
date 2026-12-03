/**
 * Ring collections that share the Engagement Rings layout (Figma "Engagement Rings" 2026:18323) and the
 * ring detail template (Figma "Classic solitaire — Product detail" 2026:18719).
 */
export type Ring = {
  slug: string;
  /** Card name, e.g. "Classic solitaire". */
  name: string;
  /** One-line description used on cards and under the title. */
  text: string;
  /** Detail page title (two lines on desktop). */
  title: [string, string];
  /** Small caption under the photo, e.g. "CLASSIC SOLITAIRE". */
  caption: string;
  /** "A timeless beginning…" copy on the detail page. */
  details: [string, string];
  style: string;
  card: string;
  photo: string;
  /** More photos of the same style (shown as thumbnails on the detail page). */
  gallery?: string[];
  /** Overrides the detail page's <title>. */
  metaTitle?: string;
};

export const anniversaryRings: Ring[] = [
  {
    slug: "three-stone",
    name: "Three-stone",
    text: "Your past, present, and future in one ring.",
    title: ["Three-Stone Anniversary", "Ring Collection"],
    caption: "Three-stone",
    details: [
      "Three stones side by side, one for every chapter you have shared and the ones still ahead. This three-stone design is a starting point for an anniversary ring that tells your story.",
      "Choose the stones, setting, and metal with personal guidance from our team in Lorain.",
    ],
    style: "Three-stone",
    card: "/images/rings/three-stone.png",
    photo: "/images/rings/three-stone.png",
  },
  {
    slug: "birthstone",
    name: "Birthstone",
    text: "Your loved ones’ stones, set together.",
    title: ["Birthstone Anniversary", "Ring Collection"],
    caption: "Birthstone",
    details: [
      "Birthstones for each of you, or for the whole family, set together in one ring. This design is a starting point for an anniversary ring that tells your story.",
      "Choose the stones, setting, and metal with personal guidance from our team in Lorain.",
    ],
    style: "Birthstone",
    card: "/images/rings/birthstone.png",
    photo: "/images/rings/birthstone.png",
  },
  {
    slug: "colored-gemstone",
    name: "Colored gemstone",
    text: "A rich splash of color for the years ahead.",
    title: ["Colored Gemstone Anniversary", "Ring Collection"],
    caption: "Colored gemstone",
    details: [
      "A sapphire, ruby, emerald, or a color all your own takes center stage. This design is a starting point for an anniversary ring that tells your story.",
      "Choose the stone, setting, and metal with personal guidance from our team in Lorain.",
    ],
    style: "Colored gemstone",
    card: "/images/rings/colored-gemstone.png",
    photo: "/images/rings/colored-gemstone.png",
  },
  {
    slug: "two-tone",
    name: "Two-tone",
    text: "Two metals, joined as one.",
    title: ["Two-Tone Anniversary", "Ring Collection"],
    caption: "Two-tone",
    details: [
      "Two metals brought together in one band, a simple way to mark two lives joined. This two-tone design is a starting point for an anniversary ring that tells your story.",
      "Choose the stone, setting, and metal with personal guidance from our team in Lorain.",
    ],
    style: "Two-tone",
    card: "/images/rings/two-tone.png",
    photo: "/images/rings/two-tone.png",
  },
];

import { catalogRings } from "./rings-catalog";
import { catalogEngagement } from "./engagement-catalog";
import { catalogNecklaces } from "./necklaces-catalog";
import { catalogBracelets } from "./bracelets-catalog";
import { catalogEarrings } from "./earrings-catalog";
import { mensBands, womensBands } from "./bands-catalog";
import { brandWatches, preOwnedRolex } from "./watches-catalog";
import { jewelryRepairServices, repairServices } from "./repair-catalog";

export type RingCollection = {
  /** Listing page; detail pages live underneath it. */
  base: string;
  /** "engagement ring", "anniversary ring": used in alt text and page titles. */
  noun: string;
  intro: string;
  allLabel: string;
  /** Line under the detail photo. */
  story: string;
  /** Heading beside "Design at a glance". */
  headline: [string, string];
  rings: Ring[];
  /** Detail page wording for this kind of jewelry (defaults are for rings). */
  options?: {
    stoneButton: string;
    sizeName: string;
    sizes: string[];
    sizeGuide?: { label: string; href: string };
    /** Figma Quote Flow "Make this design yours" copy and info rows. */
    yours: string;
    stoneLabel: string;
    stoneNote: string;
    sizeNote: string;
  };
  /** Wording for collections that aren't custom jewelry (the watch pages); see ringCopy for the defaults. */
  copy?: Partial<CollectionCopy>;
};

export type CollectionCopy = {
  /** Catalog heading and the word used for counts ("12 Styles Found", "Load More Styles"). */
  heading: string;
  unit: [singular: string, plural: string];
  /** Sort menu wording ("Style number: low to high") and card alt text ("…, style 1234"). */
  numberLabel: string;
  filterLabels: [metal: string, stone: string];
  /** false hides the Filter and Sort buttons (Clock & Watch Repair). */
  filterable: boolean;
  /** Detail page wording. */
  captionTag: string;
  disclaimer: string;
  yoursHeading: string;
  priceNote: string;
  styleLabel: string;
  metalLabel: string;
  metalNote: string;
  metals?: string[];
  followUp: string;
  glanceTitle: string;
  /** Rows after "Style" in the at-a-glance card; null keeps the jewelry rows. */
  glanceRows: [string, string][] | null;
  glanceNote: string;
  moreHeading: string;
  messageLabel: string;
  messagePlaceholder: string;
};

export const ringCopy: CollectionCopy = {
  heading: "Find your starting style.",
  unit: ["Style", "Styles"],
  numberLabel: "Style number",
  filterLabels: ["Metal tone", "Stone color"],
  filterable: true,
  captionTag: "Design inspiration",
  disclaimer: "Shown as design inspiration. Final stone, metal, and setting details are selected with our team.",
  yoursHeading: "Make this design yours",
  priceNote: "Pricing by quote",
  styleLabel: "Style",
  metalLabel: "Metal",
  metalNote: "White gold, yellow gold or rose gold",
  followUp: "Our team will follow up to discuss your design and pricing.",
  glanceTitle: "Design at a glance",
  glanceRows: null,
  glanceNote: "Images are for inspiration. Final details and pricing are confirmed during your consultation.",
  moreHeading: "A few more starting points.",
  messageLabel: "Tell us about your ideas",
  messagePlaceholder: "Stone, budget, timeline, or anything else",
};
export const copyOf = (c: RingCollection): CollectionCopy => ({ ...ringCopy, ...c.copy });

/* Watch pages: same layout, watch wording. */
const watchOptions = {
  stoneButton: "Ask about this watch",
  sizeName: "wrist size",
  sizes: ["6 in", "6.5 in", "7 in", "7.5 in", "8 in", "8.5 in"],
  yours: "Ask us about this watch’s condition, service history, box and papers. We can size the bracelet before you take it home.",
  stoneLabel: "Condition",
  stoneNote: "Inspected by our watch technician",
  sizeNote: "We size bracelets in store.",
};
const watchCopy: Partial<CollectionCopy> = {
  heading: "Find your next timepiece.",
  unit: ["Watch", "Watches"],
  numberLabel: "Stock number",
  filterLabels: ["Case metal", "Dial color"],
  yoursHeading: "Ask about this watch",
  metalNote: "As shown",
  metals: ["Stainless steel", "Yellow gold", "Steel and gold", "Other"],
  followUp: "Our team will follow up with availability and pricing.",
  glanceTitle: "Watch at a glance",
  glanceRows: [
    ["Condition", "Inspected by our watch technician"],
    ["Sizing", "Bracelet sized in store"],
    ["Service", "Clock & watch repair on site"],
  ],
  glanceNote: "Sample listing. Availability, condition and pricing are confirmed by our team.",
  moreHeading: "A few more watches.",
  messageLabel: "Anything we should know?",
  messagePlaceholder: "Box and papers, budget, trade-in, or anything else",
};

/* US ring sizes 3–13 in half sizes. */
const ringSizes = Array.from({ length: 21 }, (_, i) => String(3 + i / 2));
export const ringOptions = {
  stoneButton: "Choose your center stone with our team",
  sizeName: "ring size",
  sizes: ringSizes,
  sizeGuide: { label: "Ring size guide", href: "/ring-sizing" },
  yours: "Our jeweler will help you choose a center stone, metal and ring size. You don’t need to decide before asking for a quote.",
  stoneLabel: "Center Stone",
  stoneNote: "Discuss type, shape and size with our jeweler",
  sizeNote: "Not sure? We can help you find your fit.",
};

export const collections = {
  engagement: {
    base: "/engagement-rings",
    noun: "engagement ring",
    intro: "A selection of design inspiration from our workshop. Customize the stone, setting, and metal in a personal consultation.",
    allLabel: "Explore All Ring Styles",
    story: "Every love story is different. Your ring should be, too.",
    headline: ["A timeless beginning.", "A ring made personal."],
    rings: catalogEngagement,
  },
  anniversary: {
    base: "/jewelry/anniversary",
    noun: "anniversary ring",
    intro: "A selection of design inspiration. Customize the stones, setting, and metal in a personal consultation.",
    allLabel: "Explore All Anniversary Styles",
    story: "Every year together is different. Your ring should be, too.",
    headline: ["Years well spent.", "A ring to mark them."],
    rings: anniversaryRings,
  },
  rings: {
    base: "/rings",
    noun: "ring",
    intro: "A selection of custom designs from our workshop. Customize the stone, setting, and metal in a personal consultation.",
    allLabel: "Explore All Rings",
    story: "Every piece is different. Yours should be, too.",
    headline: ["One of a kind.", "Made for you."],
    rings: catalogRings,
  },
  necklaces: {
    base: "/necklaces",
    noun: "necklace",
    intro: "A selection of custom designs from our workshop. Customize the stones, setting, and metal in a personal consultation.",
    allLabel: "Explore All Necklaces",
    story: "Every piece is different. Yours should be, too.",
    headline: ["One of a kind.", "Made for you."],
    rings: catalogNecklaces,
    options: {
      stoneButton: "Choose your stones with our team",
      sizeName: "chain length",
      sizes: ["16 in", "18 in", "20 in", "22 in", "24 in"],
      yours: "Our jeweler will help you choose the stones, metal and chain length. You don’t need to decide before asking for a quote.",
      stoneLabel: "Stones",
      stoneNote: "Discuss type, shape and size with our jeweler",
      sizeNote: "Not sure? We can help you choose a length.",
    },
  },
  bracelets: {
    base: "/bracelets",
    noun: "bracelet",
    intro: "A selection of custom designs from our workshop. Customize the stones, setting, and metal in a personal consultation.",
    allLabel: "Explore All Bracelets",
    story: "Every piece is different. Yours should be, too.",
    headline: ["One of a kind.", "Made for you."],
    rings: catalogBracelets,
    options: {
      stoneButton: "Choose your stones with our team",
      sizeName: "wrist size",
      sizes: ["6 in", "6.5 in", "7 in", "7.5 in", "8 in", "8.5 in"],
      yours: "Our jeweler will help you choose the stones, metal and fit. You don’t need to decide before asking for a quote.",
      stoneLabel: "Stones",
      stoneNote: "Discuss type, shape and size with our jeweler",
      sizeNote: "Not sure? We can help you find your fit.",
    },
  },
  earrings: {
    base: "/earrings",
    noun: "earrings",
    intro: "A selection of custom designs from our workshop. Customize the stones, setting, and metal in a personal consultation.",
    allLabel: "Explore All Earrings",
    story: "Every piece is different. Yours should be, too.",
    headline: ["One of a kind.", "Made for you."],
    rings: catalogEarrings,
    options: {
      stoneButton: "Choose your stones with our team",
      sizeName: "earring back",
      sizes: ["Push back", "Screw back", "Lever back"],
      yours: "Our jeweler will help you choose the stones, metal and earring backs. You don’t need to decide before asking for a quote.",
      stoneLabel: "Stones",
      stoneNote: "Discuss type, shape and size with our jeweler",
      sizeNote: "Push back, screw back or lever back.",
    },
  },
  mensBands: {
    base: "/mens-wedding-bands",
    noun: "wedding band",
    intro: "A selection of design inspiration. Customize the metal, width, and finish in a personal consultation.",
    allLabel: "Explore All Wedding Bands",
    story: "Every commitment is different. Your band should be, too.",
    headline: ["Made for every day.", "Made to last."],
    rings: mensBands,
    options: {
      stoneButton: "Choose your finish with our team",
      sizeName: "ring size",
      sizes: ringSizes,
      sizeGuide: { label: "Ring size guide", href: "/ring-sizing" },
      yours: "Our jeweler will help you choose the metal, width, finish and ring size. You don’t need to decide before asking for a quote.",
      stoneLabel: "Width & Finish",
      stoneNote: "Discuss width, profile and finish with our jeweler",
      sizeNote: "Not sure? We can help you find your fit.",
    },
  },
  womensBands: {
    base: "/womens-wedding-bands",
    noun: "bridal set",
    intro: "A selection of bridal sets and band designs from our workshop. Customize the stones, setting, and metal in a personal consultation.",
    allLabel: "Explore All Wedding Bands",
    story: "Every love story is different. Your band should be, too.",
    headline: ["A perfect match.", "Made for each other."],
    rings: womensBands,
    options: {
      ...ringOptions,
      yours: "Our jeweler will help you choose a band to match your engagement ring, plus the metal and ring size. You don’t need to decide before asking for a quote.",
    },
  },
  preOwnedRolex: {
    base: "/pre-owned-rolex",
    noun: "watch",
    intro: "We inventory a variety of pre-owned Rolex watches. Visit our Lorain store to see them in person, or ask about a specific model.",
    allLabel: "Explore All Pre-Owned Rolex",
    story: "Every Rolex has a story. Yours starts here.",
    headline: ["Built to last.", "Ready for its next chapter."],
    rings: preOwnedRolex,
    options: watchOptions,
    copy: { ...watchCopy, captionTag: "Pre-owned", disclaimer: "Sample listing. Ask our team about current pre-owned Rolex inventory, condition, and pricing." },
  },
  brandWatches: {
    base: "/general-brand-list",
    noun: "watch",
    intro: "We inventory a variety of watches. We’re working to get more of our products online, so check back soon or contact us about a specific brand.",
    allLabel: "Explore All Watch Brands",
    story: "Every watch keeps a story. Find yours.",
    headline: ["Fine watches,", "chosen with care."],
    rings: brandWatches,
    options: watchOptions,
    copy: { ...watchCopy, captionTag: "Watch brands", disclaimer: "Sample listing. Ask our team about current watch inventory, condition, and pricing." },
  },
  repair: {
    base: "/clock-watch-repair",
    noun: "repair",
    intro: "We repair a variety of clocks and watches, from a quick battery change to a full overhaul. Bring yours in for a free estimate.",
    allLabel: "Explore All Repair Services",
    story: "Every timepiece keeps a story. We keep it running.",
    headline: ["Careful work,", "right here in Lorain."],
    rings: repairServices,
    options: {
      stoneButton: "Ask about this repair",
      sizeName: "turnaround",
      sizes: ["Standard", "As soon as possible"],
      yours: "Tell us about your watch or clock and what it needs. Our technician will give you a free estimate before any work begins.",
      stoneLabel: "Estimate",
      stoneNote: "Free, before any work begins",
      sizeNote: "Many watch repairs are done while you wait.",
    },
    copy: {
      heading: "Find the right repair.",
      unit: ["Service", "Services"],
      numberLabel: "",
      filterable: false,
      captionTag: "In our Lorain store",
      disclaimer: "Photos are examples. Your technician will confirm what your watch or clock needs, the price, and timing.",
      yoursHeading: "Request a repair estimate",
      priceNote: "Free estimate",
      styleLabel: "Service",
      metalLabel: "Item",
      metalNote: "Watches, pocket watches and clocks",
      metals: ["Wristwatch", "Pocket watch", "Wall clock", "Mantel clock", "Grandfather clock", "Other"],
      followUp: "Our team will follow up with an estimate and timing.",
      glanceTitle: "Repair at a glance",
      glanceRows: [
        ["Estimate", "Free, before any work begins"],
        ["Where", "In our Lorain store"],
        ["Timing", "Many watch repairs while you wait"],
      ],
      glanceNote: "Pricing and timing depend on the piece and are confirmed after an inspection.",
      moreHeading: "More repair services.",
      messageLabel: "What does it need?",
      messagePlaceholder: "Brand, what’s wrong, when you need it back",
    },
  },
  jewelryRepair: {
    base: "/jewelry-repair",
    noun: "repair",
    intro: "From ring sizing to pearl restringing, our jewelers repair and restore all kinds of jewelry. Bring yours in for a free estimate.",
    allLabel: "Explore All Repair Services",
    story: "Every piece carries a memory. We help it last.",
    headline: ["Careful work,", "right here in Lorain."],
    rings: jewelryRepairServices,
    options: {
      stoneButton: "Ask about this repair",
      sizeName: "turnaround",
      sizes: ["Standard", "As soon as possible"],
      yours: "Tell us about your jewelry and what it needs. Our jeweler will give you a free estimate before any work begins.",
      stoneLabel: "Estimate",
      stoneNote: "Free, before any work begins",
      sizeNote: "Many repairs are done in a few days.",
    },
    copy: {
      heading: "Find the right repair.",
      unit: ["Service", "Services"],
      numberLabel: "",
      filterable: false,
      captionTag: "In our Lorain store",
      disclaimer: "Photos are examples. Your jeweler will confirm what your piece needs, the price, and timing.",
      yoursHeading: "Request a repair estimate",
      priceNote: "Free estimate",
      styleLabel: "Service",
      metalLabel: "Item",
      metalNote: "Rings, necklaces, bracelets and earrings",
      metals: ["Ring", "Necklace or chain", "Pendant", "Bracelet", "Earrings", "Other"],
      followUp: "Our team will follow up with an estimate and timing.",
      glanceTitle: "Repair at a glance",
      glanceRows: [
        ["Estimate", "Free, before any work begins"],
        ["Where", "In our Lorain workshop"],
        ["Metals", "Gold, platinum and silver"],
      ],
      glanceNote: "Pricing and timing depend on the piece and are confirmed after an inspection.",
      moreHeading: "More repair services.",
      messageLabel: "What does it need?",
      messagePlaceholder: "What’s wrong, the metal, when you need it back",
    },
  },
} satisfies Record<string, RingCollection>;

/** Alt text for a ring photo, without doubling "ring" when the name already ends with it. */
export const ringAlt = (r: Ring, c: RingCollection) => (c.noun === "repair" || /\b(ring|necklace|pendant|band|bracelet|bangle|cuff|earrings|studs?|watch)$/i.test(r.name) ? r.name : `${r.name} ${c.noun}`);

export const ringHref = (c: RingCollection, slug: string) => `${c.base}/${slug}`;
export const findRing = (c: RingCollection, slug: string) => c.rings.find((r) => r.slug === slug);
