"use client";

import type { CSSProperties } from "react";
import { AddButton, AllergenMark, BillHead, BoardHead, Column, DishCard, MenuHead, OrderCard, OrderPage, PayButton, QuietCard, ShopBar, ShopHero, Sidebar, Slip, Ticker, type DrawnOrder, type Tone } from "@/components/counter-demo/parts";
import "@/components/counter-demo/counter-demo.css";
import type { Act } from "@/stageshow/kit/act";
import { Badge } from "@/stageshow/kit/controls/Badge";
import type { Rect } from "@/stageshow/kit/measure";
import { Collapse } from "@/stageshow/kit/motion/Collapse";
import { States } from "@/stageshow/kit/motion/States";
import { Icon } from "@/stageshow/kit/parts/Icon";
import { Phone } from "@/stageshow/kit/phone";
import { Stage } from "@/stageshow/kit/stage";
import { Window } from "@/stageshow/kit/window";
import type { FlowDish, FlowShop, ShopType } from "@/lib/shop-picker";
import "./shop-picker.css";

/**
 * One StageShow for the shop type the visitor picked. The phone and the board
 * are the hero demo's own (counter-demo/parts.tsx); this file is the story. A
 * stall, takeaway or cafe pays by card: the order lands in New once it is
 * paid, staff accept it and mark it ready, and the phone says so. A restaurant
 * orders at the table and pays at the counter, so its order waits in New, To
 * pay. Elm & Co, beside it, is the Dan Pro call from the table.
 */

/**
 * 0 the menu, 1 a dish added, 2 the bill open, 3 sending it, 4 paid (or sent):
 * it is on the board, 5 the order's own page, 6 being prepared, 7 ready.
 * A restaurant ends at 6, where the call from the other table has been seen.
 */
type Beat = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;
type Tap = { at: Rect; id: number };
type S = { beat: Beat; tap: Tap | null };

const START: S = { beat: 0, tap: null };

/** The first design is for a column 940 wide and up, as the hero's is. The second is a phone's width. */
const WIDE = { width: 1240, height: 620, phone: 280 };
const COMPACT = { width: 390, phone: 262, height: 592, heightWithCall: 716 };

const scriptFor = (counter: boolean) =>
  async function script(a: Act<S>) {
    const tap = (name: string) => a.set((s) => ({ tap: { at: a.rect(name), id: (s.tap?.id ?? 0) + 1 } }));
    const wide = a.layout === "wide";
    await a.wait(700);
    await tap("add");
    await a.wait(140);
    await a.set({ beat: 1 });
    await a.wait(1000);
    await tap("bill");
    await a.wait(140);
    await a.set({ beat: 2 });
    await a.wait(1050);
    await tap("pay");
    await a.set({ beat: 3 });
    await a.wait(750);
    await a.set({ beat: 4 });
    await a.wait(1150);
    await a.set({ beat: 5 });
    if (counter) {
      await a.wait(1300);
      await a.set({ beat: 6 });
      return;
    }
    await a.wait(wide ? 700 : 1300);
    if (wide) await a.click("step");
    await a.set({ beat: 6 });
    await a.wait(1200);
    if (wide) await a.click("step");
    await a.set({ beat: 7 });
    if (wide) await a.move("rest");
  };

/** The order this shop's customer sends: one of the first dish. */
const orderFor = (shop: FlowShop): DrawnOrder => ({
  no: "#1857",
  shop,
  lines: shop.dishes.slice(0, 1).map((dish) => ({ qty: 1, number: dish.number, name: dish.nameEn, nameZh: dish.nameZh, price: dish.price, thumb: dish.thumb })),
  total: shop.dishes[0]?.price ?? "",
});

const colourOf = (shop: FlowShop) => ({ ["--shop" as string]: shop.colour }) as CSSProperties;

/** A dish on a menu without photos: a row on one card. Without options, the + becomes how many. */
function DishRow({ dish, added, target }: { dish: FlowDish; added: boolean; target?: string }) {
  return (
    <li>
      <span className="sp-row__no">{dish.number}</span>
      <span className="sp-row__text">
        <b>{dish.nameEn}</b>
        <span>{dish.nameZh}</span>
        <span>{dish.descriptionEn}</span>
        <AllergenMark />
      </span>
      <span className="sp-row__end">
        <b>{dish.price}</b>
        <span className="sp-qty" data-on={added || undefined}>
          <span className="sp-qty__less">−</span>
          <span>1</span>
          <AddButton target={target} />
        </span>
      </span>
    </li>
  );
}

