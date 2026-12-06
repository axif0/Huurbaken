import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // ponytail: sources are 1920px wide; no 2048/3840 variants for full-bleed heroes.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  },
};

export default nextConfig;
