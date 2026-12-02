import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "order.dan.partners",
        pathname: "/_demo/**",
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
