"use client";

import { useContext, useEffect, useState, useSyncExternalStore, type CSSProperties } from "react";
import { DishCard, MenuHead, SectionHead, ShopBar, ShopHero, Words } from "@/components/counter-demo/parts";
import "@/components/counter-demo/counter-demo.css";
import { L } from "@/components/l";
import { setupPoints } from "@/lib/setup-points";
import type { Act } from "@/stageshow/kit/act";
import { Phone } from "@/stageshow/kit/phone";
import { Stage } from "@/stageshow/kit/stage";
import { demos, gbp, type DemoItem } from "@/lib/demos";
import { readLang, subscribeLang, type Lang } from "@/lib/lang";
import { PHONE_WORDS } from "@/lib/phone-words";
import "./menu-show.css";

/**
 * The page's second StageShow (DAN-287): a shop's paper menu becomes its
 * ordering page. Line by line the menu is ticked off and its item is on the
 * phone, then the pictures come, and last the QR card. The three points beside
 * it (setup-points.ts) are marked as the story gets to each.
 */

const [shop] = demos;
const first = shop.items.slice(0, shop.firstCount);
const next = shop.items.slice(shop.firstCount, shop.firstCount + 2);
const lines = [...first, ...next];

/** `ticked`: lines of the menu that are on the page. `pictures`: how many have theirs. `open`: the QR card is out. */
type S = { ticked: number; pictures: number; open: boolean };
const START: S = { ticked: 0, pictures: 0, open: false };
const END: S = { ticked: lines.length, pictures: lines.length, open: true };

const WIDE = { width: 620, height: 640, phone: { x: 318, y: 0, width: 300 }, menu: { x: 0, y: 46, width: 336 } };
const COMPACT = { width: 390, height: 652, phone: { x: 84, y: 214, width: 300 }, menu: { x: 6, y: 0, width: 330 } };

async function script(a: Act<S>) {
  await a.wait(1100);
  for (let at = 1; at <= lines.length; at++) {
    await a.set({ ticked: at });
    await a.wait(430);
  }
  await a.wait(500);
  for (let at = 1; at <= lines.length; at++) {
    await a.set({ pictures: at });
    await a.wait(230);
  }
  await a.wait(900);
  await a.set({ open: true });
  await a.wait(4200);
  await a.set(START);
  await a.wait(300);
}

const stepOf = (s: S) => (s.open ? 2 : s.pictures ? 1 : 0);

/** The menu on the counter today: numbers, both names and prices, and no pictures. */
function PaperMenu({ ticked }: { ticked: number }) {
  const row = (item: DemoItem, at: number) => (
    <li key={item.number} data-on={at < ticked || undefined}>
      <svg viewBox="0 0 30 26" aria-hidden>
        <path d="M3 14.5C6 17 8.5 20 10.5 23.5C14 14 20 7 27.5 2.5" pathLength={1} />
      </svg>
      <b>{item.number}</b>
      <span>
        {item.nameEn}
        <i>{item.nameZh}</i>
      </span>
      <span>{gbp(item.pricePence)}</span>
    </li>
  );
  return (
    <div className="mn">
      <div className="mn__sheet">
        <p className="mn__shop">
          {shop.nameEn} <i>{shop.nameZh}</i>
        </p>
        <p className="mn__part">
          {shop.tabs[0].en} <i>{shop.tabs[0].zh}</i>
        </p>
        <ul>{first.map((item, at) => row(item, at))}</ul>
        <p className="mn__part">
          {shop.tabs[1].en} <i>{shop.tabs[1].zh}</i>
        </p>
        <ul>{next.map((item, at) => row(item, first.length + at))}</ul>
      </div>
    </div>
  );
}

function Scene({ s, layout, qr, onStep }: { s: S; layout: "wide" | "compact"; qr: string; onStep: (step: number) => void }) {
  const { phone, menu } = layout === "wide" ? WIDE : COMPACT;
  const step = stepOf(s);
  const words = useContext(Words);
  useEffect(() => onStep(step), [onStep, step]);
  const card = (item: DemoItem) => ({ number: item.number, name: item.nameEn, nameZh: item.nameZh, price: gbp(item.pricePence), thumb: item.thumb });
  return (
    <div className="ms" data-layout={layout} data-ticked={s.ticked} data-pictures={s.pictures} data-open={s.open || undefined}>
      <div className="ms__menu" style={{ left: menu.x, top: menu.y, width: menu.width }}>
        <PaperMenu ticked={s.ticked} />
      </div>
      <div className="ms__phone" style={{ left: phone.x, top: phone.y }}>
        <Phone width={phone.width} frame="pro" time="12:41" wallpaper="#f4efe4">
          <div className="op" style={{ ["--shop" as string]: shop.colour } as CSSProperties}>
            <ShopBar shop={shop} says={words.collection} />
            <div className="op-menu">
              <ShopHero shop={shop} />
              <MenuHead tabs={shop.tabs} count={first.length} />
              <ul className="op-dishes">
                {first.map((item) => (
                  <DishCard key={item.number} dish={card(item)} added={false} />
                ))}
              </ul>
              <div className="ms__next">
                <SectionHead name={shop.tabs[1]} count={next.length} />
                <ul className="op-dishes">
                  {next.map((item) => (
                    <DishCard key={item.number} dish={card(item)} added={false} />
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Phone>
      </div>
      {/* The card the shop puts on its counter. Its code opens this very page. */}
      <div className="ms__card">
        <span className="ms__qr" dangerouslySetInnerHTML={{ __html: qr }} />
        <b>
          Scan to order <i>掃碼點餐</i>
        </b>
      </div>
    </div>
  );
}

const CAPTION = {
  en: "An animated illustration of how a menu is set up. The lines of a stall's paper menu are ticked off one by one, and each item appears on the shop's ordering page. Then the pictures are added, and last the shop's QR card is ready.",
  zh: "餐牌設定過程的動畫示意。檔口紙本餐牌上的項目逐一剔選，並隨即出現在店舖的點餐網頁。其後加入圖片，最後備妥店舖的二維碼卡。",
};

/** What Dan does to get a shop started, as three points and the story that shows them. */
export function MenuShow({ qr }: { qr: string }) {
  const [step, setStep] = useState(0);
  // Drawn only in the browser, as the first demo is, so its words can follow the page's language.
  const lang = useSyncExternalStore<Lang | null>(subscribeLang, readLang, () => null);
  return (
    <>
      <ol className="talk__points">
        {setupPoints.map((point, at) => (
          <li key={point.en} data-on={at <= step || undefined}>
            <L en={point.en} zh={point.zh} />
          </li>
        ))}
      </ol>
      <figure className="talk__show" data-testid="menu-show">
        <figcaption className="sr-only">
          <L en={CAPTION.en} zh={CAPTION.zh} />
        </figcaption>
        <div className="ms-host" aria-hidden>
          {lang ? (
            <Stage<S>
              key={lang}
              width={WIDE.width}
              height={WIDE.height}
              compact={{ below: 520, width: COMPACT.width, height: COMPACT.height }}
              fill
              unframed
              initial={START}
              poster={END}
              script={script}
              className="dc"
            >
              {(s, _rect, layout) => (
                <Words.Provider value={PHONE_WORDS[lang]}>
                  <Scene s={s} layout={layout} qr={qr} onStep={setStep} />
                </Words.Provider>
              )}
            </Stage>
          ) : (
            <div className="ms-hold" />
          )}
        </div>
      </figure>
    </>
  );
}
