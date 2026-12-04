import type { NextConfig } from "next";

const config: NextConfig = {
  // Share images (opengraph-image.tsx via lib/og.tsx) read these fonts at request time; make sure every
  // serverless function ships them, not only the ones Next can trace.
  outputFileTracingIncludes: { "/**": ["./assets/fonts/**"] },
  images: {
    // Event artwork comes from ticket sites and venue/promoter posts. The backend should
    // re-host images on our own CDN; add that host here.
    remotePatterns: [{ protocol: "https", hostname: "cdn.nightwatch.in" }],
  },
};

export default config;
