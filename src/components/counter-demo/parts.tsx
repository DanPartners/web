import type { ReactNode } from 'react'
import { Badge } from '@/stageshow/kit/controls/Badge'
import { Button } from '@/stageshow/kit/controls/Button'
import { Segmented } from '@/stageshow/kit/controls/Segmented'
import { Collapse } from '@/stageshow/kit/motion/Collapse'
import { Roll } from '@/stageshow/kit/motion/Roll'
import { States } from '@/stageshow/kit/motion/States'
import { Icon } from '@/stageshow/kit/parts/Icon'
import { Spinner } from '@/stageshow/kit/parts/Spinner'
import { Bar } from '@/stageshow/kit/window'

// Dan's two apps as the home page draws them: the customer's phone, after the
// ordering site (DanPartners/order: menu-screen.tsx, bill-sheet.tsx,
// order-status.tsx), and the shop's orders board, after the dashboard
// (DanPartners/dashboard: orders-board.tsx). The hero's demo and the demo under
// "Which shop type best fits?" are made of these same parts, so a change to how
// the apps look is made here once. Their styles are in counter-demo.css, under
// the class `dc`.

/** Where an order is on the shop's board */
export type Tone = 'new' | 'prep' | 'ready'
/** Where an order is, as the customer's phone tells it */
export type Status = 'new' | 'preparing' | 'ready'

/** An order as the slip, the ticket and the order's own page draw it. */
export type DrawnOrder = {
  /** It is part of the illustration, not a count of orders. */
  no: string
  shop: { nameEn: string; colour: string }
  lines: readonly { qty: number; number: number; name: string; nameZh: string; price: string; thumb?: string }[]
  total: string
}

/* ---- The shop's board ---- */

/** Paid, in green, beside an order's number: the board's own tag */
export const Paid = () => (
  <Badge tone="success" className="dc-paid">
    Paid
  </Badge>
)

/** To pay, in amber: a table's order that is paid for at the counter */
const ToPay = () => <Badge className="dc-paid dc-paid--to">To pay</Badge>

/** The order the story is about, as it is drawn in a column and in flight,
 * after the dashboard's ticket: the number with Paid beside it, its stage as a
 * dot, each item by its number with both names, and one row at the foot: the
 * total, and the one step it waits for. That reads as the column asks: Accept
 * in New, Ready once it is being prepared, Collected once it is ready. A
 * table's order names its table. One still `held` to be paid lies flat and
 * grey, and its step is Mark Paid. */
