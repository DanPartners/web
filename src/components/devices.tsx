import Image from "next/image";
import type { ReactNode } from "react";
import { L } from "@/components/l";
import type { DemoShop } from "@/lib/demos";

/**
 * Remote SVG logos. next/image does not optimise SVG, so these are plain images
 * with a fixed size.
 */
export function ShopLogo({ shop, size = 40 }: { shop: DemoShop; size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="shop-logo" src={shop.logo} alt="" width={size} height={size} style={{ width: size, height: size }} />
  );
}

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="device-phone">
      <div className="device-phone__screen">
        <i className="device-phone__island" />
        {children}
        <div className="device-phone__home">
          <i />
        </div>
      </div>
    </div>
  );
}

export function BrandBar({ shop }: { shop: DemoShop }) {
  return (
    <div className="show-brand">
      <ShopLogo shop={shop} size={40} />
      <div>
        <p className="show-brand__name">
          <L en={shop.nameEn} zh={shop.nameZh} />
        </p>
        <p className="show-brand__kind">
          <L en={shop.kindEn} zh={shop.kindZh} />
        </p>
      </div>
    </div>
  );
}

export function DeskFrame({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="device-desk">
      <div className="device-desk__chrome">
        <span className="device-desk__dots" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <span className="device-desk__url">{url}</span>
      </div>
      {children}
    </div>
  );
}

export function MenuPhoto({ src, sizes }: { src: string; sizes: string }) {
  return <Image src={src} alt="" width={640} height={480} sizes={sizes} />;
}
