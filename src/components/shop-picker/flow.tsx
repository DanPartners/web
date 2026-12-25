"use client";

import { useContext, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type RefObject } from "react";
import { AddButton, AllergenMark, BillHead, DishCard, MenuHead, onBoard, OrderPage, PayButton, SectionHead, ShopBar, ShopHero, Slip, Ticker, Ticket, useNames, Words, type DrawnOrder } from "@/components/counter-demo/parts";
import "@/components/counter-demo/counter-demo.css";
import type { Act } from "@/stageshow/kit/act";
import { Badge } from "@/stageshow/kit/controls/Badge";
import type { Rect } from "@/stageshow/kit/measure";
import { Fly } from "@/stageshow/kit/motion/Fly";
import { States } from "@/stageshow/kit/motion/States";
import { Icon } from "@/stageshow/kit/parts/Icon";
import { Phone } from "@/stageshow/kit/phone";
import { Stage } from "@/stageshow/kit/stage";
import { L } from "@/components/l";
import { readLang, subscribeLang, type Lang } from "@/lib/lang";
import { PHONE_WORDS } from "@/lib/phone-words";
import type { BoardTab, FlowDish, FlowShop, ShopType } from "@/lib/shop-picker";
import { Bell, FloorScreen } from "./floor";
import { OrdersBoard, Tablet } from "./tablet";
import "./flow.css";

/**
 * One StageShow for the shop type the visitor picked: Dan's line, played out.
 * One slip, from their phone to your shop (DAN-287). What the phone and the
 * board look like is in counter-demo/parts.tsx, the shop's tablet in
 * tablet.tsx and the floor plan in floor.tsx; this file is the story.
 *
 * The customer pays and the bill is stamped. Then the same slip leaves the
 * phone, turns over on the way, and comes down on the shop's screen as its
 * ticket. Staff accept it and mark it ready, and the phone says so. A
 * restaurant's guest orders at the table, to pay at the counter: the slip goes
 * to the table on the floor plan, which turns red with its total. Then the
 * guest calls staff, which is Dan Pro: a bell on the table, until staff tap
 * Seen and the phone says so. The end is held for a moment, then the story
 * starts again.
 */

/**
 * 0 the menu, 1 a dish added, 2 the bill open, 3 sending it, 4 paid (or sent)
 * and stamped, 5 the order's own page. Then for a card shop 6 being prepared,
 * 7 ready; for a restaurant 6 the choices under Call staff, 7 water asked for,
 * 8 staff have seen it.
 */
type Beat = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
type Tap = { at: Rect; id: number };
/** Where the slip is: on the phone, lifted off it, on its way, or with the shop. */
type SlipAt = "phone" | "lifted" | "flying" | "shop";
type S = { beat: Beat; tap: Tap | null; slip: SlipAt; from: Rect; to: Rect };

const NOWHERE: Rect = { x: 0, y: 0, width: 0, height: 0 };
const START: S = { beat: 0, tap: null, slip: "phone", from: NOWHERE, to: NOWHERE };

/** How long the end is held before the story starts again, and how long the slip is on its way. */
const HOLD = 3200;
const FLIGHT = 820;

/**
 * The first design is for a column 560 wide and up: the customer's phone in
 * front of the shop's tablet. The second is a phone's width: the customer's
 * phone, and the tablet comes up over its lower half once the order is paid.
 */
const WIDE = { width: 640, height: 668, phone: { x: 0, y: 36, width: 296 }, tablet: { x: 280, y: 96, width: 360, height: 508 } };
const COMPACT = { width: 390, height: 644, phone: { x: 47, y: 8, width: 296 }, tablet: { x: 10, y: 322, width: 370, height: 400 } };

/** The phone's screen is 402 points in a body of 428, so this is what one of its points takes. */
const PHONE_BODY = 428;
/** The bill's type on the phone, in its points: counter-demo.css, `.op-slip`. */
const BILL_TYPE = 20.885;
/** The ticket's width on the board, in the dashboard's points. */
const TICKET = 366;

/** Which of the four steps under the demo is playing. */
const stepOf = (beat: Beat, slip: SlipAt, counter: boolean) => (beat < 2 ? 0 : slip === "phone" || slip === "lifted" ? 1 : counter ? (beat < 6 ? 2 : 3) : beat < 7 ? 2 : 3);

