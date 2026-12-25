"use client";

import { useContext, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type RefObject } from "react";
import { AddButton, AllergenMark, BillHead, BoardHead, Column, DishCard, MenuHead, OrderCard, OrderPage, PayButton, QuietCard, SectionHead, ShopBar, ShopHero, Sidebar, Slip, Ticker, useNames, Words, type DrawnOrder, type Tone } from "@/components/counter-demo/parts";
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
import { L } from "@/components/l";
import { readLang, subscribeLang, type Lang } from "@/lib/lang";
import { PHONE_WORDS } from "@/lib/phone-words";
import type { FlowDish, FlowShop, ShopType } from "@/lib/shop-picker";
import { Bell, Floor, FloorCard } from "./floor";
import "./shop-picker.css";

/**
 * One StageShow for the shop type the visitor picked, and the first thing the
 * home page shows. What the phone and the board look like is in
 * counter-demo/parts.tsx, and the floor plan in floor.tsx; this file is the
 * story. A stall, takeaway or cafe pays by card: the order lands in New once it
 * is paid, staff accept it and mark it ready, and the phone says so. A
 * restaurant's guest orders at the table, to pay at the counter, and the table
 * turns red on the floor plan with its total. Then the guest calls staff, which
 * is Dan Pro: a bell on the table, until staff tap Seen and the phone says so.
 * The end is held for a moment, then the story starts again.
 */

/**
 * 0 the menu, 1 a dish added, 2 the bill open, 3 sending it, 4 paid (or sent):
 * it is with the shop, 5 the order's own page. Then for a card shop 6 being
 * prepared, 7 ready; for a restaurant 6 the choices under Call staff, 7 water
 * asked for, 8 staff have seen it.
 */
type Beat = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
type Tap = { at: Rect; id: number };
type S = { beat: Beat; tap: Tap | null };

const START: S = { beat: 0, tap: null };

/** How long the end is held before the story starts again. */
const HOLD = 3200;

