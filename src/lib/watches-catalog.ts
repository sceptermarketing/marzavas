import { titleCase, twoLines, type CatalogRing, type MetalTone, type StoneColor } from "./catalog";

/**
 * Watch pages (Pre-Owned Rolex, General Brand List). The live site has no watch listings yet
 * ("We're working to get more of our products online"), so these are sample listings with
 * free Unsplash photos (public/images/watches), cropped to the product photo ratio.
 */
type Watch = [slug: string, name: string, metal: MetalTone, dial: StoneColor, line: string, image: string];

const metalWords: Partial<Record<MetalTone, string>> = { Steel: "Stainless steel", Gold: "Yellow gold", "Two-tone": "Steel and gold" };
const dialWords: Partial<Record<StoneColor, string>> = {
  Black: "black dial",
  Blue: "blue dial",
  Gray: "gray dial",
  "Silver & white": "silver dial",
  Gold: "champagne dial",
  Other: "exhibition caseback",
};

function build(list: Watch[], start: number, brand?: string, preOwned = false): CatalogRing[] {
  return list.map(([slug, name, metal, dial, line, image], i) => {
    const code = `W${start + i}`;
    const full = brand ? `${brand} ${name}` : name;
    return {
      slug,
      code,
      number: start + i,
      metal,
      stone: dial,
      name: full,
      text: `${metalWords[metal]} · ${dialWords[dial]}`,
      title: twoLines(titleCase(full)),
      caption: `Stock ${code}`,
      details: [
        line,
        preOwned
          ? "Every pre-owned watch is inspected by our watch technician before it goes on display, and we are happy to size the bracelet for you in store."
          : "Our watch technician checks every watch before it goes on display, and we are happy to size the bracelet or fit a new strap in store.",
      ],
      style: titleCase(full),
      card: `/images/watches/${image}.jpg`,
      photo: `/images/watches/${image}.jpg`,
      metaTitle: preOwned ? `Pre-Owned ${titleCase(full)}` : titleCase(full),
    };
  });
}

const rolex: Watch[] = [
  ["submariner-date-two-tone-blue", "Submariner Date 40, two-tone blue", "Two-tone", "Blue", "The classic dive watch in steel and yellow gold, with a blue dial and matching ceramic bezel.", "submariner-two-tone-blue"],
  ["day-date-diamond-bezel", "Day-Date 36 with diamond bezel", "Gold", "Black", "The President in yellow gold, with a diamond bezel, diamond hour markers and a black dial.", "day-date"],
  ["sea-dweller", "Sea-Dweller", "Steel", "Black", "A professional dive watch in stainless steel, with a helium escape valve and a black ceramic bezel.", "sea-dweller"],
  ["submariner-date-steel", "Submariner Date, stainless steel", "Steel", "Black", "The most recognized dive watch in the world, in stainless steel with a black dial and bezel.", "submariner-date-steel"],
  ["datejust-41-jubilee", "Datejust 41, Jubilee bracelet", "Steel", "Gray", "A fluted bezel, a slate gray dial and the five-piece Jubilee bracelet: the Datejust at its most classic.", "datejust-jubilee"],
  ["submariner-date-two-tone-black", "Submariner Date, two-tone black", "Two-tone", "Black", "Steel and yellow gold with a black dial and bezel, a dressier take on the Submariner.", "submariner-two-tone-black"],
  ["oyster-perpetual-date", "Oyster Perpetual Date", "Steel", "Gray", "A simple, everyday Rolex with an engine-turned bezel, a gray dial and an Oyster bracelet.", "oyster-perpetual"],
  ["submariner-date-41-blue", "Submariner Date 41, two-tone blue", "Two-tone", "Blue", "The current 41 mm Submariner in steel and gold, with a sunburst blue dial.", "submariner-blue-41"],
  ["submariner-black", "Submariner, black ceramic bezel", "Steel", "Black", "A modern Submariner in stainless steel, with a black ceramic bezel and a Glidelock clasp.", "submariner-black"],
  ["lady-datejust-two-tone", "Lady-Datejust, two-tone", "Two-tone", "Silver & white", "A smaller Datejust in steel and gold, an easy everyday watch with a dressy finish.", "lady-datejust"],
];

const brands: Watch[] = [
  ["omega-seamaster-diver-300m", "Omega Seamaster Diver 300M", "Steel", "Blue", "The wave-dial Seamaster in stainless steel, with a blue bezel and a date at 3 o’clock.", "omega-seamaster-300"],
  ["omega-seamaster-aqua-terra-gray", "Omega Seamaster Aqua Terra, gray", "Steel", "Gray", "A teak-pattern gray dial in a stainless steel case, a watch that goes from the office to the weekend.", "omega-aqua-terra-gray"],
  ["iwc-open-heart-automatic", "IWC open-heart automatic", "Steel", "Silver & white", "A silver dial with an open window onto the balance wheel, on a brown alligator-style strap.", "open-heart-automatic"],
  ["omega-speedmaster-chronograph", "Omega Speedmaster chronograph", "Steel", "Silver & white", "A three-register chronograph in stainless steel with a silver dial.", "omega-chronograph"],
  ["gold-octagonal-sports-watch", "Gold octagonal sports watch", "Gold", "Gold", "An octagonal bezel, a textured champagne dial and an integrated gold-tone bracelet.", "octagonal-gold"],
  ["vacheron-constantin-dress-watch", "Vacheron Constantin dress watch", "Steel", "Silver & white", "A slim Swiss dress watch with a silver dial, shown with its original box.", "swiss-dress-watch"],
  ["chronograph-leather-strap", "Chronograph on leather strap", "Steel", "Silver & white", "A silver-dial chronograph on a brown leather strap, a sporty watch that dresses up well.", "leather-chronograph"],
  ["omega-seamaster-aqua-terra-blue", "Omega Seamaster Aqua Terra, blue", "Steel", "Blue", "The Aqua Terra with a blue teak-pattern dial and a Master Chronometer movement.", "omega-aqua-terra-blue"],
  ["skeleton-pocket-watch", "Skeleton pocket watch", "Steel", "Silver & white", "An open-face pocket watch with a skeleton window onto the movement, on a matching chain.", "skeleton-pocket-watch"],
  ["steel-automatic-gray-dial", "Steel automatic, gray dial", "Steel", "Gray", "A clean stainless steel automatic with a gray dial and an integrated bracelet.", "steel-dress-watch"],
  ["automatic-exhibition-caseback", "Automatic with exhibition caseback", "Steel", "Other", "A mechanical watch with a sapphire caseback that shows the movement at work, on a tan leather strap.", "exhibition-caseback"],
];

export const preOwnedRolex = build(rolex, 101, "Rolex", true);
export const brandWatches = build(brands, 201);