function Menu({ shop, added = false }: { shop: FlowShop; added?: boolean }) {
  return (
    <div className="op-menu">
      <ShopHero shop={shop} says={shop.heroEn} />
      <MenuHead tabs={shop.tabs} on={shop.tab} count={shop.count} />
      {shop.dishes.every((dish) => dish.thumb) ? (
        <ul className="op-dishes">
          {shop.dishes.map((dish, index) => (
            <DishCard key={dish.nameEn} dish={{ ...dish, name: dish.nameEn, thumb: dish.thumb ?? "" }} added={index === 0 && added} target={index === 0 ? "add" : undefined} />
          ))}
        </ul>
      ) : (
        <ul className="sp-rows">
          {shop.dishes.map((dish, index) => (
            <DishRow key={dish.nameEn} dish={dish} added={index === 0 && added} target={index === 0 ? "add" : undefined} />
          ))}
        </ul>
      )}
    </div>
  );
}

/** The customer's phone: the menu, the paper bill, and the order's own page once it is sent. */
function OrderingPhone({ shop, beat }: { shop: FlowShop; beat: Beat }) {
  const order = orderFor(shop);
  const table = shop.pay === "counter" ? shop.tableEn : undefined;
  const sheet = beat >= 5 ? "sent" : beat >= 2 ? "open" : beat >= 1 ? "peek" : "none";
  return (
    <div className="op" style={colourOf(shop)}>
      <ShopBar shop={shop} says={shop.whereEn} />
      <Menu shop={shop} added={beat >= 1} />
      <div className="op-dim" data-on={sheet === "open" || sheet === "sent" || undefined} data-state={sheet} />
      <div className="op-sheet" data-state={sheet}>
        <div className="op-sheet__paper">
          <span className="op-sheet__handle" />
          <div className="op-sheet__head" data-target="bill">
            <BillHead open={beat >= 2} count={1} total={order.total} says={beat >= 1 ? <Ticker>+ 1 × {order.lines[0]?.name}</Ticker> : null} shop={shop.nameEn} />
          </div>
          <div className="op-slip">
            <Slip order={order} paid={beat >= 4} table={table} />
          </div>
          <p className="op-hint">{table ? "Pay at the counter after you order. The shop starts your order once you have paid." : "Pay to send your order to the shop."}</p>
          <PayButton state={beat >= 4 ? "done" : beat === 3 ? "busy" : "idle"} does={table ? "Send" : `Pay ${order.total}`} did={table ? "Sent" : "Paid"} />
        </div>
      </div>
      <OrderPage on={beat >= 5} status={beat >= 7 ? "ready" : beat === 6 && !table ? "preparing" : "new"} order={order} table={table} />
    </div>
  );
}

function Bell() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9M10.2 20a2 2 0 0 0 3.6 0M3 7.5A8 8 0 0 1 5.2 3.4M21 7.5a8 8 0 0 0-2.2-4.1" />
    </svg>
  );
}

const DanPro = () => (
  <Badge tone="accent" className="sp-pro">
    Dan Pro
  </Badge>
);

/** How a call reads once it is made: sent, then seen. */
const CallSaid = ({ seen }: { seen: boolean }) => (
  <States
    align="start"
    value={seen ? "seen" : "sent"}
    states={{
      sent: (
        <span className="sp-said">
          <i />
          Water · Sent
        </span>
      ),
      seen: (
        <span className="sp-said" data-seen>
          <Icon name="check" size={16} stroke={2.4} />
          Water · Staff have seen it
        </span>
      ),
    }}
  />
);

const CallButton = () => (
  <span className="sp-callbtn">
    <Bell />
    Call staff
  </span>
);

/** The other restaurant's phone: a guest asks for water from the table, and hears that staff have seen it. */
function CallPhone({ shop, beat }: { shop: FlowShop; beat: Beat }) {
  const open = beat < 3;
  return (
    <div className="op" style={colourOf(shop)}>
      <ShopBar shop={shop} says={shop.whereEn} end={<DanPro />} />
      <Menu shop={shop} />
      <div className="sp-dock">
        <CallSaid seen={beat >= 6} />
        <CallButton />
      </div>
      <div className="op-dim" data-on={open || undefined} />
      <div className="sp-call" data-open={open || undefined}>
        <b className="sp-call__title">What can we bring you?</b>
        <p>Staff see it on their screen. You can keep ordering.</p>
        <ul>
          {["Water", "Cutlery", "Napkins", "Someone to come over"].map((label) => (
            <li key={label} data-on={(label === "Water" && beat >= 2) || undefined}>
              {label}
            </li>
          ))}
        </ul>
        <span className="sp-call__bill">Ask for the bill</span>
        <p>Staff bring the bill to your table. You can still order until then.</p>
      </div>
    </div>
  );
}

/** The same call where there is no room for a second phone. */
function CallCard({ shop, beat }: { shop: FlowShop; beat: Beat }) {
  return (
    <div className="op sp-callcard" style={colourOf(shop)}>
      <ShopBar shop={shop} says={shop.whereEn} end={<DanPro />} />
      <div className="sp-callcard__row">
        <CallButton />
        <CallSaid seen={beat >= 6} />
      </div>
    </div>
  );
}

