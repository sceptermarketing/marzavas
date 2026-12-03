import { titleCase, twoLines, type CatalogRing } from "./catalog";

/**
 * Clock & Watch Repair page. The live site only says "We repair a variety of clocks and watches",
 * so these service cards use free Unsplash photos (public/images/repair, plus watch photos from
 * public/images/watches).
 */
type Service = [slug: string, name: string, kind: string, line: string, detail: string, image: string];

const services: Service[] = [
  ["watch-battery-replacement", "Watch battery replacement", "Watch repair", "Most batteries while you wait", "A fresh battery, a new case gasket where needed and a quick check that the watch keeps time before it goes back on your wrist.", "watches/exhibition-caseback"],
  ["mechanical-watch-overhaul", "Mechanical watch overhaul", "Watch repair", "Full service for automatic and manual watches", "The movement is taken apart, cleaned, oiled, reassembled and regulated, so your mechanical watch runs the way it should.", "repair/watch-overhaul"],
  ["bracelet-sizing", "Bracelet sizing", "Watch repair", "Links added or removed for a perfect fit", "We add or remove links and adjust the clasp so your watch sits comfortably, usually while you wait.", "watches/submariner-black"],
  ["watch-strap-replacement", "Watch strap replacement", "Watch repair", "Leather, rubber and metal straps", "Choose a new leather, rubber or metal strap and we will fit it to your watch with the right spring bars.", "watches/leather-chronograph"],
  ["crystal-replacement", "Crystal replacement", "Watch repair", "Scratched or cracked crystals replaced", "A scratched, chipped or cracked crystal is replaced with a new one cut to fit your watch case.", "watches/oyster-perpetual"],
  ["water-resistance-testing", "Water resistance testing", "Watch repair", "Seals checked and pressure tested", "We check the crown, caseback and crystal seals and pressure test the case, so your watch is ready for the water.", "watches/omega-seamaster-300"],
  ["pocket-watch-repair", "Pocket watch repair", "Watch repair", "Heirloom pocket watches brought back to life", "From a broken mainspring to a missing crystal, we repair and service pocket watches so they can be carried again.", "repair/pocket-watch"],
  ["grandfather-clock-service", "Grandfather clock service", "Clock repair", "Cleaning, oiling and adjustment", "We clean, oil and adjust grandfather clock movements, and set the beat so your clock runs and chimes evenly.", "repair/grandfather-clock"],
  ["wall-clock-repair", "Wall clock repair", "Clock repair", "Pendulum and regulator clocks", "Pendulum, regulator and schoolhouse clocks repaired and regulated, from worn bushings to broken suspension springs.", "repair/wall-clock"],
  ["mantel-clock-repair", "Mantel clock repair", "Clock repair", "Chiming and striking clocks", "Mantel and shelf clocks repaired, cleaned and adjusted so they keep time and chime on the hour.", "repair/mantel-clock"],
  ["antique-clock-restoration", "Antique clock restoration", "Clock repair", "Careful work on family heirlooms", "Antique clocks are handled with care, with original parts kept wherever possible and repairs made to last.", "repair/antique-clock"],
  ["clock-movement-repair", "Clock movement repair", "Clock repair", "Gears, springs and bushings", "Worn gears, broken springs and loose bushings repaired or replaced to bring a clock movement back to life.", "repair/clock-movement"],
];

function buildServices(list: Service[], page: string, estimate: string): CatalogRing[] {
  return list.map(([slug, name, kind, line, detail, image], i) => ({
    slug,
    code: String(i + 1),
    number: i + 1,
    metal: "Steel",
    stone: "Other",
    name,
    text: line,
    title: twoLines(titleCase(name)),
    caption: kind,
    details: [detail, estimate],
    style: titleCase(name),
    card: `/images/${image}.jpg`,
    photo: `/images/${image}.jpg`,
    metaTitle: `${titleCase(name)}, ${page}`,
  }));
}

export const repairServices = buildServices(
  services,
  "Clock & Watch Repair",
  "Bring it in to our Lorain store for a free estimate. Our technician will tell you what it needs before any work begins.",
);

/**
 * Jewelry Repair page. The live site only says it is "working to get more of our products and services
 * online", so the cards use the live site's repair and design photos, our own catalog renders, and two
 * free Unsplash photos (pearls, polishing).
 */
const jewelry: Service[] = [
  ["ring-sizing", "Ring sizing", "Ring repair", "Made larger or smaller for a perfect fit", "We size rings up or down in gold, platinum and silver, keeping the shank strong and the stones secure.", "engagement-catalog/0017b"],
  ["prong-retipping", "Prong retipping and repair", "Ring repair", "Worn prongs rebuilt to protect your stones", "Worn or bent prongs are rebuilt or replaced, so your diamond or gemstone stays safely in place.", "rings-catalog/0353a"],
  ["stone-replacement", "Stone setting and replacement", "Ring repair", "Lost or chipped stones replaced", "We match and set a replacement for a lost or chipped stone, or reset a loose one, in rings, pendants and earrings.", "rings-catalog/0375a"],
  ["chain-repair", "Chain repair and soldering", "Necklace repair", "Broken links soldered like new", "Broken chains are laser or torch soldered so the repair is strong and almost invisible.", "necklaces-catalog/0113a"],
  ["clasp-replacement", "Clasp replacement", "Bracelet repair", "Secure new clasps for chains and bracelets", "A worn or broken clasp is replaced with a secure new one to match your chain or bracelet.", "bracelets-catalog/0511c"],
  ["pearl-restringing", "Pearl restringing", "Necklace repair", "Knotted between every pearl", "Pearls are restrung on new silk with a knot between each one, so a break never means a lost pearl.", "jewelry-repair/pearls"],
  ["cleaning-polishing", "Cleaning and polishing", "Jewelry care", "Professional clean, polish and inspection", "Ultrasonic and steam cleaning, a professional polish and a close look at settings and clasps.", "jewelry-repair/cleaning"],
  ["rhodium-plating", "Rhodium plating", "Ring repair", "Bright white finish restored", "White gold is replated with rhodium to bring back its bright white shine.", "engagement-catalog/0017a"],
  ["earring-repair", "Earring repair", "Earring repair", "Posts, backs and settings", "Bent or broken posts, worn backs and loose settings repaired so your earrings are secure again.", "earrings-catalog/0156a"],
  ["bracelet-repair", "Bracelet and bangle repair", "Bracelet repair", "Dents, hinges and links", "Dented bangles reshaped, hinges and links repaired, and safety chains added to bracelets.", "bracelets-catalog/870b"],
  ["pendant-repair", "Pendant repair", "Necklace repair", "Bails, settings and stones", "Worn bails replaced and loose stones reset, so your pendant hangs and sparkles the way it should.", "necklaces-catalog/9050b"],
  ["heirloom-redesign", "Heirloom redesign", "Custom design", "Old jewelry made new again", "Bring in an heirloom and we will design a new piece around its stones and metal, made in our Lorain workshop.", "jewelry-repair/redesign"],
];

export const jewelryRepairServices = buildServices(
  jewelry,
  "Jewelry Repair",
  "Bring it in to our Lorain store for a free estimate. Our jeweler will tell you what it needs before any work begins.",
);
