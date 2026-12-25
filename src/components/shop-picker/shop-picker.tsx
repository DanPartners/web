"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useCallback, useState, type CSSProperties, type ReactNode } from "react";
import { DashboardLink } from "@/components/dashboard-link";
import { DemoQr } from "@/components/demo-qr";
import { L } from "@/components/l";
import { Paper } from "@/components/paper";
import { ShopFlow } from "@/components/shop-picker/flow";
import { firstShopType, shopTypeById, shopTypes, type ShopType, type ShopTypeId } from "@/lib/shop-picker";
import { site } from "@/site";
import "./shop-picker.css";

/** What staff see, where the kind of shop has no page of its own to open. */
const ORDERS_BOARD = { href: site.demoUrl, en: "See the shop dashboard", zh: "查看店舖訂單板" };

/**
 * The first screen (DAN-203, DAN-287): Dan's line on an order slip, the food of
 * the kind of shop that is picked, and that shop's StageShow. The button and
 * the QR code open its live demo. One kind is picked from the start, so there
 * is a demo to see on landing. `qrs` holds one SVG for each kind's first demo,
 * drawn on the server. `head`, `foot` and `children` are the page's own words:
 * on the slip over and under the button, and under the demo.
 */
export function ShopPicker({ qrs, head, foot, children }: { qrs: Readonly<Record<ShopTypeId, string>>; head: ReactNode; foot: ReactNode; children: ReactNode }) {
  const [chosen, setChosen] = useState<ShopTypeId>(firstShopType);
  const [step, setStep] = useState(0);
  const type = shopTypeById(chosen) ?? shopTypes[0];
  const [demo] = type.demos;
  const { dashboard = ORDERS_BOARD } = type;
  const onStep = useCallback((next: number) => setStep(next), []);

  return (
    <div id="shop-type" className="hero__in">
      <div className="hero-say">
        <Paper className="hero-slip" sheet="hero-slip__sheet" lean={-1.2}>
          {head}
          <div className="hero-go">
            <a className="btn btn-seal btn-lg" href={demo.href} target="_blank" rel="noopener noreferrer" data-testid="hero-order">
              <L en="Try the live demo" zh="試用示範店舖" />
              <ArrowRight aria-hidden strokeWidth={2} />
            </a>
            <div className="hero-qr" data-testid="hero-qr">
              <DemoQr svg={qrs[type.id]} label={`QR code to open the demo ordering page of ${demo.nameEn}`} className="size-14 p-0.5" />
              <span>
                <L en="Or scan with your phone" zh="或以手機掃描" />
              </span>
            </div>
          </div>
          {foot}
        </Paper>

        <Food key={type.id} type={type} qr={qrs[type.id]} />
      </div>

      <div className="hero-show">
        <fieldset className="hero-types" data-testid="shop-type-question">
          <legend>
            <L en="Which shop is yours?" zh="哪一種是你的店舖？" />
          </legend>
          <div>
            {shopTypes.map((item) => (
              <label key={item.id} className="hero-type" data-on={item.id === chosen || undefined}>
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
          </div>
        </fieldset>

        <div className="hero-demo" data-testid="shop-type-demo">
          <ShopFlow type={type} onStep={onStep} />
        </div>
      </div>

      <ol className="hero-steps">
        {type.steps.map((item, at) => (
          <li key={item.en} data-state={at < step ? "done" : at === step ? "now" : undefined}>
            <L en={item.en} zh={item.zh} />
          </li>
        ))}
      </ol>

      <div className="hero-more">
        <p className="m-0" aria-live="polite">
          <L en={type.resultEn} zh={type.resultZh} />
        </p>
        <ul>
          {type.demos.map((item) => (
            <li key={item.id}>
              <a className="link" href={item.href} target="_blank" rel="noopener noreferrer">
                <L en={item.noteEn} zh={item.noteZh} />
                <ArrowUpRight aria-hidden strokeWidth={2} />
              </a>
            </li>
          ))}
          {demo.alsoHref ? (
            <li>
              <a className="link" href={demo.alsoHref} target="_blank" rel="noopener noreferrer">
                <L en="Also at pearl-party.dan.partners" zh="亦可在 pearl-party.dan.partners" />
                <ArrowUpRight aria-hidden strokeWidth={2} />
              </a>
            </li>
          ) : null}
          <li>
            <DashboardLink className="link" href={dashboard.href} data-testid="hero-dashboard">
              <L en={dashboard.en} zh={dashboard.zh} />
              <ArrowUpRight aria-hidden strokeWidth={2} />
            </DashboardLink>
          </li>
        </ul>
        {children}
      </div>
    </div>
  );
}

/** The shop's own food, standing in front of the slip. A restaurant's demo menu has no pictures, so its table's QR card stands there. */
function Food({ type, qr }: { type: ShopType; qr: string }) {
  if (!type.food.length) return <TableCard type={type} qr={qr} />;
  return (
    <div className="hero-food" data-shop={type.id}>
      {type.food.map((item, at) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={item.src} src={item.src} alt="" width={item.width} height={item.height} style={{ ["--at" as string]: at, ["--wide" as string]: item.width / item.height } as CSSProperties} />
      ))}
    </div>
  );
}

/** The card Dan prints for each table: the shop, the table's number, and the code that opens its menu. This one opens the demo. */
function TableCard({ type, qr }: { type: ShopType; qr: string }) {
  const shop = type.flow;
  return (
    <div className="hero-food" data-shop={type.id}>
      <div className="table-card">
        <p>
          {shop.nameEn} <span lang="zh-Hant">{shop.nameZh}</span>
        </p>
        <b>{shop.tableEn?.replace(/^Table /, "")}</b>
        <DemoQr svg={qr} label={`QR code to open the demo ordering page of ${shop.nameEn}`} className="table-card__qr" />
        <p>
          Scan to order <span lang="zh-Hant">掃碼點餐</span>
        </p>
      </div>
    </div>
  );
}
