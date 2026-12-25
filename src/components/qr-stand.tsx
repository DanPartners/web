import { DemoQr } from "@/components/demo-qr";
import { L } from "@/components/l";
import { ShopItem } from "@/components/shop-item";

/**
 * The card that a shop's customers scan, in its wooden stand. The code is a real
 * one, for a demo shop: a visitor at a computer can order from their phone.
 */
export function QrStand({ shop, qr, label, sizes }: { shop: string; qr: string; label: string; sizes: string }) {
  return (
    <ShopItem name="card-stand" sizes={sizes}>
      <span className="qr-card" data-testid="qr-stand">
        <b>{shop}</b>
        <DemoQr svg={qr} label={label} className="qr-card__code" />
        <span>
          <L en="Scan to order" zh="掃碼點餐" />
        </span>
      </span>
    </ShopItem>
  );
}
