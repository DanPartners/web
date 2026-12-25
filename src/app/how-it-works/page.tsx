import type { Metadata } from "next";
import { EatIn } from "@/components/eat-in";
import { L } from "@/components/l";
import { MenuSetup } from "@/components/menu-setup";
import { OrderFlow } from "@/components/order-flow";
import { PageTop } from "@/components/page-top";
import { QrStand } from "@/components/qr-stand";
import { ShopItem } from "@/components/shop-item";
import { SiteShell } from "@/components/site-frame";
import { UseCases } from "@/components/use-cases";
import { WorksWith } from "@/components/works-with";
import { qrSvg } from "@/lib/qr";
import { shareImage } from "@/lib/share-image";
import { firstShopType, shopTypeById } from "@/lib/shop-picker";

/*
 * /how-it-works (DAN-151): the detail the home page sums up. The use cases,
 * the steps in full, eat-in and counters, what Dan works with, and getting
 * started. The parts are the ones the home page used to show, unchanged.
 * DRAFT zh, as elsewhere.
 */

const title = "How it works | Dan";
const description =
  "How Dan works for small UK businesses: customers order and pay on their phones, and the order reaches the shop’s tablet or phone.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, siteName: "Dan", locale: "en_GB", type: "website", images: [shareImage] },
  twitter: { card: "summary_large_image", images: [shareImage] },
};

const parts = [
  { hash: "uses", en: "Use cases", zh: "使用方式" },
  { hash: "how", en: "The steps", zh: "步驟" },
  { hash: "eat-in", en: "Eat-in and counters", zh: "堂食及櫃檯" },
  { hash: "works-with", en: "Works with", zh: "配合使用" },
  { hash: "setup", en: "Getting started", zh: "開始使用" },
];

/** How wide a thing beside the slip is shown. */
const side = "(min-width: 64rem) 15rem, 48vw";

export default async function HowItWorksPage() {
  const shop = shopTypeById(firstShopType)!;
  const qr = await qrSvg(shop.demos[0].href);
  return (
    <SiteShell page="how-it-works">
      <PageTop
        bay="ink"
        nameEn="How it works"
        nameZh="運作方式"
        title={<L en="From their phone to your shop" zh={"由顧客手機\u200b送到你的店舖"} />}
        items={
          <div className="trade-items">
            <QrStand shop={shop.flow.nameEn} qr={qr} label={`QR code to open the demo ordering page of ${shop.demos[0].nameEn}`} sizes={side} />
            <ShopItem name="printer" sizes={side} />
          </div>
        }
      >
        <p className="lead mb-0 mt-5">
          <L
            en="Customers order and pay on their phones, for collection or at the table. Dan brings the order to your shop, and your team takes it from there. You can try a demo shop first, without speaking to us."
            zh="顧客以手機下單及付款，可自取或在餐桌點餐。Dan 把訂單送到店舖，其後由你的團隊接手。你可先試用示範店舖，無需先與我們通話。"
          />
        </p>
        <nav aria-label="On this page" className="mt-7 flex flex-wrap gap-2">
          {parts.map((part) => (
            <a key={part.hash} className="btn btn-line btn-sm" href={`#${part.hash}`}>
              <L en={part.en} zh={part.zh} />
            </a>
          ))}
        </nav>
      </PageTop>

      <UseCases />
      <OrderFlow />
      <EatIn />
      <WorksWith />
      <MenuSetup />
    </SiteShell>
  );
}
