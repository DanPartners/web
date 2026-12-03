import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // The demo shops' photos and logos, served by the Dan cloud (DAN-115).
      {
        protocol: "https",
        hostname: "cloud.dan.partners",
        pathname: "/shops/*/images/**",
      },
    ],
  },
  // Server-rendered so public prices can be read from Stripe and revalidated.
  // A static export cannot refresh those prices after the build.
  poweredByHeader: false,
  devIndicators: false,
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
