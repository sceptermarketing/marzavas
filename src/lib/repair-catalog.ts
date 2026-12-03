import { titleCase, twoLines, type CatalogRing } from "./catalog";

/**
 * Clock & Watch Repair page. The live site only says "We repair a variety of clocks and watches",
 * so these service cards use free Unsplash photos (public/images/repair, plus watch photos from
 * public/images/watches).
 */
type Service = [slug: string, name: string, kind: "Watch" | "Clock", line: string, detail: string, image: string];

const services: Service[] = [
  ["watch-battery-replacement", "Watch battery replacement", "Watch", "Most batteries while you wait", "A fresh battery, a new case gasket where needed and a quick check that the watch keeps time before it goes back on your wrist.", "watches/exhibition-caseback"],
  ["mechanical-watch-overhaul", "Mechanical watch overhaul", "Watch", "Full service for automatic and manual watches", "The movement is taken apart, cleaned, oiled, reassembled and regulated, so your mechanical watch runs the way it should.", "repair/watch-overhaul"],
  ["bracelet-sizing", "Bracelet sizing", "Watch", "Links added or removed for a perfect fit", "We add or remove links and adjust the clasp so your watch sits comfortably, usually while you wait.", "watches/submariner-black"],
  ["watch-strap-replacement", "Watch strap replacement", "Watch", "Leather, rubber and metal straps", "Choose a new leather, rubber or metal strap and we will fit it to your watch with the right spring bars.", "watches/leather-chronograph"],
  ["crystal-replacement", "Crystal replacement", "Watch", "Scratched or cracked crystals replaced", "A scratched, chipped or cracked crystal is replaced with a new one cut to fit your watch case.", "watches/oyster-perpetual"],
  ["water-resistance-testing", "Water resistance testing", "Watch", "Seals checked and pressure tested", "We check the crown, caseback and crystal seals and pressure test the case, so your watch is ready for the water.", "watches/omega-seamaster-300"],
  ["pocket-watch-repair", "Pocket watch repair", "Watch", "Heirloom pocket watches brought back to life", "From a broken mainspring to a missing crystal, we repair and service pocket watches so they can be carried again.", "repair/pocket-watch"],
  ["grandfather-clock-service", "Grandfather clock service", "Clock", "Cleaning, oiling and adjustment", "We clean, oil and adjust grandfather clock movements, and set the beat so your clock runs and chimes evenly.", "repair/grandfather-clock"],
  ["wall-clock-repair", "Wall clock repair", "Clock", "Pendulum and regulator clocks", "Pendulum, regulator and schoolhouse clocks repaired and regulated, from worn bushings to broken suspension springs.", "repair/wall-clock"],
  ["mantel-clock-repair", "Mantel clock repair", "Clock", "Chiming and striking clocks", "Mantel and shelf clocks repaired, cleaned and adjusted so they keep time and chime on the hour.", "repair/mantel-clock"],
  ["antique-clock-restoration", "Antique clock restoration", "Clock", "Careful work on family heirlooms", "Antique clocks are handled with care, with original parts kept wherever possible and repairs made to last.", "repair/antique-clock"],
  ["clock-movement-repair", "Clock movement repair", "Clock", "Gears, springs and bushings", "Worn gears, broken springs and loose bushings repaired or replaced to bring a clock movement back to life.", "repair/clock-movement"],
];

export const repairServices: CatalogRing[] = services.map(([slug, name, kind, line, detail, image], i) => ({
  slug,
  code: String(i + 1),
  number: i + 1,
  metal: "Steel",
  stone: "Other",
  name,
  text: line,
  title: twoLines(titleCase(name)),
  caption: `${kind} repair`,
  details: [detail, "Bring it in to our Lorain store for a free estimate. Our technician will tell you what it needs before any work begins."],
  style: titleCase(name),
  card: `/images/${image}.jpg`,
  photo: `/images/${image}.jpg`,
  metaTitle: `${titleCase(name)}, Clock & Watch Repair`,
}));
