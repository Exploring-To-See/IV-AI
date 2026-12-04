import type { NextConfig } from "next";

const config: NextConfig = {
  images: {
    // Event artwork comes from ticket sites and venue/promoter posts. The backend should
    // re-host images on our own CDN; add that host here.
    remotePatterns: [{ protocol: "https", hostname: "cdn.nightwatch.in" }],
  },
};

export default config;
