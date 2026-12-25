import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Bricolage_Grotesque, DM_Sans } from "next/font/google";
import { CountVisits } from "@/components/count-visits";
import { Motion } from "@/components/motion";
import { PageMotion } from "@/components/page-motion";
import { getPricing } from "@/lib/get-pricing";
import { LANG_BOOT_SCRIPT } from "@/lib/lang";
import { pricingCopy } from "@/lib/pricing";
import { shareImage } from "@/lib/share-image";
import { site } from "@/site";
import "./globals.css";
import "./page-motion.css";
// Traditional Chinese: only the characters the site uses (DAN-151), from scripts/subset-zh-font.py.
import "./zh-font.css";

// next/font downloads these at build time and serves them from this site.
// DM Sans is the face of the Dan dashboard, and of this site and its demo.
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

// The "Dan" in the logo, and the dictionary line under it.
const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});

// The ordering site's display face, for the phone and the paper bill in the demo.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const title = "Dan 單 | Online orders and payments for small UK businesses";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const copy = pricingCopy(await getPricing());
  return {
    // Makes the share image and other metadata links absolute.
    metadataBase: new URL(site.siteUrl),
    title,
    description: copy.metaDescriptionEn,
    applicationName: "Dan",
    openGraph: {
      title,
      description: copy.metaDescriptionEn,
      siteName: "Dan",
      locale: "en_GB",
      type: "website",
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", images: [shareImage] },
  };
}

export const viewport: Viewport = {
  themeColor: "#F4EFE4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The page scrolls softly (globals.css). The attribute has Next.js turn that off while it changes
    // page, so the next page opens at its top (DAN-211, text 45).
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${dmSans.variable} ${bodoni.variable} ${bricolage.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Sets the language before first paint, so there is no flash: the saved choice, or the device's (DAN-231). */}
        <script dangerouslySetInnerHTML={{ __html: LANG_BOOT_SCRIPT }} />
      </head>
      <body>
        <Motion />
        <PageMotion />
        {children}
        <CountVisits />
      </body>
    </html>
  );
}
