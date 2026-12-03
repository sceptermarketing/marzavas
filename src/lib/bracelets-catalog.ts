import { buildCatalog, type CatalogEntry } from "./catalog";

/**
 * Bracelets page: custom bracelet designs from marzavasandsonjewelers.com/bracelets (live-site order),
 * plus three bracelets that the live site lists on its Rings page (8454A, 7916A, 255A).
 */
const entries: CatalogEntry[] = [
  ["9500", "Two-tone link bracelet with diamonds", "Two-tone", "Diamond", ["9500-e", "9500-c", "9500-b", "9500-a"]],
  ["9149", "Engraved ID bracelet", "White", "Other", ["9149a"]],
  ["9119", "Multi-strand gemstone cuff", "Two-tone", "Multicolor", ["9119-b", "9119d"]],
  ["8454", "Hope bangle", "White", "Other", ["8454ba", "8454a"]],
  ["870", "Diamond pavé bangle", "White", "Diamond", ["870b", "870a"]],
  ["0728", "Black and diamond stacked bracelet", "White", "Diamond", ["0728-a"]],
  ["0511", "Rose gold pavé curb bracelet", "Rose", "Diamond", ["0511c", "0511e", "0511-e", "0511-d"]],
  ["0511B2", "Two-tone curb link bracelet", "Two-tone", "Other", ["0511b2-d", "0511b2-c", "0511b2-b"]],
  ["7916", "Diamond accent link bracelet", "White", "Diamond", ["7916a"]],
  ["255", "Shooting star gemstone bangle", "White", "Multicolor", ["255a"]],
];

export const catalogBracelets = buildCatalog(entries, "bracelets-catalog");
