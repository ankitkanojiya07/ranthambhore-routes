import type { NextConfig } from "next";
import { legacyRedirects } from "./src/data/redirects";

const nextConfig: NextConfig = {
  // Every page is static content, so no Cache Components / PPR is needed.
  // Pages are prerendered at build time and served from the CDN.
  images: {
    // Images are pre-resized at 640 / 1200 / 2400 px (see scripts/optimise-images.sh)
    // and picked by a custom loader, so Vercel's image optimiser is never invoked.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      ...legacyRedirects.map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
      // "How to reach" is three tabs; the bare URL opens the first one.
      { source: "/plan/how-to-reach", destination: "/plan/how-to-reach/by-air", permanent: false },
    ];
  },
};

export default nextConfig;
