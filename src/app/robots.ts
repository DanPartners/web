import type { MetadataRoute } from "next";
import { site } from "@/site";

/** robots.txt: the whole site may be crawled, and the sitemap is listed. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.siteUrl}/sitemap.xml`,
  };
}