/** The first design is for a column 940 wide and up. The second is a phone's width. */
const WIDE = { width: 1240, height: 620, phone: 280 };
const COMPACT = { width: 390, phone: 262, height: 592, heightWithFloor: 716 };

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
      await a.wait(1200);
      await tap("call");
      await a.wait(140);
      await a.set({ beat: 6 });
      await a.wait(1100);
      await tap("water");
      await a.wait(260);
      await a.set({ beat: 7 });
      await a.wait(1500);
      if (wide) await a.click("seen");
      else {
        await tap("seen");
        await a.wait(140);
      }
      await a.set({ beat: 8 });
      if (wide) await a.move("rest");
      await a.wait(HOLD);
      await a.set({ beat: 0, tap: null });
      return;
    }
    await a.wait(wide ? 700 : 1300);
    if (wide) await a.click("step");
    await a.set({ beat: 6 });
    await a.wait(1200);
    if (wide) await a.click("step");
    await a.set({ beat: 7 });
    if (wide) await a.move("rest");
    await a.wait(HOLD);
    await a.set({ beat: 0, tap: null });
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
  const [name, other] = useNames()(dish.nameEn, dish.nameZh);
  return (
    <li>
      <span className="sp-row__no">{dish.number}</span>
      <span className="sp-row__text">
        <b>{name}</b>
        <span>{other}</span>
        <span className="sp-row__says">{dish.descriptionEn}</span>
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

/** A category's dishes: cards with their photos, or on a menu without photos rows on one card. `adds` marks the category the order is from: its first dish. */
function Dishes({ dishes, adds = false, added = false }: { dishes: readonly FlowDish[]; adds?: boolean; added?: boolean }) {
  const first = (index: number) => adds && index === 0;
  return dishes.every((dish) => dish.thumb) ? (
    <ul className="op-dishes">
      {dishes.map((dish, index) => (
        <DishCard key={dish.nameEn} dish={{ ...dish, name: dish.nameEn, thumb: dish.thumb ?? "" }} added={first(index) && added} target={first(index) ? "add" : undefined} />
      ))}
    </ul>
  ) : (
    <ul className="sp-rows">
      {dishes.map((dish, index) => (
        <DishRow key={dish.nameEn} dish={dish} added={first(index) && added} target={first(index) ? "add" : undefined} />
      ))}
    </ul>
  );
}

function Menu({ shop, added = false }: { shop: FlowShop; added?: boolean }) {
  return (
    <div className="op-menu">
      <ShopHero shop={shop} />
      <MenuHead tabs={shop.tabs} count={shop.dishes.length} />
      <Dishes dishes={shop.dishes} adds added={added} />
      {shop.next ? (
        <div className="sp-next">
          <SectionHead name={shop.tabs[1]} count={shop.next.length} />
          <Dishes dishes={shop.next} />
        </div>
      ) : null}
    </div>
  );
}

/** The customer's phone: the menu, the paper bill, and the order's own page once it is sent. On Dan Pro a table can call staff too. */
function OrderingPhone({ shop, beat }: { shop: FlowShop; beat: Beat }) {
  const words = useContext(Words);
  const names = useNames();
  const order = orderFor(shop);
  const table = shop.pay === "counter" ? shop.tableEn : undefined;
  const sheet = beat >= 5 ? "sent" : beat >= 2 ? "open" : beat >= 1 ? "peek" : "none";
  return (
    <div className="op" style={colourOf(shop)} lang={words === PHONE_WORDS.en ? "en" : "zh-Hant"}>
      <ShopBar shop={shop} says={table ? words.eatIn(table) : words.collection} end={shop.pro ? <DanPro /> : undefined} />
      <Menu shop={shop} added={beat >= 1} />
      <div className="op-dim" data-on={sheet === "open" || sheet === "sent" || undefined} data-state={sheet} />
      <div className="op-sheet" data-state={sheet}>
        <div className="op-sheet__paper">
          <span className="op-sheet__handle" />
          <div className="op-sheet__head" data-target="bill">
            <BillHead open={beat >= 2} count={1} total={order.total} says={beat >= 1 ? <Ticker>+ 1 × {names(order.lines[0].name, order.lines[0].nameZh)[0]}</Ticker> : null} shop={names(shop.nameEn, shop.nameZh)[0]} />
          </div>
          <div className="op-slip">
            <Slip order={order} paid={beat >= 4} table={table} />
          </div>
          <p className="op-hint">{table ? words.payBeforeLeavingHint : words.payToSend}</p>
          <PayButton state={beat >= 4 ? "done" : beat === 3 ? "busy" : "idle"} does={table ? words.send(order.total) : words.pay(order.total)} long={Boolean(table)} did={table ? words.sent : words.paid} />
        </div>
      </div>
      <OrderPage on={beat >= 5} status={table || beat < 6 ? "new" : beat === 6 ? "preparing" : "ready"} order={order} table={table} />
      {shop.pro ? <CallStaff beat={beat} /> : null}
    </div>
  );
}

const DanPro = () => (
  <Badge tone="accent" className="sp-pro">
    Dan Pro
  </Badge>
);

/**
 * Call staff, as on the ordering site: a button in reach above the bill and on
 * the order's page, away while the bill is open; the sheet of choices; and what
 * the phone has heard back, sent and then seen.
 */
function CallStaff({ beat }: { beat: Beat }) {
  const open = beat === 6;
  const words = useContext(Words);
  const [water] = words.calls;
  return (
    <>
      <div className="sp-dock" data-at={beat === 0 || beat >= 5 ? "foot" : beat === 1 ? "bill" : "away"}>
        <States
          align="start"
          className="sp-heard"
          data-on={beat >= 7 || undefined}
          value={beat >= 8 ? "seen" : "sent"}
          states={{
            sent: (
              <span className="sp-said">
                <i />
                {water} · {words.callSent}
              </span>
            ),
            seen: (
              <span className="sp-said" data-seen>
                <Icon name="check" size={16} stroke={2.4} />
                {water} · {words.callSeen}
              </span>
            ),
          }}
        />
        <span className="sp-callbtn" data-target="call">
          <Bell />
          {words.callStaff}
        </span>
      </div>
      <div className="op-dim" data-on={open || undefined} />
      <div className="sp-call" data-open={open || undefined}>
        <div className="sp-call__top">
          <b className="sp-call__title">{words.callTitle}</b>
          <span className="op-close">
            <Icon name="close" size={18} stroke={2.2} />
          </span>
        </div>
        <p>{words.callHint}</p>
        <ul>
          {words.calls.map((label) => (
            <li key={label} data-target={label === water ? "water" : undefined} data-on={(label === water && beat >= 7) || undefined}>
              {label}
            </li>
          ))}
        </ul>
        <span className="sp-call__bill">{words.askForBill}</span>
        <p>{words.askForBillHint}</p>
      </div>
    </>
  );
}

const TONES: readonly Tone[] = ["new", "prep", "ready"];

/** What was on the board before: two orders in each column, then filler. */
const BEFORE: Record<Tone, readonly { no: string; at: string; lines: number[] }[]> = {
  new: [
    { no: "#1856", at: "12:39 (2m)", lines: [92, 70] },
    { no: "#1855", at: "12:37 (4m)", lines: [84, 92, 66] },
  ],
  prep: [
    { no: "#1854", at: "12:32 (9m)", lines: [92, 76, 88] },
    { no: "#1853", at: "12:29 (12m)", lines: [72, 96] },
  ],
  ready: [
    { no: "#1852", at: "12:23 (18m)", lines: [92, 64, 82] },
    { no: "#1851", at: "12:20 (21m)", lines: [80, 92] },
  ],
};

/**
 * The shop's board. Each column has a space for the order, as tall as its
 * ticket, that opens and closes; the ticket itself is one card that crosses
 * from one space to the next.
 */
function Board({ shop, beat }: { shop: FlowShop; beat: Beat }) {
  const order = orderFor(shop);
  const at = beat < 4 ? -1 : beat < 6 ? 0 : beat === 6 ? 1 : 2;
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
                  <OrderCard tone={tone} order={order} />
                </div>
              </Collapse>
              {BEFORE[tone].map(({ no, at: time, lines }) => (
                <QuietCard key={no} tone={tone} no={no} at={time} lines={lines} />
              ))}
              <QuietCard tone={tone} lines={[76, 90, 64]} bare />
            </Column>
          ))}
          <div className="sp-order" data-on={at >= 0 || undefined} style={{ ["--at" as string]: Math.max(0, at) } as CSSProperties}>
            <OrderCard tone={TONES[Math.max(0, at)]} ready={at === 1} order={order} names={{ action: "step" }} />
          </div>
        </div>
      </main>
    </Window>
  );
}

