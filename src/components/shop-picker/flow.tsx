"use client";

import { useMemo, type CSSProperties } from "react";
import type { Act } from "@/stageshow/kit/act";
import { Badge } from "@/stageshow/kit/controls/Badge";
import { Icon } from "@/stageshow/kit/parts/Icon";
import { Phone } from "@/stageshow/kit/phone";
import { Stage } from "@/stageshow/kit/stage";
import { Window } from "@/stageshow/kit/window";
import type { FlowShop, ShopType } from "@/lib/shop-picker";
import "./shop-picker.css";

/**
 * One StageShow for the shop type the visitor picked. The phone is drawn
 * after the ordering site, as the hero demo is: shop bar, hero in the shop's
 * colour, the menu, and the paper bill. A stall, takeaway or cafe pays by
 * card and the order lands on the board. A restaurant orders at the table
 * and pays at the counter. Elm & Co, beside it, is the Dan Pro call from
 * the table.
 */

type Beat = 0 | 1 | 2 | 3;

type S = {
  beat: Beat;
};

const START: S = { beat: 0 };
const POSTER: S = { beat: 3 };

const script = async (a: Act<S>) => {
  await a.wait(700);
  await a.click("add");
  await a.set({ beat: 1 });
  await a.wait(900);
  await a.click("bill");
  await a.set({ beat: 2 });
  await a.wait(1000);
  await a.click("pay");
  await a.set({ beat: 3 });
};

function Plus() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function MenuPhone({ shop, beat }: { shop: FlowShop; beat: Beat }) {
  const added = beat >= 1;
  const open = beat >= 2;
  const done = beat >= 3;
  const dish = shop.dishes[0];
  const total = dish?.price ?? "";
  return (
    <div className="sp-phone" style={{ ["--shop" as string]: shop.colour } as CSSProperties}>
      <header className="sp-bar">
        <span className="sp-mark" aria-hidden />
        <span className="sp-bar__who">
          <b>
            {shop.nameEn} <i>{shop.nameZh}</i>
          </b>
          <span>{shop.whereEn}</span>
        </span>
        <span className="sp-lang">
          <b>EN</b>
          <span>中文</span>
        </span>
      </header>
      <div className="sp-menu" data-dim={open || undefined}>
        <section className="sp-hero">
          {shop.pro ? <Badge tone="accent">Dan Pro</Badge> : <span className="sp-open">Open now</span>}
          <strong>{shop.nameEn}</strong>
          <p>{shop.heroEn}</p>
        </section>
        <ul className="sp-dishes">
          {shop.dishes.map((item, index) => (
            <li key={item.nameEn}>
              <span className="sp-dish__text">
                <b>{item.nameEn}</b>
                <i>{item.nameZh}</i>
              </span>
              <span className="sp-dish__foot">
                <span>{item.price}</span>
                <span className="sp-plus" data-target={index === 0 ? "add" : undefined} data-on={index === 0 && added ? "" : undefined}>
                  <Plus />
                </span>
              </span>
              {index === 0 && added ? <span className="sp-in">1 in your order</span> : null}
            </li>
          ))}
        </ul>
      </div>
      <div className="sp-sheet" data-open={open || undefined}>
        <div className="sp-peek" data-target="bill">
          <span>
            <b>{open ? "Your bill" : `Your bill · ${added ? "1 item" : "0 items"}`}</b>
            <span>{added && dish ? `1 × ${dish.nameEn}` : "Tap to read it"}</span>
          </span>
          <strong>{added ? total : "£0.00"}</strong>
        </div>
        {open && dish ? (
          <div className="sp-bill">
            <p>
              <span>
                1 × {dish.nameEn}
                {shop.pay === "counter" ? <i>Added by you</i> : null}
              </span>
              <b>{dish.price}</b>
            </p>
            <p className="sp-bill__total">
              <span>Total</span>
              <b>{total}</b>
            </p>
          </div>
        ) : null}
        <div className="sp-pay" data-target="pay" data-done={done || undefined}>
          {done ? (
            <span>
              <Icon name="check" size={16} stroke={2.4} />
              {shop.pay === "card" ? "Paid" : "Sent"}
            </span>
          ) : shop.pay === "card" ? (
            <span>Pay {added ? total : ""}</span>
          ) : (
            <span>Pay at the counter</span>
          )}
        </div>
        {done ? (
          <p className="sp-after">{shop.pay === "card" ? "Ready to collect." : "Pay at the counter. The shop starts the order once it is paid."}</p>
        ) : null}
      </div>
    </div>
  );
}

