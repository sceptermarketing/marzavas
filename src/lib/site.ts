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
  reviewsUrl: "https://www.google.com/maps/search/Marzavas+%26+Son+Jewelers+Lorain+OH",
  hours: [
    { days: "Mon – Fri", schema: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00", label: "09:00am – 05:00pm" },
    { days: "Sat", schema: ["Saturday"], opens: "09:00", closes: "16:00", label: "09:00am – 04:00pm" },
  ],
  // TODO: replace with the client's real profiles.
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Pinterest", href: "https://www.pinterest.com/" },
  ],
} as const;

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

export type NavLink = { label: string; href: string; description?: string };
export type NavItem = NavLink & { children?: NavLink[]; feature?: { image: string; title: string; href: string } };

/** Main navigation. Items with children open a dropdown. */
export const mainNav: NavItem[] = [
  { label: "Custom Jewelry", href: "/custom-jewelry" },
  {
    label: "Wedding",
    href: "/wedding",
    children: [
      { label: "Engagement Rings", href: "/wedding/engagement-rings" },
      { label: "Wedding Bands", href: "/wedding/wedding-bands" },
      { label: "Men’s Bands", href: "/wedding/mens-bands" },
      { label: "Bridal Sets", href: "/wedding/bridal-sets" },
      { label: "Design Your Ring", href: "/custom-jewelry#design-your-ring" },
    ],
    feature: { image: "/images/col-engagement.jpg", title: "Bridal, your way", href: "/wedding" },
  },
  {
    label: "Jewelry",
    href: "/jewelry",
    children: [
      { label: "Necklaces", href: "/jewelry/necklaces" },
      { label: "Bracelets", href: "/jewelry/bracelets" },
      { label: "Earrings", href: "/jewelry/earrings" },
      { label: "Rings", href: "/jewelry/rings" },
      { label: "Anniversary", href: "/jewelry/anniversary" },
      { label: "Gifts", href: "/jewelry/gifts" },
    ],
    feature: { image: "/images/col-necklaces.jpg", title: "Explore by collection", href: "/collections" },
  },
  {
    label: "Watches",
    href: "/watches",
    children: [
      { label: "Pre-Owned Rolex", href: "/watches/pre-owned-rolex" },
      { label: "Clock & Watch Repair", href: "/services/clock-watch-repair" },
    ],
    feature: { image: "/images/begin-unique.jpg", title: "Careful watch service", href: "/services/clock-watch-repair" },
  },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Custom Jewelry Design", href: "/custom-jewelry" },
      { label: "Jewelry Repair", href: "/services/jewelry-repair" },
      { label: "Clock & Watch Repair", href: "/services/clock-watch-repair" },
      { label: "Book an Appointment", href: "/appointments" },
    ],
    feature: { image: "/images/storefront.jpg", title: "Visit us in Lorain", href: "/contact" },
  },
  { label: "Our Story", href: "/our-story" },
  { label: "Contact", href: "/contact" },
];

export const footerColumns: { title: string; size: "sm" | "md"; links: NavLink[] }[] = [
  {
    title: "Shop",
    size: "sm",
    links: [
      { label: "Engagement Rings", href: "/wedding/engagement-rings" },
      { label: "Wedding Bands", href: "/wedding/wedding-bands" },
      { label: "Fine Jewelry", href: "/jewelry" },
      { label: "Custom Designs", href: "/custom-jewelry" },
      { label: "Collections", href: "/collections" },
      { label: "Gifts", href: "/jewelry/gifts" },
    ],
  },
  {
    title: "Navigation",
    size: "md",
    links: mainNav.map(({ label, href }) => ({ label, href })),
  },
  {
    title: "Services",
    size: "md",
    links: [
      { label: "Custom Jewelry Design", href: "/custom-jewelry" },
      { label: "Jewelry Repair", href: "/services/jewelry-repair" },
      { label: "Clock & Watch Repair", href: "/services/clock-watch-repair" },
    ],
  },
  {
    title: "Customer Care",
    size: "sm",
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
