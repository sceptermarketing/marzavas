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

export const engagementRings: Ring[] = [
  {
    slug: "two-tone-solitaire",
    name: "Two-tone solitaire",
    text: "A delicate contrast, a distinctive detail.",
    title: ["Two-Tone Solitaire", "Engagement Ring Collection"],
    caption: "Two-tone solitaire",
    details: [
      "Two metals meet around a single center stone. This two-tone solitaire is a starting point for a ring that reflects your own love story.",
      "Choose the stone, setting, and metal with personal guidance from our team in Lorain.",
    ],
    style: "Solitaire, two-tone",
    card: "/images/engagement/two-tone-solitaire.jpg",
    photo: "/images/engagement/two-tone-solitaire-lg.jpg",
  },
  {
    slug: "vintage-inspired-pave",
    name: "Vintage-inspired pavé",
    text: "Intricate detail with a timeless feel.",
    title: ["Vintage-Inspired Pavé", "Engagement Ring Collection"],
    caption: "Vintage-inspired pavé",
    details: [
      "Rows of pavé and an heirloom-style band give the center stone a timeless frame. This design is a starting point for a ring that reflects your own love story.",
      "Choose the stone, setting, and metal with personal guidance from our team in Lorain.",
    ],
    style: "Pavé, vintage-inspired",
    card: "/images/engagement/vintage-pave.jpg",
    photo: "/images/engagement/vintage-pave-lg.jpg",
  },
  {
    slug: "two-tone-pave",
    name: "Two-tone pavé",
    text: "Two tones meet a little extra brilliance.",
    title: ["Two-Tone Pavé", "Engagement Ring Collection"],
    caption: "Two-tone pavé",
    details: [
      "Warm and bright metals meet with a band of pavé for a little extra brilliance. This design is a starting point for a ring that reflects your own love story.",
      "Choose the stone, setting, and metal with personal guidance from our team in Lorain.",
    ],
    style: "Pavé, two-tone",
    card: "/images/engagement/two-tone-pave.jpg",
    photo: "/images/engagement/two-tone-pave-lg.jpg",
  },
  {
    slug: "classic-solitaire",
    name: "Classic solitaire",
    text: "A simple setting. An unmistakable spark.",
    title: ["Timeless Classic Solitaire", "Engagement Ring Collection"],
    caption: "Classic solitaire",
    details: [
      "Clean lines let the center stone take the spotlight. This classic solitaire is a starting point for a ring that reflects your own love story.",
      "Choose the stone, setting, and metal with personal guidance from our team in Lorain.",
    ],
    style: "Solitaire",
    card: "/images/engagement/classic-solitaire.jpg",
    photo: "/images/engagement/classic-solitaire-lg.jpg",
  },
];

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
import { catalogNecklaces } from "./necklaces-catalog";
import { catalogBracelets } from "./bracelets-catalog";
import { catalogEarrings } from "./earrings-catalog";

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
  };
};

/* US ring sizes 3–13 in half sizes. */
const ringSizes = Array.from({ length: 21 }, (_, i) => String(3 + i / 2));
export const ringOptions = {
  stoneButton: "Choose your center stone with our team",
  sizeName: "ring size",
  sizes: ringSizes,
  sizeGuide: { label: "Ring size guide", href: "/ring-sizing" },
};

export const collections = {
  engagement: {
    base: "/wedding/engagement-rings",
    noun: "engagement ring",
    intro: "A selection of design inspiration. Customize the stone, setting, and metal in a personal consultation.",
    allLabel: "Explore All Ring Styles",
    story: "Every love story is different. Your ring should be, too.",
    headline: ["A timeless beginning.", "A ring made personal."],
    rings: engagementRings,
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
    },
  },
} satisfies Record<string, RingCollection>;

/** Alt text for a ring photo, without doubling "ring" when the name already ends with it. */
export const ringAlt = (r: Ring, c: RingCollection) => (/\b(ring|necklace|pendant|band|bracelet|bangle|cuff|earrings|studs?)$/i.test(r.name) ? r.name : `${r.name} ${c.noun}`);

export const ringHref = (c: RingCollection, slug: string) => `${c.base}/${slug}`;
export const findRing = (c: RingCollection, slug: string) => c.rings.find((r) => r.slug === slug);
