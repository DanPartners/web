"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { DashboardLink } from "@/components/dashboard-link";
import { DemoQr } from "@/components/demo-qr";
import { L } from "@/components/l";
import { ShopFlow } from "@/components/shop-picker/flow";
import { firstShopType, shopTypeById, shopTypes, type ShopTypeId } from "@/lib/shop-picker";
import { site } from "@/site";

/** What staff see, where the kind of shop has no page of its own to open. */
const ORDERS_BOARD = { href: site.demoUrl, en: "See the shop dashboard", zh: "查看店舖訂單板" };

/**
 * The demo the home page opens with (DAN-203). The visitor picks the kind of
 * shop, that shop's StageShow plays, and the button and the QR code open its
 * live demo. One kind is picked from the start, so there is a demo to see on
 * landing. `qrs` holds one SVG for each kind's first demo, drawn on the
 * server. `lead` and `children` are the page's own words, under the demo.
 */
export function ShopPicker({ qrs, lead, children }: { qrs: Readonly<Record<ShopTypeId, string>>; lead: React.ReactNode; children: React.ReactNode }) {
  const [chosen, setChosen] = useState<ShopTypeId>(firstShopType);
  const type = shopTypeById(chosen) ?? shopTypes[0];
  const [demo] = type.demos;
  const { dashboard = ORDERS_BOARD } = type;

  return (
    <div id="shop-type" className="sp">
      <fieldset className="sp-types hero-in" data-testid="shop-type-question" style={{ ["--d" as string]: 2 }}>
        <legend className="sr-only">
          <L en="Which shop type best fits?" zh="哪一種店舖最符合你的情況？" />
        </legend>
        {shopTypes.map((item) => (
          <label key={item.id} className="sp-type" data-on={item.id === chosen || undefined}>
            <input
              type="radio"
              name="shop-type"
              value={item.id}
              checked={item.id === chosen}
              data-testid={`shop-type-${item.id}`}
              onChange={() => setChosen(item.id)}
            />
            <L en={item.nameEn} zh={item.nameZh} />
          </label>
        ))}
      </fieldset>

      <div className="sp-go">
        <a className="btn btn-seal" href={demo.href} target="_blank" rel="noopener noreferrer" data-testid="hero-order">
          <L en="Try the live demo" zh="試用示範店舖" />
          <ArrowRight aria-hidden strokeWidth={2} />
        </a>
        <div className="sp-qr" data-testid="hero-qr">
          <DemoQr svg={qrs[type.id]} label={`QR code to open the demo ordering page of ${demo.nameEn}`} className="size-12 p-0.5" />
          <span>
            <L en="Or scan with your phone" zh="或以手機掃描" />
          </span>
        </div>
      </div>

      <div className="sp-demo" data-testid="shop-type-demo">
        <ShopFlow type={type} />
      </div>

      <div className="sp-more">
        <div>
          <p className="lead m-0" aria-live="polite">
            <L en={type.resultEn} zh={type.resultZh} />
          </p>
          <ul className="sp-links">
            {type.demos.flatMap((item) => [
              <li key={item.id} className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <a className="link" href={item.href} target="_blank" rel="noopener noreferrer">
                  <L en={item.noteEn} zh={item.noteZh} />
                  <ArrowUpRight aria-hidden className="ml-1 inline h-4 w-4" strokeWidth={2} />
                </a>
                {item.pro ? (
                  <span className="plan-badge">
                    <L en="Dan Pro restaurant" zh="Dan Pro 餐廳" />
                  </span>
                ) : null}
              </li>,
              item.alsoHref ? (
                <li key={`${item.id}-also`}>
                  <a className="link" href={item.alsoHref} target="_blank" rel="noopener noreferrer">
                    <L en="Also at pearl-party.dan.partners" zh="亦可在 pearl-party.dan.partners" />
                    <ArrowUpRight aria-hidden className="ml-1 inline h-4 w-4" strokeWidth={2} />
                  </a>
                </li>
              ) : null,
            ])}
          </ul>
          {lead}
        </div>
        <div>
          <DashboardLink className="btn btn-ink sp-dashboard" href={dashboard.href} data-testid="hero-dashboard">
            <L en={dashboard.en} zh={dashboard.zh} />
            <ArrowUpRight aria-hidden strokeWidth={2} />
          </DashboardLink>
          {children}
        </div>
      </div>
    </div>
  );
}