function Scene({ type, s, layout }: { type: ShopType; s: S; layout: "wide" | "compact" }) {
  const wide = layout === "wide";
  const now = { ordered: s.beat >= 4, calling: s.beat === 7, total: orderFor(type.flow).total };
  const shop = wide ? (type.floor ? <Floor floor={type.floor} now={now} /> : <Board shop={type.flow} beat={s.beat} />) : null;
  return (
    <div className="sp-scene" data-beat={s.beat} data-layout={layout}>
      {shop}
      <Phone width={wide ? WIDE.phone : COMPACT.phone} frame="pro" time="12:41" wallpaper="#f4efe4" className="sp-phone">
        <OrderingPhone shop={type.flow} beat={s.beat} />
      </Phone>
      {type.floor && !wide ? <FloorCard floor={type.floor} now={now} /> : null}
      {s.tap ? <span key={s.tap.id} className="dc-tap" style={{ left: s.tap.at.x + s.tap.at.width / 2, top: s.tap.at.y + s.tap.at.height / 2 }} /> : null}
      <span data-target="rest" className="sp-rest" />
    </div>
  );
}

const cardScript = scriptFor(false);
const counterScript = scriptFor(true);

/** The faces load once per page: coming back to the home page need not wait. */
let facesLoaded = false;

/**
 * Holds the stage back until its own faces have loaded. The kit's Roll and
 * Button measure their words once, so a face that arrives late leaves them cut
 * short.
 */
