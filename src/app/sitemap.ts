import type { MetadataRoute } from "next";
import { features } from "@/lib/features";
import { businesses } from "@/lib/your-business";
import { site } from "@/site";

/**
 * sitemap.xml: the home page, each business page, the features pages
 * (DAN-148) and the contact page.
 * Each address ends in a slash, as the site serves them (trailingSlash).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...businesses.map((business) => `/${business.slug}/`),
    "/features/",
    ...features.map((feature) => `/features/${feature.slug}/`),
    "/contact/",
  ];
  return paths.map((path) => ({ url: `${site.siteUrl}${path}` }));
}
