import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Bodoni_Moda, Bricolage_Grotesque, DM_Sans, Noto_Sans_TC } from "next/font/google";
import { Motion } from "@/components/motion";
import { getPricing } from "@/lib/get-pricing";
import { LANG_BOOT_SCRIPT } from "@/lib/lang";
import { pricingCopy } from "@/lib/pricing";
import { shareImage } from "@/lib/share-image";
import { site } from "@/site";
import "./globals.css";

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

// The ordering site's display face, for the hero demo's phone and paper bill.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const notoTc = Noto_Sans_TC({
  weight: ["400", "500", "700"],
  variable: "--font-noto-tc",
  display: "swap",
  preload: false,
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
  themeColor: "#F6F1E7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${bodoni.variable} ${bricolage.variable} ${notoTc.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Sets the saved language before first paint, so there is no flash. */}
        <script dangerouslySetInnerHTML={{ __html: LANG_BOOT_SCRIPT }} />
      </head>
      <body>
        <Motion />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
