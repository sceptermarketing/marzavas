import type { Ring } from "./ring-collections";

/**
 * Catalog pages (Rings, Necklaces…): custom designs from the live site, grouped by style number.
 * Photo files keep the live site's style codes; names, metal tones and stone colors were written
 * from the photos.
 */
export const metalTones = ["White", "Yellow", "Rose", "Two-tone", "Black", "Steel", "Gold"] as const;
export const stoneColors = ["Diamond", "Blue", "Green", "Red", "Pink", "Purple", "Yellow & brown", "Multicolor", "Other", "No stones", "Black", "Gray", "Silver & white", "Gold"] as const;
export type MetalTone = (typeof metalTones)[number];
export type StoneColor = (typeof stoneColors)[number];

export type CatalogRing = Ring & { number: number; code: string; metal: MetalTone; stone: StoneColor };

/** [style code, name, metal tone, stone color, photo files (first is the card photo)] */
export type CatalogEntry = [code: string, name: string, metal: MetalTone, stone: StoneColor, photos: string[]];

const metalWords: Record<MetalTone, string> = {
  White: "White metal",
  Yellow: "Yellow gold",
  Rose: "Rose gold",
  "Two-tone": "Two-tone",
  Black: "Black metal",
  Steel: "Stainless steel",
  Gold: "Gold",
};
const small = new Set(["and", "or", "of", "with", "the", "a", "in"]);
/** Title case that keeps short joining words lowercase ("Pink and Diamond Halo Pendant"). */
export const titleCase = (s: string) =>
  s
    .split(" ")
    .map((w, i) => (i > 0 && small.has(w) ? w : w.replace(/(^|-)([a-z])/g, (_, p, c) => p + c.toUpperCase())))
    .join(" ");
/** Split a name over two lines of similar length, like the Figma product title. */
export const twoLines = (s: string): [string, string] => {
  const words = s.split(" ");
  let best = 1;
  for (let i = 1; i < words.length; i++) {
    const diff = Math.abs(words.slice(0, i).join(" ").length - words.slice(i).join(" ").length);
    const bestDiff = Math.abs(words.slice(0, best).join(" ").length - words.slice(best).join(" ").length);
    if (diff < bestDiff) best = i;
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
};

export function buildCatalog(entries: CatalogEntry[], folder: string): CatalogRing[] {
  return entries.map(([code, name, metal, stone, photos]) => {
    const src = (p: string) => `/images/${folder}/${p}.jpg`;
    return {
      slug: `style-${code.toLowerCase()}`,
      code,
      number: Number(code.replace(/\D/g, "")),
      metal,
      stone,
      name: name[0].toUpperCase() + name.slice(1),
      text: `Style ${code} · ${metalWords[metal]}`,
      title: twoLines(titleCase(name)),
      caption: `Style ${code}`,
      details: [
        `A one-of-a-kind design from our Lorain workshop. This ${name} is a starting point: we can recreate it as shown or adjust it to make it entirely yours.`,
        "Choose the stones, setting, and metal with personal guidance from our team in Lorain.",
      ],
      style: titleCase(name),
      card: src(photos[0]),
      photo: src(photos[0]),
      gallery: photos.length > 1 ? photos.map(src) : undefined,
      metaTitle: `${titleCase(name)}, Style ${code}`,
    };
  });
}
