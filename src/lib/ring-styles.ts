/** Starting styles for the Personalized Ring Design section and the Design Your Ring panel. */
export type RingStyle = { name: string; slug: string; w?: number; h?: number };

/* Image sizes follow the Figma cards (230×100 by default). */
export const ringStyles: RingStyle[] = [
  { name: "Halo", slug: "halo" },
  { name: "Bridal Set", slug: "bridal-set" },
  { name: "Colored Gemstone", slug: "colored-gemstone" },
  { name: "Cushion Halo", slug: "cushion-halo", w: 150, h: 72 },
  { name: "Birthstone", slug: "birthstone" },
  { name: "Toi et Moi", slug: "toi-et-moi" },
  { name: "Solitaire", slug: "solitaire", w: 133, h: 63 },
  { name: "Bypass", slug: "bypass" },
  { name: "Three-Stone", slug: "three-stone" },
  { name: "Two-Tone", slug: "two-tone" },
  { name: "Oval Halo", slug: "oval-halo" },
  { name: "East-West Emerald", slug: "east-west-emerald" },
];

export const ringImage = (slug: string) => `/images/rings/${slug}.png`;

export const centerStones = ["Diamond", "Lab Diamond", "Sapphire", "Ruby", "Emerald", "Not sure yet"] as const;
export const metals = ["White Gold", "Yellow Gold", "Rose Gold", "Platinum", "Not sure yet"] as const;
export const budgets = ["Not sure yet", "Under $1,000", "$1,000 – $2,500", "$2,500 – $5,000", "$5,000 – $10,000", "$10,000+"] as const;
export const meetTimes = ["Morning", "Afternoon", "Late afternoon"] as const;
