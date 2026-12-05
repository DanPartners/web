import { ImageResponse } from "next/og";
import { GLYPH_PATH } from "@/components/mark";
import { shareImage } from "@/lib/share-image";

/**
 * /share-image.png, made once at build time. See src/lib/share-image.ts.
 * English only: next/og's built-in font has no Chinese. It names no price,
 * because apps keep a link's picture for a long time.
 */
export const dynamic = "force-static";

const paper = "#f6f1e7";
const ink = "#1b1916";
const inkSoft = "#5f5a50";
const seal = "#b83a2e";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: paper,
          color: ink,
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <svg width="104" height="104" viewBox="0 0 420 420">
            <rect width="420" height="420" rx="92" fill={seal} />
            <path fill="#ffffff" fillRule="evenodd" transform="translate(85 58)" d={GLYPH_PATH} />
          </svg>
          <div style={{ fontSize: 64, letterSpacing: "-0.02em" }}>Dan</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div style={{ fontSize: 70, lineHeight: 1.06, letterSpacing: "-0.03em", maxWidth: 1000 }}>
            Online orders and payments for small UK businesses
          </div>
          <div style={{ fontSize: 34, lineHeight: 1.3, color: inkSoft, maxWidth: 960 }}>
            Your own ordering page and QR codes. Customers order and pay on their phones.
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 30, color: seal }}>dan.partners</div>
          <div style={{ width: 180, height: 8, borderRadius: 4, background: seal }} />
        </div>
      </div>
    ),
    { width: shareImage.width, height: shareImage.height },
  );
}
