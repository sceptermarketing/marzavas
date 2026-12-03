/**
 * Business details, menus and footer links — the single source of truth.
 * Facts here come from the Figma design; anything marked TODO needs the client's confirmation.
 */

export const site = {
  name: "Marzavas & Son Jewelers",
  shortName: "Marzavas",
  tagline: "Family Owned. Lorain Rooted. Since 1957.",
  description:
    "Family-owned jewelers in Lorain, Ohio since 1957. Custom jewelry design, engagement rings, wedding bands, fine jewelry, jewelry repair, and clock & watch repair.",
  founded: 1957,
  phone: "(440) 244-0426",
  phoneHref: "tel:+14402440426",
  address: {
    street: "800 Broadway Ave",
    city: "Lorain",
    region: "OH",
    postalCode: "44052",
    country: "US",
  },
  mapsUrl: "https://maps.google.com/?q=800+Broadway+Ave,+Lorain,+OH+44052",
  // The business's Google listing ("Marzavas and sons"), opened on its Reviews tab.
  reviewsUrl:
    "https://www.google.com/maps/place/Marzavas+and+sons/@41.4639434,-82.1738357,17z/data=!4m8!3m7!1s0x88309d02d84d887d:0xe9690bdf48320ea4!8m2!3d41.4639434!4d-82.1738357!9m1!1b1!16s%2Fg%2F11cn5mvg4m?hl=en-US",
  /** Google listing name and pin, used to look the place up for reviews. */
  googlePlace: { name: "Marzavas and sons", lat: 41.4639434, lng: -82.1738357 },
  hours: [
    { days: "Mon – Fri", schema: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00", label: "09:00am – 05:00pm" },
    { days: "Sat", schema: ["Saturday"], opens: "09:00", closes: "16:00", label: "09:00am – 04:00pm" },
  ],
  // TODO: replace with the client's real profiles.
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/Marzavas-Sons-Jewelers-140391925997449/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Pinterest", href: "https://www.pinterest.com/" },
  ],
} as const;

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

export type NavLink = { label: string; href: string; description?: string };
/** A dropdown panel (Figma "Nav" 2043:9413): intro column, link groups, and an editorial card. */
export type NavPanel = {
  title: string;
  intro: string;
  overview?: NavLink;
  groups: { title: string; links: NavLink[] }[];
  feature:
    | { kind: "image"; image: string; alt: string; title?: string; link?: NavLink; tall?: boolean }
    | { kind: "card"; eyebrow: string; title: string; text: string; link: NavLink };
};
export type NavItem = NavLink & { panel?: NavPanel };

const exploreCustom: NavLink = { label: "Explore Custom Jewelry", href: "/custom-jewelry" };