function CallPhone({ shop, beat }: { shop: FlowShop; beat: Beat }) {
  const seen = beat >= 3;
  return (
    <div className="sp-phone" style={{ ["--shop" as string]: shop.colour } as CSSProperties}>
      <header className="sp-bar">
        <span className="sp-mark" aria-hidden />
        <span className="sp-bar__who">
          <b>
            {shop.nameEn} <i>{shop.nameZh}</i>
          </b>
          <span>{shop.whereEn}</span>
        </span>
        <Badge tone="accent">Dan Pro</Badge>
      </header>
      <div className="sp-call">
        <p className="sp-call__kicker">Call staff</p>
        <strong>{shop.heroEn}</strong>
        <ul>
          {["Water", "Cutlery", "Napkins", "The bill"].map((label) => (
            <li key={label} data-on={label === "Water" ? "" : undefined}>
              {label}
              {label === "Water" && seen ? <i>Seen</i> : null}
            </li>
          ))}
        </ul>
        <p>{seen ? "Staff have seen it." : "A guest picks what they need. Nothing to type."}</p>
      </div>
    </div>
  );
}

function Board({ shop, beat }: { shop: FlowShop; beat: Beat }) {
  const landed = beat >= 3;
  const channel = shop.pay === "counter" ? "Table 4" : "Collection";
  return (
    <Window url="online.dan.partners" className="sp-window" chrome="hairline">
      <div className="sp-board">
        <header>
          <b>Orders</b>
          <span>{shop.nameEn}</span>
        </header>
        <div className="sp-cols">
          {(
            [
              ["New", !landed || shop.pay === "counter"],
              ["Preparing", false],
              ["Ready", landed && shop.pay === "card"],
            ] as const
          ).map(([label, on]) => (
            <section key={label} data-on={on || undefined}>
              <span>{label}</span>
              {on ? (
                <article>
                  <b>#1857</b>
                  <span>
                    {channel}
                    {shop.pay === "card" ? " · Paid by card" : " · To pay"}
                  </span>
                  <span>{shop.dishes[0]?.nameEn}</span>
                </article>
              ) : (
                <article data-quiet>
                  <b>{label === "Preparing" ? "#1854" : "#1852"}</b>
                  <span>{channel}</span>
                </article>
              )}
            </section>
          ))}
        </div>
      </div>
    </Window>
  );
}

function ElmCard({ shop, beat }: { shop: FlowShop; beat: Beat }) {
  const seen = beat >= 3;
  return (
    <div className="sp-elm" style={{ ["--shop" as string]: shop.colour } as CSSProperties}>
      <header>
        <b>
          {shop.nameEn} <i>{shop.nameZh}</i>
        </b>
        <Badge tone="accent">Dan Pro</Badge>
      </header>
      <p>{shop.whereEn}</p>
      <p className="sp-elm__call">
        <span>Call staff · Water</span>
        <b>{seen ? "Seen" : "Call"}</b>
      </p>
    </div>
  );
}

function Scene({ type, s, layout }: { type: ShopType; s: S; layout: "wide" | "compact" }) {
  const wide = layout === "wide";
  return (
    <div className="sp-scene" data-beat={s.beat} data-layout={layout} data-type={type.id}>
      <Phone width={wide ? 248 : 220} frame="soft" className="sp-device">
        <MenuPhone shop={type.flow} beat={s.beat} />
      </Phone>
      {wide ? <Board shop={type.flow} beat={s.beat} /> : null}
      {type.also ? (
        wide ? (
          <Phone width={248} frame="soft" className="sp-device">
            <CallPhone shop={type.also} beat={s.beat} />
          </Phone>
        ) : (
          <ElmCard shop={type.also} beat={s.beat} />
        )
      ) : null}
    </div>
  );
}

export function ShopFlow({ type }: { type: ShopType }) {
  const run = useMemo(() => script, []);
  return (
    <div className="sp-stage" data-testid={`shop-flow-${type.id}`}>
      <Stage<S>
        key={type.id}
        width={1120}
        height={560}
        compact={{ below: 800, width: 390, height: 700 }}
        fill
        play="once"
        initial={START}
        poster={POSTER}
        script={run}
        cursor={{ at: { wide: "add", compact: "add" }, ripple: true, idle: 500 }}
        accent={type.flow.colour}
        className="sp-stage__fit"
      >
        {(s, _rect, layout) => <Scene type={type} s={s} layout={layout} />}
      </Stage>
    </div>
  );
}
