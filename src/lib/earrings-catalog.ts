import { buildCatalog, type CatalogEntry } from "./catalog";

/** Earrings page: custom earring designs from marzavasandsonjewelers.com/earrings (one design so far). */
const entries: CatalogEntry[] = [["0156", "Diamond halo stud earrings", "White", "Diamond", ["0156a"]]];

export const catalogEarrings = buildCatalog(entries, "earrings-catalog");