/** Main navigation. Items with a panel open a dropdown. */
export const mainNav: NavItem[] = [
  { label: "Custom Jewelry", href: "/custom-jewelry" },
  {
    label: "Wedding",
    href: "/wedding",
    panel: {
      title: "Wedding & Engagement",
      intro: "Find the ring for your next chapter.",
      overview: { label: "Explore Wedding & Engagement", href: "/wedding" },
      groups: [
        {
          title: "Bridal",
          links: [
            { label: "Engagement Rings", href: "/engagement-rings" },
            { label: "Women’s Wedding Bands", href: "/wedding/womens-wedding-bands" },
            { label: "Men’s Wedding Bands", href: "/wedding/mens-wedding-bands" },
          ],
        },
        { title: "Milestones", links: [{ label: "Anniversary", href: "/jewelry/anniversary" }] },
      ],
      feature: { kind: "image", image: "/images/nav/wedding.jpg", alt: "Hands with a diamond engagement ring", title: "Make it yours", link: exploreCustom },
    },
  },
  {
    label: "Jewelry",
    href: "/jewelry",
    panel: {
      title: "Fine Jewelry",
      intro: "Explore the collection by piece.",
      overview: { label: "Explore All Jewelry", href: "/jewelry" },
      groups: [
        {
          title: "Shop by Piece",
          links: [
            { label: "Rings", href: "/rings" },
            { label: "Necklaces", href: "/necklaces" },
            { label: "Bracelets", href: "/bracelets" },
            { label: "Earrings", href: "/earrings" },
          ],
        },
      ],
      feature: { kind: "image", image: "/images/nav/jewelry.jpg", alt: "Layered gold necklaces", title: "A piece with your story", link: exploreCustom },
    },
  },
  {
    label: "Watches",
    href: "/watches",
    panel: {
      title: "Watches",
      intro: "Explore pre-owned Rolex and other watch brands.",
      overview: { label: "Explore All Watches", href: "/watches" },
      groups: [
        {
          title: "Explore Watches",
          links: [
            { label: "Pre-Owned Rolex", href: "/watches/pre-owned-rolex" },
            { label: "Watch Brands", href: "/watches/brands" },
          ],
        },
        { title: "Watch Care", links: [{ label: "Clock & Watch Repair", href: "/services/clock-watch-repair" }] },
      ],
      feature: {
        kind: "card",
        eyebrow: "Local Watch Expertise",
        title: "Looking for a specific watch?",
        text: "Ask our Lorain team about current availability.",
        link: { label: "Ask About Availability", href: "/contact" },
      },
    },
  },
  {
    label: "Services",
    href: "/services",
    panel: {
      title: "Jewelry & Watch Services",
      intro: "Design something new or care for what you own.",
      overview: { label: "Explore All Services", href: "/services" },
      groups: [
        {
          title: "Repair",
          links: [
            { label: "Jewelry Repair", href: "/services/jewelry-repair" },
            { label: "Clock & Watch Repair", href: "/services/clock-watch-repair" },
          ],
        },
        { title: "Design", links: [{ label: "Custom Jewelry Design", href: "/custom-jewelry" }] },
      ],
      feature: { kind: "image", image: "/images/nav/services.jpg", alt: "Loose diamond on a jeweler’s bench", title: "Have a piece in mind?", link: { label: "Contact Us", href: "/contact" } },
    },
  },
  {
    label: "Our Story",
    href: "/our-story",
    panel: {
      title: "Our Story",
      intro: "Family owned in Lorain since 1957.",
      groups: [
        {
          title: "Get to Know Us",
          links: [
            { label: "About Us", href: "/our-story" },
            { label: "Our History", href: "/history" },
            { label: "Testimonials", href: "/testimonials" },
          ],
        },
      ],
      feature: { kind: "image", image: "/images/nav/our-story.jpg", alt: "The original Swiss American Jewelers storefront", tall: true },
    },
  },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "Engagement Rings", href: "/engagement-rings" },
      { label: "Wedding Bands", href: "/wedding/wedding-bands" },
      { label: "Fine Jewelry", href: "/jewelry" },
      { label: "Custom Designs", href: "/custom-jewelry" },
      { label: "Collections", href: "/collections" },
      { label: "Gifts", href: "/jewelry/gifts" },
    ],
  },
  {
    title: "Navigation",
    links: [...mainNav.map(({ label, href }) => ({ label, href })), { label: "Contact", href: "/contact" }],
  },
  {
    title: "Services",
    links: [
      { label: "Custom Jewelry Design", href: "/custom-jewelry" },
      { label: "Jewelry Repair", href: "/services/jewelry-repair" },
      { label: "Clock & Watch Repair", href: "/services/clock-watch-repair" },
    ],
  },
  {
    title: "Customer Care",
    links: [
      { label: "FAQs", href: "/faqs" },
      { label: "Ring Sizing", href: "/ring-sizing" },
      { label: "Jewelry Care", href: "/jewelry-care" },
      { label: "Shipping & Returns", href: "/shipping-returns" },
      { label: "Financing", href: "/financing" },
      { label: "Appointments", href: "/appointments" },
    ],
  },
];