const scriptFor = (counter: boolean) =>
  async function script(a: Act<S>) {
    const tap = (name: string) => a.set((s) => ({ tap: { at: a.rect(name), id: (s.tap?.id ?? 0) + 1 } }));
    const wide = a.layout === "wide";
    await a.wait(800);
    await tap("add");
    await a.wait(140);
    await a.set({ beat: 1 });
    await a.wait(1000);
    await tap("bill");
    await a.wait(140);
    await a.set({ beat: 2 });
    await a.wait(1100);
    await tap("pay");
    await a.set({ beat: 3 });
    await a.wait(700);
    await a.set({ beat: 4 });
    await a.wait(1050);
    // The slip is lifted off the phone where it lies, and the phone goes on to the order's page.
    // On a phone's width the shop's tablet comes up under it first.
    a.mark("lift");
    await a.set({ slip: "lifted", from: a.rect("slip"), beat: 5 });
    await a.wait(wide ? 180 : 640);
    await a.set({ slip: "flying", to: a.rect(counter ? "table" : "ticket") });
    // A moment more than the flight, so that it has stopped when the ticket takes its place.
    await a.wait(FLIGHT + 60);
    await a.set({ slip: "shop" });
    a.mark("landed");
    if (counter) {
      await a.wait(1500);
      await tap("call");
      await a.wait(140);
      await a.set({ beat: 6 });
      await a.wait(1150);
      await tap("water");
      await a.wait(260);
      await a.set({ beat: 7 });
      await a.wait(1500);
      await tap("seen");
      await a.wait(140);
      await a.set({ beat: 8 });
    } else {
      await a.wait(1250);
      await tap("step");
      await a.wait(140);
      await a.set({ beat: 6 });
      await a.wait(1500);
      await tap("step");
      await a.wait(140);
      await a.set({ beat: 7 });
    }
    await a.wait(HOLD);
    await a.set(START);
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

/** The customer's phone: the menu, the paper bill, and the order's own page once it is sent. The slip leaves it when it is `away`. On Dan Pro a table can call staff too. */
function OrderingPhone({ shop, beat, away }: { shop: FlowShop; beat: Beat; away: boolean }) {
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
          <div className="op-slip" data-away={away || undefined}>
            <Slip order={order} paid={beat >= 4} table={table} target="slip" />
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

/**
 * The slip on its way. It leaves the phone as the customer's bill, turns over,
 * and comes down as the shop's ticket, each side drawn at the size it has at
 * its own end. A table's slip goes to the table on the floor plan instead.
 */
function SlipOnItsWay({ shop, s, phone }: { shop: FlowShop; s: S; phone: number }) {
  const order = orderFor(shop);
  const counter = shop.pay === "counter";
  return (
    <Fly from={s.from} to={s.to} go={s.slip === "flying"} held={s.slip === "lifted"} duration={FLIGHT} className="fly">
      <div className="fly__slip" data-to={counter ? "table" : "board"} style={{ width: s.from.width, height: s.from.height, ["--flight" as string]: `${FLIGHT}ms` } as CSSProperties}>
        <div className="fly__side fly__bill" style={{ fontSize: (BILL_TYPE * phone) / PHONE_BODY }}>
          <Slip order={order} paid table={counter ? shop.tableEn : undefined} />
        </div>
        {counter ? null : (
          <div className="fly__side fly__ticket">
            <div style={{ width: TICKET, transform: `scale(${s.from.width / TICKET})` }}>
              <Ticket order={onBoard(order)} tab="new" />
            </div>
          </div>
        )}
      </div>
    </Fly>
  );
}

function Scene({ type, s, layout, onStep }: { type: ShopType; s: S; layout: "wide" | "compact"; onStep?: (step: number) => void }) {
  const { phone, tablet } = layout === "wide" ? WIDE : COMPACT;
  const shop = type.flow;
  const counter = shop.pay === "counter";
  const landed = s.slip === "shop";
  const tab: BoardTab = s.beat < 6 ? "new" : s.beat === 6 ? "prep" : "ready";
  const step = stepOf(s.beat, s.slip, counter);
  useEffect(() => onStep?.(step), [onStep, step]);
  return (
    <div className="sc" data-beat={s.beat} data-layout={layout} data-slip={s.slip}>
      <span className="sc-name" style={{ left: phone.x, width: phone.width }}>
        <L en="Their phone" zh="顧客的手機" />
      </span>
      <span className="sc-name" style={{ left: tablet.x, width: tablet.width, top: tablet.y - 36 }}>
        <L en="Your shop" zh="你的店舖" />
      </span>
      <div className="sc-tablet" style={{ left: tablet.x, top: tablet.y }}>
        <Tablet width={tablet.width} height={tablet.height}>
          {type.floor ? (
            <FloorScreen floor={type.floor} now={{ ordered: landed, calling: s.beat === 7, total: orderFor(shop).total }} />
          ) : type.board ? (
            <OrdersBoard board={type.board} order={orderFor(shop)} tab={tab} space={landed || s.slip === "flying"} landed={landed} />
          ) : null}
        </Tablet>
      </div>
      <div className="sc-phone" style={{ left: phone.x, top: phone.y }}>
        <Phone width={phone.width} frame="pro" time="12:41" wallpaper="#f4efe4">
          <OrderingPhone shop={shop} beat={s.beat} away={s.slip !== "phone"} />
        </Phone>
      </div>
      {type.dish && layout === "wide" ? (
        // The end of the story: what was ordered.
        // eslint-disable-next-line @next/next/no-img-element
        <img className="sc-dish" data-on={(!counter && s.beat === 7) || undefined} src={type.dish.src} alt="" width={type.dish.width} height={type.dish.height} style={{ aspectRatio: type.dish.width / type.dish.height }} />
      ) : null}
      {s.slip === "lifted" || s.slip === "flying" ? <SlipOnItsWay shop={shop} s={s} phone={phone.width} /> : null}
      {s.tap ? <span key={s.tap.id} className="dc-tap" style={{ left: s.tap.at.x + s.tap.at.width / 2, top: s.tap.at.y + s.tap.at.height / 2 }} /> : null}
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
    en: "An animated illustration of Dan in use. A customer adds an item on the shop's ordering page, opens the bill and pays by card. The paid slip leaves the phone and lands on the shop's orders board as a ticket. Staff accept it and mark it ready, and the customer's phone shows that the order is ready to collect.",
    zh: "Dan 使用情況的動畫示意。顧客在店舖的下單網頁加入食品、打開賬單並以銀行卡付款。已付款的單據隨即離開手機，成為店舖訂單板上的單據。職員接單並標示為可取，顧客的手機隨即顯示訂單可以領取。",
  },
  counter: {
    en: "An animated illustration of Dan in use. At Elm & Co, a guest at table 2 adds an item, opens the bill and sends the order, to pay at the counter. On the staff's floor plan, table 2 turns red and shows what is still to pay. The guest then asks for water. A bell shows on the table, a member of staff taps Seen, and the guest's phone shows that staff have seen it.",
    zh: "Dan 使用情況的動畫示意。在 Elm & Co，二號枱的客人加入食品、打開賬單並送出訂單，然後到櫃檯付款。職員的枱位圖上，二號枱隨即轉為紅色，並顯示未付金額。客人其後要求送水，餐桌上顯示鈴鐺，職員按下「收到」後，客人的手機隨即顯示職員已看到。",
  },
};

export function ShopFlow({ type, onStep }: { type: ShopType; onStep?: (step: number) => void }) {
  const host = useRef<HTMLDivElement>(null);
  const ready = useFaces(host);
  // The stage is drawn only in the browser, so its words can follow the page's language (DAN-231).
  const lang = useSyncExternalStore(subscribeLang, readLang, () => "en" as Lang);
  const counter = type.flow.pay === "counter";
  const caption = CAPTION[type.flow.pay];
  return (
    <figure className="dc-frame" data-testid={`shop-flow-${type.id}`}>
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
            compact={{ below: 560, width: COMPACT.width, height: COMPACT.height }}
            fill
            // It stands whole on the page's own ground.
            unframed
            initial={START}
            poster={{ ...START, beat: 7, slip: "shop" }}
            script={counter ? counterScript : cardScript}
            className="dc"
          >
            {(s, _rect, layout) => (
              <Words.Provider value={PHONE_WORDS[lang]}>
                <Scene type={type} s={s} layout={layout} onStep={onStep} />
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