const TONES: readonly Tone[] = ["new", "prep", "ready"];

/** What was on the board before: two orders in each column, then filler. */
const BEFORE: Record<Tone, readonly { no: string; at: string; channel: string; table: string; lines: number[] }[]> = {
  new: [
    { no: "#1856", at: "12:39 (2m)", channel: "Collection", table: "Table 7", lines: [92, 70] },
    { no: "#1855", at: "12:37 (4m)", channel: "Collection", table: "Table 1", lines: [84, 92, 66] },
  ],
  prep: [
    { no: "#1854", at: "12:32 (9m)", channel: "Collection", table: "Table 9", lines: [92, 76, 88] },
    { no: "#1853", at: "12:29 (12m)", channel: "Collection", table: "Table 3", lines: [72, 96] },
  ],
  ready: [
    { no: "#1852", at: "12:23 (18m)", channel: "Collection", table: "Table 6", lines: [92, 64, 82] },
    { no: "#1851", at: "12:20 (21m)", channel: "Collection", table: "Table 8", lines: [80, 92] },
  ],
};

/**
 * The shop's board. Each column has a space for the order, as tall as its
 * ticket, that opens and closes; the ticket itself is one card that crosses
 * from one space to the next.
 */
function Board({ shop, beat }: { shop: FlowShop; beat: Beat }) {
  const order = orderFor(shop);
  const table = shop.pay === "counter" ? shop.tableEn : undefined;
  const at = beat < 4 ? -1 : table || beat < 6 ? 0 : beat === 6 ? 1 : 2;
  const card = { order, table, held: Boolean(table) };
  return (
    <Window url="online.dan.partners" className="sp-window">
      <Sidebar />
      <main className="dc-main">
        <BoardHead />
        <div className="sp-board">
          {TONES.map((tone, index) => (
            <Column key={tone} tone={tone} count={2 + (at === index ? 1 : 0)}>
              <Collapse open={at === index} reveal="drop">
                <div className="dc-gap" data-hidden>
                  <OrderCard tone={tone} {...card} />
                </div>
              </Collapse>
              {BEFORE[tone].map(({ no, at: time, channel, table: seat, lines }) => (
                <QuietCard key={no} tone={tone} no={no} at={time} channel={channel} table={table ? seat : undefined} lines={lines} />
              ))}
              <QuietCard tone={tone} lines={[76, 90, 64]} bare />
            </Column>
          ))}
          <div className="sp-order" data-on={at >= 0 || undefined} style={{ ["--at" as string]: Math.max(0, at) } as CSSProperties}>
            <OrderCard tone={TONES[Math.max(0, at)]} ready={at === 1} {...card} names={{ action: "step" }} />
          </div>
        </div>
      </main>
    </Window>
  );
}

function Scene({ type, s, layout }: { type: ShopType; s: S; layout: "wide" | "compact" }) {
  const wide = layout === "wide";
  const phone = { width: wide ? WIDE.phone : COMPACT.phone, frame: "pro", time: "12:41", wallpaper: "#f4efe4" } as const;
  return (
    <div className="sp-scene" data-beat={s.beat} data-layout={layout} data-also={type.also ? "" : undefined}>
      {wide ? <Board shop={type.flow} beat={s.beat} /> : null}
      <Phone {...phone} className="sp-phone">
        <OrderingPhone shop={type.flow} beat={s.beat} />
      </Phone>
      {type.also && wide ? (
        <Phone {...phone} className="sp-phone sp-phone--also">
          <CallPhone shop={type.also} beat={s.beat} />
        </Phone>
      ) : null}
      {type.also && !wide ? <CallCard shop={type.also} beat={s.beat} /> : null}
      {s.tap ? <span key={s.tap.id} className="dc-tap" style={{ left: s.tap.at.x + s.tap.at.width / 2, top: s.tap.at.y + s.tap.at.height / 2 }} /> : null}
      <span data-target="rest" className="sp-rest" />
    </div>
  );
}

const cardScript = scriptFor(false);
const counterScript = scriptFor(true);

export function ShopFlow({ type }: { type: ShopType }) {
  const counter = type.flow.pay === "counter";
  return (
    <div className="dc-frame sp-stage" data-testid={`shop-flow-${type.id}`}>
      <div className="dc-host">
        <Stage<S>
          key={type.id}
          width={WIDE.width}
          height={WIDE.height}
          compact={{ below: 940, width: COMPACT.width, height: type.also ? COMPACT.heightWithCall : COMPACT.height }}
          fill
          play="once"
          initial={START}
          poster={{ beat: counter ? 6 : 7, tap: null }}
          script={counter ? counterScript : cardScript}
          cursor={{ at: { wide: "rest", compact: "rest" }, idle: 500 }}
          className="dc"
        >
          {(s, _rect, layout) => <Scene type={type} s={s} layout={layout} />}
        </Stage>
      </div>
    </div>
  );
}