export function OrderCard({ tone, ready = false, names, order, table, held = false }: { tone: Tone; ready?: boolean; names?: { card?: string; action?: string }; order: DrawnOrder; table?: string; held?: boolean }) {
  const action = tone === 'ready' ? 'collect' : tone === 'prep' && ready ? 'ready' : 'accept'
  return (
    <div className="dc-slip" data-target={names?.card} data-held={held || undefined}>
      <div className="dc-card" data-tone={tone}>
        <div className="dc-card__top">
          <span className="dc-card__no">{order.no}</span>
          {held ? <ToPay /> : <Paid />}
          <span className="dc-card__age">12:41 (now)</span>
        </div>
        <div className="dc-card__meta">
          <i className="dc-dot" />
          {table ? 'Online' : 'Online · Collection'}
        </div>
        {table && <div className="dc-card__table">{table}</div>}
        <div className="dc-card__lines">
          {order.lines.map((l) => (
            <div key={l.name} className="dc-card__line">
              <span className="dc-card__item">{l.number}</span>
              <span className="dc-card__dish">
                {l.name} <i>{l.nameZh}</i>
              </span>
              <span className="dc-card__qty">×{l.qty}</span>
            </div>
          ))}
        </div>
        <div className="dc-card__foot">
          <span className="dc-amount">{order.total}</span>
          {held ? (
            <Button variant="primary" className="dc-step dc-step--paid" data-target={names?.action}>
              Mark Paid
            </Button>
          ) : (
            // One button whose words change on it, in a box that holds the longer
            <Button variant="primary" className="dc-step" data-target={names?.action}>
              <States value={action} states={{ accept: 'Accept', ready: 'Ready', collect: 'Collected' }} />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

/** An order that was there before the story. Its number, its time and how it
 * leaves are real and the rest is filler. */
export function QuietCard({ tone, no, channel, table, at, lines, bare }: { tone: Tone; no?: string; channel?: string; table?: string; at?: string; lines: number[]; bare?: boolean }) {
  return (
    <div className="dc-slip">
      <div className="dc-card" data-tone={tone}>
        {bare ? (
          <>
            <div className="dc-card__top">
              <Bar w={52} h={12} r={3} tone={4} />
              <Bar w={34} h={6} tone={2} />
            </div>
            <div className="dc-card__meta">
              <i className="dc-dot" />
              <Bar w={84} h={6} tone={2} />
            </div>
          </>
        ) : (
          <>
            <div className="dc-card__top">
              <span className="dc-card__no">{no}</span>
              <Paid />
              <span className="dc-card__age">{at}</span>
            </div>
            <div className="dc-card__meta">
              <i className="dc-dot" />
              {table ? 'Online' : `Online · ${channel}`}
            </div>
            {table && <div className="dc-card__table">{table}</div>}
          </>
        )}
        <div className="dc-card__lines">
          {lines.map((w, i) => (
            <div key={i} className="dc-card__line" data-filler>
              <Bar w={7} h={6} tone={4} />
              <Bar w={w} h={6} tone={3} />
              <Bar w={10} h={6} tone={2} />
            </div>
          ))}
        </div>
        <div className="dc-card__foot">
          <Bar w={44} h={9} r={3} tone={4} />
          <span className="dc-step dc-step--quiet" />
        </div>
      </div>
    </div>
  )
}

/** The board's columns, named as the dashboard names them, in both languages */
const COLUMN: Record<Tone, { en: string; zh: string }> = {
  new: { en: 'New', zh: '新單' },
  prep: { en: 'Preparing', zh: '製作中' },
  ready: { en: 'Ready', zh: '可取' },
}

/** A column's title: its dot, its name in both languages, and how many are in it */
export function ColumnHead({ tone, count }: { tone: Tone; count: number }) {
  return (
    <header className="dc-col__head">
      <i className="dc-dot" />
      <span className="dc-col__label">
        {COLUMN[tone].en} <i>{COLUMN[tone].zh}</i>
      </span>
      <span className="dc-col__count">
        <Roll>{String(count)}</Roll>
      </span>
    </header>
  )
}

export function Column({ tone, count, children }: { tone: Tone; count: number; children: ReactNode }) {
  return (
    <section className="dc-col" data-tone={tone}>
      <ColumnHead tone={tone} count={count} />
      <div className="dc-col__list">{children}</div>
    </section>
  )
}

/** The page's title, in both languages, and the board's own switch */
export const BoardHead = () => (
  <div className="dc-head">
    <span className="dc-title">
      Orders <i>訂單</i>
    </span>
    <Segmented className="dc-view" items={['Board', 'List']} value={0} />
  </div>
)

/** The dashboard's sidebar. The phone covers it, so its words are filler. */
export const Sidebar = () => (
  <aside className="dc-side">
    {[64, 78, 52, 70, 58, 84, 62].map((w, i) => (
      <div key={i} className="dc-nav" data-on={i === 0 || undefined}>
        <Bar w={w} h={6} tone={i === 0 ? 4 : 2} />
      </div>
    ))}
  </aside>
)

/* ---- The customer's phone ---- */

/** The arrow on the ordering site's main button */
export function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

function SearchGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4 4" />
    </svg>
  )
}

/** Beside "Allergens" on a dish */
function InfoGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 11v5.5M12 7.6v.1" />
    </svg>
  )
}

function Plus() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

/** The shop's own bar: its logo, its name in both languages, and what the
 * order is for. `end` takes the place of the language switch. */
export function ShopBar({ shop, says, end }: { shop: { nameEn: string; nameZh: string; logo: string }; says: string; end?: ReactNode }) {
  return (
    <header className="op-bar">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={shop.logo} alt="" width={44} height={44} />
      <span className="op-bar__who">
        <span className="op-bar__name">
          {shop.nameEn} <i>{shop.nameZh}</i>
        </span>
        <span className="op-bar__for">
          <i className="op-dot" />
          {says}
        </span>
      </span>
      {end ?? (
        <span className="op-lang">
          <b>EN</b>
          <span>中文</span>
        </span>
      )}
    </header>
  )
}

/** The shop's name on its own colour */
export function ShopHero({ shop, says }: { shop: { nameEn: string; nameZh: string }; says: string }) {
  return (
    <section className="op-hero">
      <span className="op-open">
        <i />
        Open now
      </span>
      <strong>{shop.nameEn}</strong>
      <span className="op-hero__zh">{shop.nameZh}</span>
      <p>{says}</p>
    </section>
  )
}

type Name = { en: string; zh: string }

