/**
 * Engagement ring designs shown on /wedding/engagement-rings and their detail pages
 * (Figma "Classic solitaire — Product detail" 2026:18719 is the template; the other three follow it).
 */
export type EngagementRing = {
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
};

export const engagementRings: EngagementRing[] = [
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

export const ringHref = (slug: string) => `/wedding/engagement-rings/${slug}`;
export const findRing = (slug: string) => engagementRings.find((r) => r.slug === slug);