function useFaces(host: RefObject<HTMLDivElement | null>) {
  const [ready, setReady] = useState(facesLoaded);
  useEffect(() => {
    if (facesLoaded) return;
    let live = true;
    let frame = 0;
    const done = () => {
      facesLoaded = true;
      if (live) setReady(true);
    };
    const fonts = document.fonts;
    const probes = [...(host.current?.querySelectorAll<HTMLElement>(".dc-faces > *") ?? [])];
    if (!fonts || !probes.length) return void done();
    const bare = (name: string) => name.trim().replace(/^["']|["']$/g, "");
    const wanted = probes.map((el) => {
      const cs = getComputedStyle(el);
      return { family: bare(cs.fontFamily.split(",")[0]), font: `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}` };
    });
    const declared = () => wanted.every((want) => [...fonts].some((face) => bare(face.family) === want.family));
    const started = performance.now();
    // A stylesheet that declares the faces may still be on its way
    const poll = () => {
      if (declared() || performance.now() - started > 1200) return void Promise.all(wanted.map((want) => fonts.load(want.font))).then(done, done);
      frame = requestAnimationFrame(poll);
    };
    poll();
    const late = setTimeout(done, 3000);
    return () => {
      live = false;
      cancelAnimationFrame(frame);
      clearTimeout(late);
    };
  }, [host]);
  return ready;
}

/** The story in words, for a visitor who cannot see it: one for a shop paid by card, one for the restaurant. */
const CAPTION = {
  card: {
    en: "An animated illustration of Dan in use. A customer adds an item on the shop's ordering page, opens the bill and pays by card. The order appears on the shop's orders board. Staff accept it and mark it ready, and the customer's phone shows that the order is ready to collect.",
    zh: "Dan 使用情況的動畫示意。顧客在店舖的下單網頁加入食品、打開賬單並以銀行卡付款。訂單隨即出現在店舖的訂單板上。職員接單並標示為可取，顧客的手機隨即顯示訂單可以領取。",
  },
  counter: {
    en: "An animated illustration of Dan in use. At Elm & Co, a guest at table 2 adds an item, opens the bill and sends the order, to pay at the counter. On the staff's floor plan, table 2 turns red and shows what is still to pay. The guest then asks for water. A bell shows on the table, a member of staff taps Seen, and the guest's phone shows that staff have seen it.",
    zh: "Dan 使用情況的動畫示意。在 Elm & Co，二號枱的客人加入食品、打開賬單並送出訂單，然後到櫃檯付款。職員的枱位圖上，二號枱隨即轉為紅色，並顯示未付金額。客人其後要求送水，餐桌上顯示鈴鐺，職員按下「收到」後，客人的手機隨即顯示職員已看到。",
  },
};

export function ShopFlow({ type }: { type: ShopType }) {
  const host = useRef<HTMLDivElement>(null);
  const ready = useFaces(host);
  // The stage is drawn only in the browser, so its words can follow the page's language (DAN-231).
  const lang = useSyncExternalStore(subscribeLang, readLang, () => "en" as Lang);
  const counter = type.flow.pay === "counter";
  const caption = CAPTION[type.flow.pay];
  return (
    <figure className="dc-frame sp-stage" data-testid={`shop-flow-${type.id}`}>
      <figcaption className="sr-only">
        <L en={caption.en} zh={caption.zh} />
      </figcaption>
      <div ref={host} className="dc-host" aria-hidden>
        <span className="dc-faces">
          <span>0</span>
          <b>0</b>
          <i>0</i>
          <em>0</em>
        </span>
        {ready ? (
          <Stage<S>
            // In another language the story starts again, measured afresh.
            key={`${type.id}-${lang}`}
            width={WIDE.width}
            height={WIDE.height}
            compact={{ below: 940, width: COMPACT.width, height: type.floor ? COMPACT.heightWithFloor : COMPACT.height }}
            fill
            initial={START}
            poster={{ beat: 7, tap: null }}
            script={counter ? counterScript : cardScript}
            cursor={{ at: { wide: "rest", compact: "rest" }, idle: 500 }}
            className="dc"
          >
            {(s, _rect, layout) => (
              <Words.Provider value={PHONE_WORDS[lang]}>
                <Scene type={type} s={s} layout={layout} />
              </Words.Provider>
            )}
          </Stage>
        ) : (
          <div className="dc-hold" />
        )}
      </div>
    </figure>
  );
}