/** The menu's categories, with the one in view raised, and that one's title over its dishes */
export function MenuHead({ tabs, on = 0, count }: { tabs: readonly [Name, Name]; on?: 0 | 1; count: number }) {
  return (
    <>
      <nav className="op-tabs">
        <span className="op-tabs__track">
          {tabs.map((tab, i) =>
            i === on ? (
              <b key={tab.en}>
                {tab.en} <i>{tab.zh}</i>
              </b>
            ) : (
              <span key={tab.en}>
                {tab.en} <i>{tab.zh}</i>
              </span>
            ),
          )}
        </span>
        <span className="op-search">
          <SearchGlyph />
        </span>
      </nav>
      <div className="op-sec">
        <b>
          {tabs[on].en} <i>{tabs[on].zh}</i>
        </b>
        <span>{count} on the menu</span>
      </div>
    </>
  )
}

/** "Allergens", on a dish that lists them */
export const AllergenMark = () => (
  <span className="op-dish__mark">
    <InfoGlyph />
    Allergens
  </span>
)

/** The round + that adds a dish */
export const AddButton = ({ target }: { target?: string }) => (
  <span className="op-plus" data-target={target}>
    <Plus />
  </span>
)

/** A dish as a card with its photo, on a menu that has photos */
export function DishCard({ dish, added, target }: { dish: { number: number; name: string; nameZh: string; price: string; thumb: string }; added: boolean; target?: string }) {
  return (
    <li>
      <div className="op-dish__photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={dish.thumb} alt="" width={163} height={163} />
        <span className="op-dish__no">{dish.number}</span>
        {added && <span className="op-dish__in">1 in your order</span>}
      </div>
      <div className="op-dish__text">
        <span className="op-dish__name">{dish.name}</span>
        <span className="op-dish__zh">{dish.nameZh}</span>
        <AllergenMark />
        <span className="op-dish__foot">
          <span>from {dish.price}</span>
          <AddButton target={target} />
        </span>
      </div>
    </li>
  )
}

/** The top of the bill: at the foot of the menu how many and how much, and once it is open what it is */
export function BillHead({ open, count, total, says, shop }: { open: boolean; count: number; total: string; says: ReactNode; shop: string }) {
  return (
    <States
      value={open ? 'open' : 'peek'}
      states={{
        peek: (
          <span className="op-peek">
            <span>
              <b>
                Your bill · <Roll>{count === 1 ? '1 item' : `${count} items`}</Roll>
              </b>
              <span className="op-peek__hint">{says}</span>
            </span>
            <strong>
              <Roll>{total}</Roll>
            </strong>
          </span>
        ),
        open: (
          <span className="op-peek">
            <span>
              <b>Your bill</b>
              <span className="op-peek__hint">{shop} · Not sent yet</span>
            </span>
            <span className="op-close">
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round">
                <path d="M4 6l4 4 4-4" />
              </svg>
            </span>
          </span>
        ),
      }}
    />
  )
}

/** What the bill prints as a dish is added to it */
export const Ticker = ({ children }: { children: ReactNode }) => <span className="op-ticker">{children}</span>

export type Pay = 'idle' | 'busy' | 'done'

/** The bill's one next step: what it does, then a spinner, then what it did, in green */
export function PayButton({ state, does, did }: { state: Pay; does: string; did: string }) {
  return (
    <div className="op-pay" data-target="pay" data-state={state}>
      <States
        value={state}
        states={{
          idle: (
            <span className="op-pay__label">
              {does}
              <Arrow />
            </span>
          ),
          busy: <Spinner size={22} />,
          done: (
            <span className="op-pay__label">
              <Icon name="check" size={22} stroke={2.4} />
              {did}
            </span>
          ),
        }}
      />
    </div>
  )
}

/**
 * The paper bill, as the ordering site prints it: the shop, what the bill is,
 * the lines and the total. Every size is in em, so the slip on the phone, in
 * flight and on the pile is one drawing at three font sizes. Paid, it is
 * stamped and carries its order number. A table's bill names its table, and is
 * stamped Sent: it is paid for at the counter.
 */
export function Slip({ order, paid, table }: { order: DrawnOrder; paid: boolean; table?: string }) {
  return (
    <div className="dc-bill" style={{ ['--shop' as string]: order.shop.colour }}>
      <p className="dc-bill__shop">{order.shop.nameEn}</p>
      <p className="dc-bill__what">
        <States value={paid ? 'paid' : 'bill'} states={{ bill: table ?? 'Number given once paid', paid: `Order ${order.no} · ${table ?? 'Collection'}` }} />
      </p>
      <ul className="dc-bill__lines">
        {order.lines.map((l) => (
          <li key={l.name}>
            <span>
              <b>{l.qty} ×</b> {l.name}
            </span>
            <span>{l.price}</span>
          </li>
        ))}
      </ul>
      <p className="dc-bill__total">
        <span>Total</span>
        <strong>{order.total}</strong>
      </p>
      {paid && <span className="dc-stamp">{table ? 'Sent' : 'Paid'}</span>}
    </div>
  )
}

