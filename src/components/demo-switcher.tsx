"use client";

import { ArrowUpRight } from "lucide-react";
import { useId, useState } from "react";
import { L } from "@/components/l";
import { SectionHead, section, wrap } from "@/components/site-frame";
import { BrandBar, MenuPhoto, PhoneFrame, ShopLogo } from "@/components/devices";
import { PREVIEW_COUNT, demoHostPath, demos, gbp, type DemoShop } from "@/lib/demos";

/* DRAFT Chinese, as on the home page: formal written Chinese, to be checked before launch. */

function ShopMenu({ shop }: { shop: DemoShop }) {
  const items = shop.items.slice(0, PREVIEW_COUNT);
  return (
    <div style={{ ["--shop" as string]: shop.colour }}>
      <PhoneFrame>
        <BrandBar shop={shop} />
        <p className="show-screen__mode">
          <L en="Collection" zh="自取" />
        </p>
        <ul className="show-menu">
          {items.map((item) => (
            <li key={item.number} className="show-item">
              <MenuPhoto src={item.thumb} sizes="140px" />
              <div className="show-item__meta">
                <p className="show-item__name">
                  <L en={item.nameEn} zh={item.nameZh} />
                </p>
                <p className="show-item__price">{gbp(item.pricePence)}</p>
              </div>
            </li>
          ))}
        </ul>
      </PhoneFrame>
    </div>
  );
}

export function DemoSwitcher() {
  const baseId = useId();
  const [active, setActive] = useState(demos[0].id);
  const shop = demos.find((item) => item.id === active) ?? demos[0];
  const tabId = (id: string) => `${baseId}-${id}`;

  return (
    <section id="demos" className={`border-t border-line ${section}`}>
      <div className={wrap}>
        <SectionHead
          eyebrow={<L en="Demonstrations" zh="示範" />}
          title={
            <span id="demos-title">
              <L en="The same page, in the shop's own colours" zh="同一網頁，配合店舖自己的色彩" />
            </span>
          }
        >
          <p className="m-0">
            <L
              en="Choose a demonstration. The name, logo, colour and menu change with the shop. Each demonstration is live. A collection order is not charged, and nothing is sent to a real shop."
              zh="選擇一個示範。名稱、標誌、顏色及餐牌會隨店舖改變。每個示範均已上線。自取訂單不會扣款，亦不會把訂單送到真實店舖。"
            />
          </p>
        </SectionHead>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[minmax(16rem,22rem)_minmax(0,1fr)] lg:gap-14">
          <div role="group" aria-labelledby="demos-title" className="grid gap-3">
            {demos.map((item) => {
              const on = item.id === shop.id;
              return (
                <button
                  key={item.id}
                  id={tabId(item.id)}
                  type="button"
                  aria-pressed={on}
                  aria-controls="demo-panel"
                  className="demo-shop"
                  style={on ? { borderColor: item.colour, boxShadow: `0 0 0 1px ${item.colour}` } : undefined}
                  onClick={() => setActive(item.id)}
                >
                  <ShopLogo shop={item} size={44} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-semibold leading-tight tracking-[-0.015em]">
                      <L en={item.nameEn} zh={item.nameZh} />
                    </span>
                    <span className="mt-0.5 block text-sm text-ink-soft">
                      <L en={item.kindEn} zh={item.kindZh} />
                    </span>
                  </span>
                  <span className="demo-swatch" style={{ background: item.colour }} />
                </button>
              );
            })}
          </div>

          <div
            id="demo-panel"
            aria-labelledby={tabId(shop.id)}
            className="demo-stage"
            style={{ background: `color-mix(in srgb, ${shop.colour} 14%, #f6f1e7)` }}
          >
            <p className="sr-only">
              <L en={`Showing ${shop.nameEn}.`} zh={`正在顯示${shop.nameZh}。`} />
            </p>
            <div aria-hidden>
              <ShopMenu shop={shop} />
            </div>
            <div className="mx-auto mt-5 max-w-sm text-center">
              <a className="btn btn-seal" href={shop.href} target="_blank" rel="noopener noreferrer">
                <L en="Open the live demonstration" zh="開啟實時示範" />
                <ArrowUpRight aria-hidden strokeWidth={2} />
              </a>
              <p className="mb-0 mt-3 text-sm leading-relaxed text-ink-soft">
                <span className="font-ticket">{demoHostPath(shop.href)}</span>
                <L en=". Collection only. Nothing is charged, and no order is sent to a real shop." zh="。僅供自取。不會扣款，亦不會把訂單送到真實店舖。" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
