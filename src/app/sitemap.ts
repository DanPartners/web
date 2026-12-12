import type { MetadataRoute } from "next";
import { sitePaths } from "@/lib/site-pages";
import { site } from "@/site";

/**
 * sitemap.xml: every page (src/lib/site-pages.ts), including How it works and
 * Pricing (DAN-151). Each address ends in a slash, as the site serves them
 * (trailingSlash).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return sitePaths().map((path) => ({ url: `${site.siteUrl}${path}` }));
}
