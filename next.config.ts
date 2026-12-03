import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    globalNotFound: true,
  },
  async redirects() {
    return [
      // « Navette Dashboard » était la première version d'AGOOJIYE : sa fiche a été fusionnée.
      { source: "/:lang(fr|en)/projets/navette-dashboard", destination: "/:lang/projets/agoojiye-hmi", permanent: true },
    ];
  },
};

export default nextConfig;
