import { buildCatalog, type CatalogEntry } from "./catalog";

/** Necklaces page: custom necklace and pendant designs from marzavasandsonjewelers.com/necklaces (live-site order). */
const entries: CatalogEntry[] = [
  ["0113", "Light blue gemstone statement necklace", "White", "Blue", ["0113c", "0113d", "0113a"]],
  ["23188", "Red gemstone halo cross pendant", "White", "Red", ["23188b"]],
  ["9961", "Three-petal red gemstone pendant", "White", "Red", ["9961ba"]],
  ["9339", "Diamond circle pendant", "Yellow", "Diamond", ["9339a"]],
  ["9176", "Blue gemstone and diamond cluster necklace", "White", "Blue", ["9176c", "9176b"]],
  ["9163", "Open square gemstone pendant", "White", "Multicolor", ["9163a"]],
  ["9120", "Orbit gemstone pendant", "Two-tone", "Red", ["9120da", "9120bb"]],
  ["9050", "Pink gemstone and diamond pendant", "Two-tone", "Pink", ["9050e", "9050c", "9050b"]],
  ["9044", "Yellow gemstone drop pendant", "White", "Yellow & brown", ["9044a"]],
  ["8897", "Gold cross pendant", "Yellow", "Other", ["8897a"]],
  ["8707", "Diamond turtle pair necklace", "White", "Diamond", ["8707e", "8707d"]],
  ["8696", "Diamond teardrop pendant", "White", "Diamond", ["8696c"]],
  ["8454", "Diamond ribbon pendant", "Rose", "Diamond", ["8454e"]],
  ["8424", "Diamond bar drop pendant", "White", "Diamond", ["8424b", "8424a"]],
  ["8353", "Diamond bar slide necklace", "White", "Diamond", ["8353a"]],
  ["7540", "Green emerald-cut pendant", "Yellow", "Green", ["7540a"]],
  ["684", "Martini glass charm pendant", "White", "Other", ["684a"]],
  ["0468", "Diamond cross pendant", "Yellow", "Diamond", ["0468e", "0468c", "0468a"]],
  ["0385", "Gold nameplate necklace", "Yellow", "Other", ["0385a"]],
  ["0372", "Green gemstone triangle pendant", "White", "Green", ["0372e", "0372c"]],
  ["307", "Blue marquise drop pendant", "White", "Blue", ["307b"]],
  ["304", "Pink and diamond halo pendant", "White", "Pink", ["304e", "304d", "304ce", "304ca", "304b"]],
  ["289", "Twisted gold gemstone pendant", "Yellow", "Yellow & brown", ["289e"]],
  ["254", "Turquoise bead necklace", "Yellow", "Blue", ["254c"]],
  ["227", "Caged gemstone cross pendant", "White", "Blue", ["227d", "227a"]],
  ["189", "Pink trillion pendant", "White", "Pink", ["189a"]],
  ["181", "Diamond snowflake pendant", "White", "Diamond", ["181b"]],
  ["126", "Pearl and diamond pendant", "White", "Other", ["126a", "126b"]],
  ["076", "Blue briolette and diamond pendant", "Yellow", "Blue", ["076a"]],
];

export const catalogNecklaces = buildCatalog(entries, "necklaces-catalog");
