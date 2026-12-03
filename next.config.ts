import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Catalog pages live at the top level (/rings, /necklaces); keep the old /jewelry/… links working.
  async redirects() {
    return [
      { source: "/jewelry/rings", destination: "/rings", permanent: true },
      { source: "/jewelry/rings/:slug", destination: "/rings/:slug", permanent: true },
      { source: "/jewelry/necklaces", destination: "/necklaces", permanent: true },
      { source: "/jewelry/necklaces/:slug", destination: "/necklaces/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