const STATUS_SAYS: Record<Status, string> = {
  new: 'Sent. Waiting for the shop to accept it.',
  preparing: 'Your order: being prepared.',
  ready: 'Ready to collect.',
}
const STATIONS = ['Received', 'Being prepared', 'Ready to collect', 'Collected']
const TABLE_STATIONS = ['Received', 'Being prepared', 'On its way', 'Served']
const STATION: Record<Status, number> = { new: 0, preparing: 1, ready: 2 }

/** How full a stage's bar is once it is reached: being prepared goes on for a while, so its bar is part of the way */
const REACHED = [1, 0.6, 1, 1]

/** The order's own page once it is sent, after the ordering site's: one card
 * with a dish's photo, the order's number, what is happening to it and its
 * stages as four bars; its bill under that; and when it is ready, a banner in
 * the shop's colour over the top. At a table that pays at the counter, the
 * first card says to go and pay. */
export function OrderPage({ on, status, order, table }: { on: boolean; status: Status; order: DrawnOrder; table?: string }) {
  const at = STATION[status]
  const photo = order.lines[0]?.thumb
  return (
    <div className="op-status" data-on={on || undefined}>
      <Collapse open={status === 'ready'} reveal="drop">
        <div className="op-ready-gap">
          <section className="op-ready">
            <span className="op-ready__text">
              <strong>Ready</strong>
              <span>Show {order.no} at the counter to collect it.</span>
            </span>
            <span className="op-ready__no">{order.no}</span>
          </section>
        </div>
      </Collapse>
      {table && (
        <section className="op-counter">
          <div className="op-counter__top">
            <b>Pay at the counter</b>
            <strong>{order.total}</strong>
          </div>
          <p className="op-counter__next">
            <b>Go to the counter and complete your payment.</b>
            <span>Show your order number at the counter. The shop starts your order once you have paid.</span>
          </p>
        </section>
      )}
      <section className="op-track">
        <div className="op-track__top">
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="op-track__photo" src={photo} alt="" width={72} height={72} />
          ) : (
            <span className="op-track__photo op-track__art">
              <svg viewBox="15 0 90 90" width="48" height="48" aria-hidden>
                <path d="M34 10h52v68l-6.5-5-6.5 5-6.5-5-6.5 5-6.5-5-6.5 5-6.5-5L34 78Z" fill="currentColor" opacity="0.18" />
                <path d="M34 10h52v68l-6.5-5-6.5 5-6.5-5-6.5 5-6.5-5-6.5 5-6.5-5L34 78Z" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
                <path d="M47 44l9 9 18-20" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          )}
          <div className="op-track__who">
            <div className="op-track__row">
              <strong className="op-track__no">{order.no}</strong>
              <span className="op-live">
                <i />
                Live
              </span>
            </div>
            <p className="op-track__says">
              {table ? 'Sent. Pay at the counter and the shop will start it.' : <States align="start" value={status} states={STATUS_SAYS} />}
            </p>
            {table && <p className="op-track__table">Eat in · {table}</p>}
          </div>
        </div>
        {/* The shop's colour on the way, green once it is ready */}
        <ol className="op-stations" data-ready={at >= 2 || undefined}>
          {(table ? TABLE_STATIONS : STATIONS).map((label, i) => (
            <li key={label} data-state={i < at ? 'done' : i === at ? 'now' : undefined}>
              <span className="op-stations__bar">
                <span style={{ transform: `translateX(${((i < at ? 1 : i === at ? REACHED[i] : 0) - 1) * 100}%)` }} />
              </span>
              {label}
            </li>
          ))}
        </ol>
      </section>
      <section className="op-bill">
        <div className="op-bill__paper">
          <p className="op-bill__title">Bill</p>
          <p className="op-bill__how">
            Order {order.no} · {table ?? 'Collection'}
          </p>
          <ul>
            {order.lines.map((l) => (
              <li key={l.name}>
                <span>
                  {l.qty} × {l.name}
                </span>
                <b>{l.price}</b>
              </li>
            ))}
          </ul>
          <p className="op-bill__total">
            <span>Total</span>
            <strong>{order.total}</strong>
          </p>
        </div>
      </section>
    </div>
  )
}
