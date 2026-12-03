import type { CatalogRing, MetalTone, StoneColor } from "./catalog";
import { catalogEngagement } from "./engagement-catalog";

/**
 * Wedding bands. The live site has no band photos, so the men's bands come from the Figma
 * "Men's Wedding Bands" frame (2116:4267) and the women's page shows the live site's bridal sets.
 */
type Band = [slug: string, name: string, metal: MetalTone, stone: StoneColor, finish: string, image: string];

const mens: Band[] = [
  ["black-beveled", "Black beveled band", "Black", "No stones", "Black · Beveled edge", "black"],
  ["brushed-beveled", "Brushed beveled band", "White", "No stones", "White metal · Brushed finish", "silver"],
  ["classic-comfort-fit", "Classic comfort fit band", "Yellow", "No stones", "Yellow gold · High polish", "gold"],
  ["hammered-gold", "Hammered gold band", "Yellow", "No stones", "Yellow gold · Hammered finish", "hammered-gold"],
  ["yellow-gold-dome", "Yellow gold dome band", "Yellow", "No stones", "Yellow gold · Domed profile", "yellow-dome"],
  ["diamond-edge", "Diamond edge band", "White", "Diamond", "White metal · Pavé edge", "diamond-edge"],
  ["brushed-blue-baguette", "Brushed band with blue baguette", "White", "Blue", "White metal · Brushed finish", "brushed-blue-baguette"],
  ["hammered-platinum", "Hammered platinum band", "White", "No stones", "Platinum · Hammered finish", "hammered-platinum"],
  ["flat-comfort-fit", "Flat comfort fit band", "Yellow", "No stones", "Yellow gold · Flat profile", "yellow-flat"],
];

const titleCase = (s: string) => s.replace(/(^|\s)([a-z])/g, (_, p, c) => p + c.toUpperCase()).replace(/ With /g, " with ");

export const mensBands: CatalogRing[] = mens.map(([slug, name, metal, stone, finish, image], i) => {
  const words = titleCase(name).split(" ");
  const half = Math.ceil(words.length / 2);
  return {
    slug,
    code: String(i + 1),
    number: i + 1,
    metal,
    stone,
    name: name[0].toUpperCase() + name.slice(1),
    text: finish,
    title: [words.slice(0, half).join(" "), words.slice(half).join(" ")],
    caption: titleCase(name),
    details: [
      `A ${name} made to be worn every day. Choose the metal, width, and finish, and we will size it for a comfortable fit.`,
      "Choose the metal, width, and finish with personal guidance from our team in Lorain.",
    ],
    style: titleCase(name),
    card: `/images/bands/${image}.jpg`,
    photo: `/images/bands/${image}.jpg`,
    metaTitle: `${titleCase(name)}, Men's Wedding Band`,
  };
});

/* Bridal sets and band-ready designs from the live site's engagement catalog. */
const bridalCodes = ["15500", "0583", "274", "276", "0412", "8420", "9428", "9135", "460895", "6444", "9525", "0341"];
export const womensBands: CatalogRing[] = bridalCodes.map((code) => catalogEngagement.find((r) => r.code === code)!).filter(Boolean);
