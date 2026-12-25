import { features, type FeatureSlug } from "./features.ts";
import { businesses } from "./your-business.ts";

/**
 * The site's pages and how they link (DAN-151). The home page sums Dan up, and
 * each part links to a page with the detail: How it works, Features and
 * Pricing. DRAFT zh, as elsewhere on the site.
 */

/** A page the header can mark as the one being shown. */
export type SitePage = "how-it-works" | "features" | "pricing" | "contact" | "join";

export type NavLink = { en: string; zh: string } & ({ page: SitePage } | { hash: "business" });

/** The header's links, and the menu's on a phone. Your business is a part of the home page, with a page per kind of shop. */
export const headerNav: NavLink[] = [
  { page: "how-it-works", en: "How it works", zh: "運作方式" },
  { page: "features", en: "Features", zh: "功能" },
  { page: "pricing", en: "Pricing", zh: "價錢" },
  { hash: "business", en: "Your business", zh: "你的業務" },
  { page: "contact", en: "Contact", zh: "聯絡" },
];

/**
 * Parts that were on the home page before DAN-151 and now live on another
 * page. A link such as /#eat-in is sent on to its new place. Links to the
 * parts the home page still sums up (#how, #features, #pricing, #business,
 * #contact) stay on the home page.
 */
export const movedHomeAnchors: Record<string, string> = {
  uses: "/how-it-works/#uses",
  "eat-in": "/how-it-works/#eat-in",
  "works-with": "/how-it-works/#works-with",
  setup: "/how-it-works/#setup",
  mcp: "/features/#mcp",
};

/** The six features the home page shows, each linking to its own page. */
export const homeHighlights: FeatureSlug[] = [
  "ordering-page",
  "table-ordering",
  "ways-to-pay",
  "orders-board",
  "kitchen-printing",
  "ai-assistant",
];

/** Every page, for sitemap.xml. Each ends in a slash, as the site serves them. */
export function sitePaths(): string[] {
  return [
    "/",
    "/how-it-works/",
    "/features/",
    ...features.map((feature) => `/features/${feature.slug}/`),
    "/pricing/",
    ...businesses.map((business) => `/${business.slug}/`),
    "/join/",
    "/contact/",
    "/privacy/",
    "/terms/",
  ];
}
