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
  experimental: {
    // Every build starts clean. The hosting carries this cache from one build to
    // the next, and on 22 December 2026 it gave the new pages the old
    // globals.css: old colours and corners, and no style for a new class.
    turbopackFileSystemCacheForBuild: false,
  },
  // A page that has gone leads somewhere useful. Not for good (307): this one
  // comes back when a shop can ask for its own ordering site (DAN-248).
  redirects() {
    return [{ source: "/features/own-ordering-site", destination: "/features/", permanent: false }];
  },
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
