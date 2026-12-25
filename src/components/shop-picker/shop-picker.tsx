"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useCallback, useState, type ReactNode } from "react";
import { DashboardLink } from "@/components/dashboard-link";
import { L } from "@/components/l";
import { Paper } from "@/components/paper";
import { QrStand } from "@/components/qr-stand";
import { ShopItem } from "@/components/shop-item";
import { ShopFlow } from "@/components/shop-picker/flow";
import { firstShopType, shopTypeById, shopTypes, type ShopType, type ShopTypeId } from "@/lib/shop-picker";
import { site } from "@/site";
import "./shop-picker.css";

/** What staff see, where the kind of shop has no page of its own to open. */
const ORDERS_BOARD = { href: site.demoUrl, en: "Open the shop's dashboard", zh: "開啟店舖的管理介面" };

/**
 * The first screen (DAN-203, DAN-287): Dan's line on an order slip, the counter
 * of the kind of shop that is picked, and that shop's StageShow. The button and
 * the QR code on the counter open its live demo. One kind is picked from the start, so there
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
          </div>
          {foot}
        </Paper>

        <Counter key={type.id} type={type} qr={qrs[type.id]} />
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

/**
 * The shop's counter, under the slip: the QR card that its customers scan, which
 * opens the demo of the shop that is picked, and the things of that trade.
 */
function Counter({ type, qr }: { type: ShopType; qr: string }) {
  const [demo] = type.demos;
  return (
    <div className="hero-counter" data-shop={type.id}>
      <QrStand shop={type.flow.nameEn} qr={qr} label={`QR code to open the demo ordering page of ${demo.nameEn}`} sizes="(min-width: 75rem) 13rem, 42vw" />
      {type.counter.map((name, at) => (
        <ShopItem key={name} name={name} sizes="(min-width: 75rem) 14rem, 46vw" style={{ ["--at" as string]: at + 1 }} />
      ))}
    </div>
  );
}
