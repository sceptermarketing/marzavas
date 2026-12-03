import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Catalog pages live at the top level (/rings, /necklaces); keep the old /jewelry/… links working.
  async redirects() {
    return [
      { source: "/wedding/mens-wedding-bands", destination: "/mens-wedding-bands", permanent: true },
      { source: "/wedding/mens-bands", destination: "/mens-wedding-bands", permanent: true },
      { source: "/wedding/womens-wedding-bands", destination: "/womens-wedding-bands", permanent: true },
      { source: "/wedding/wedding-bands", destination: "/womens-wedding-bands", permanent: true },
      // The Our History page was removed; About Us (/our-story) tells the story now.
      { source: "/history", destination: "/our-story", permanent: true },
      { source: "/watches/pre-owned-rolex", destination: "/pre-owned-rolex", permanent: true },
      { source: "/watches/pre-owned-rolex/:slug", destination: "/pre-owned-rolex/:slug", permanent: true },
      { source: "/watches/brands", destination: "/general-brand-list", permanent: true },
      { source: "/watches/brands/:slug", destination: "/general-brand-list/:slug", permanent: true },
      { source: "/services/clock-watch-repair", destination: "/clock-watch-repair", permanent: true },
      { source: "/services/clock-watch-repair/:slug", destination: "/clock-watch-repair/:slug", permanent: true },
      // Customer Care pages: common alternate URLs, and the header's Virtual Appointment link.
      { source: "/virtual-appointment", destination: "/appointment?type=virtual", permanent: true },
      { source: "/appointments", destination: "/appointment", permanent: true },
      { source: "/book-an-appointment", destination: "/appointment", permanent: true },
      { source: "/faq", destination: "/faqs", permanent: true },
      { source: "/ring-size-guide", destination: "/ring-sizing", permanent: true },
      { source: "/shipping-and-returns", destination: "/shipping-returns", permanent: true },
      { source: "/services/jewelry-repair", destination: "/jewelry-repair", permanent: true },
      { source: "/services/jewelry-repair/:slug", destination: "/jewelry-repair/:slug", permanent: true },
      // Engagement Rings moved from /wedding/engagement-rings; its four earlier design pages are now one catalog.
      ...["two-tone-solitaire", "vintage-inspired-pave", "two-tone-pave", "classic-solitaire"].map((slug) => ({
        source: `/wedding/engagement-rings/${slug}`,
        destination: "/engagement-rings",
        permanent: true,
      })),
      { source: "/wedding/engagement-rings", destination: "/engagement-rings", permanent: true },
      { source: "/wedding/engagement-rings/:slug", destination: "/engagement-rings/:slug", permanent: true },
      { source: "/jewelry/rings", destination: "/rings", permanent: true },
      { source: "/jewelry/rings/:slug", destination: "/rings/:slug", permanent: true },
      { source: "/jewelry/necklaces", destination: "/necklaces", permanent: true },
      { source: "/jewelry/necklaces/:slug", destination: "/necklaces/:slug", permanent: true },
      { source: "/jewelry/bracelets", destination: "/bracelets", permanent: true },
      { source: "/jewelry/bracelets/:slug", destination: "/bracelets/:slug", permanent: true },
      { source: "/jewelry/earrings", destination: "/earrings", permanent: true },
      { source: "/jewelry/earrings/:slug", destination: "/earrings/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
