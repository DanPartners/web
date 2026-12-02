"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
import type { Act } from '@/stageshow/kit/act'
import { Badge } from '@/stageshow/kit/controls/Badge'
import { Button } from '@/stageshow/kit/controls/Button'
import { Segmented } from '@/stageshow/kit/controls/Segmented'
import type { Rect } from '@/stageshow/kit/measure'
import { Collapse } from '@/stageshow/kit/motion/Collapse'
import { Fly } from '@/stageshow/kit/motion/Fly'
import { Roll } from '@/stageshow/kit/motion/Roll'
import { States } from '@/stageshow/kit/motion/States'
import { Icon } from '@/stageshow/kit/parts/Icon'
import { Spinner } from '@/stageshow/kit/parts/Spinner'
import { Phone } from '@/stageshow/kit/phone'
import { Stage } from '@/stageshow/kit/stage'
import { Bar, Window } from '@/stageshow/kit/window'
import './counter-demo.css'
import { demoHostPath, demos } from '@/lib/demos'
import { shopOrder, type ShopOrder } from '@/lib/shop-order'

// Dan's homepage hero. A customer scans the shop's QR code, and the phone
// opens the shop's ordering page. They add a dish, open the paper bill, pay,
// and the bill is stamped PAID. The shop takes the order on its orders board,
// accepts it and marks it ready, and the customer's phone says so. The phone
// is drawn after the real ordering site (DanPartners/order: menu-screen.tsx,
// bill-sheet.tsx, order-status.tsx). The bill is one object throughout: the
// slip on the phone, the slip in flight and the slip on the pile are the same
// component at the same proportions. REHEARSAL.md beside this file records
// how it was checked.

/**
 * Two designs, chosen by the width of the column the demo sits in:
 * wide: the phone, the orders board, and the pile of slips, all at once.
 * compact: one thing at a time, in turn: the phone scanning and ordering,
 * the shop's board taking the order to Ready, and the phone again.
 */
type Variant = 'wide' | 'compact'

const DESIGN: Record<Variant, { width: number; height: number; phone: number; rest: { x: number; y: number } }> = {
  wide: { width: 1240, height: 620, phone: 280, rest: { x: 860, y: 112 } },
  compact: { width: 390, height: 640, phone: 262, rest: { x: 0, y: 0 } },
}

const variantFor = (width: number): Variant => (width >= 940 ? 'wide' : 'compact')

/** The compact design's steps, named over the stage */
const STEPS = ['Scan', 'Order', 'The shop', 'Ready'] as const

/** The flight from the phone to the pile, in ms. */
const SEND = 1250

type Sheet = 'peek' | 'open' | 'sent'
type Pay = 'idle' | 'busy' | 'done'
type Status = 'new' | 'preparing' | 'ready'
type Tone = 'new' | 'prep' | 'ready'
type Flight = { from: Rect; to: Rect; go: boolean }
type Carry = Flight & { tones: [Tone, Tone] }
type Tap = { at: Rect; id: number }
type S = {
  /** Index into the demo shop list. The loop advances it at the seam. */
  shop: number
  /** The phone's camera is up, pointed at the QR code on the table */
  camera: boolean
  /** The camera has come in close to the code */
  near: boolean
  /** The code is read: its link waits to be tapped */
  found: boolean
  /** Compact only: what is on the stage, the phone or the shop's board */
  view: 'phone' | 'board'
  /** The order as the customer's phone tells it, once it is paid */
  status: Status
  /** The first dish is on the bill */
  added: boolean
  /** A finger on the phone's screen */
  tap: Tap | null
  sheet: Sheet
  pay: Pay
  stamped: boolean
  /** The slip has left the phone */
  lifted: boolean
  flight: Flight | null
  ticket: 'none' | 'landed' | 'gone'
  /** The phone's screen goes blank between one customer and the next */
  wipe: boolean
  /** The New column has made room for the order */
  inNew: boolean
  /** The order is counted in New */
  seen: boolean
  /** The card is in the New column (false once it lifts off) */
  shownNew: boolean
  /** The Preparing column has made room */
  inPrep: boolean
  /** The card has landed in Preparing */
  arrived: boolean
  /** The card's action, changed once it is in its new column */
  ready: boolean
  /** The card is in the Preparing column (false once it lifts off) */
  shownPrep: boolean
  /** The Ready column has made room */
  inReady: boolean
  /** The card has landed in Ready */
  arrivedReady: boolean
  move: Carry | null
}

const START: S = {
  shop: 0,
  camera: true,
  near: false,
  found: false,
  view: 'phone',
  status: 'new',
  added: false,
  tap: null,
  sheet: 'peek',
  pay: 'idle',
  stamped: false,
  lifted: false,
  flight: null,
  ticket: 'none',
  wipe: false,
  inNew: false,
  seen: false,
  shownNew: true,
  inPrep: false,
  arrived: false,
  ready: false,
  shownPrep: true,
  inReady: false,
  arrivedReady: false,
  move: null,
}
/** The still under reduced motion: the order paid, on the board in Ready, and ready on the phone */
const POSTER: S = { ...START, camera: false, near: true, found: true, status: 'ready', added: true, sheet: 'sent', pay: 'done', stamped: true, lifted: true, ticket: 'landed', seen: true, shownNew: false, arrived: true, ready: true, shownPrep: false, inReady: true, arrivedReady: true }

/** Where `part` of a card will rest once its closed slot has opened: the
 * slot's own corner plus the part's place inside the card, both as drawn, so
 * the landing is exact to the fraction of a pixel. */
function landing(a: Act<S>, slot: string, card: string, part: string): Rect {
  const at = a.rect(slot)
  const c = a.rect(card)
  const p = a.rect(part)
  return { x: at.x + (p.x - c.x), y: at.y + (p.y - c.y), width: p.width, height: p.height }
}

let notifyShop: ((index: number) => void) | null = null

const tapOn = (a: Act<S>, name: string) => (s: S) => ({ tap: { at: a.rect(name), id: (s.tap?.id ?? 0) + 1 } })

/** Lift the order's card off one column and carry it to the next, which
 * opens for it as the one it left closes. Stacked, the next column sits
 * below the one it left and rises by the height that closes, so the card is
 * aimed that much higher. */
async function carry(a: Act<S>, from: 'new' | 'prep', stacked: boolean, press: () => Promise<void>) {
  const to = from === 'new' ? 'prep' : 'ready'
  const end = landing(a, `${to}-slot`, `card-${to}`, `card-${to}`)
  const rise = stacked ? a.rect(`${from}-slot`).height : 0
  await a.set({ move: { from: a.rect(`card-${from}`), to: { ...end, y: end.y - rise }, go: false, tones: [from, to] } })
  await press()
  await a.wait(170)
  await a.set((s) => ({ ...(from === 'new' ? { shownNew: false, inPrep: true } : { shownPrep: false, inReady: true }), move: { ...s.move!, go: true } }))
  await a.set(from === 'new' ? { inNew: false } : { inPrep: false })
}

const scriptFor = (variant: Variant) =>
  async function script(a: Act<S>) {
    const board = variant === 'wide'
    const press = async (name: string) => {
      if (board) return a.click()
      await a.set(tapOn(a, name))
    }
    await a.wait(700)

    // 1. The customer points the phone at the QR code on the table. The
    // camera comes in close, reads it, and its link opens the shop's page.
    a.mark('scan')
    await a.set({ near: true })
    await a.wait(1050)
    await a.set({ found: true })
    await a.wait(800)
    await a.set(tapOn(a, 'cam-link'))
    await a.wait(150)
    await a.set({ camera: false })
    await a.wait(1150)

    // 2. They add a dish. The bill at the foot of the menu prints it and its
    // total rolls on.
    a.mark('add')
    await a.set(tapOn(a, 'add'))
    await a.wait(140)
    await a.set({ added: true })
    await a.wait(1150)

    // 3. They open the bill.
    a.mark('bill')
    await a.set(tapOn(a, 'peek'))
    await a.wait(140)
    await a.set({ sheet: 'open' })
    await a.wait(1050)

    // 4. They pay. The bill is stamped and gets its number.
    a.mark('pay')
    await a.set((s) => ({ ...tapOn(a, 'pay')(s), pay: 'busy' }))
    await a.wait(850)
    await a.set({ pay: 'done', stamped: true })
    await a.wait(1000)

    // 5. The paid bill leaves the phone, and the phone follows the order.
    // Wide, the bill lands on the shop's pile of slips and the order on the
    // board as it passes. Compact, the stage turns to the shop's board and
    // the order arrives there.
    a.mark('send')
    if (board) {
      await a.set({ lifted: true, flight: { from: a.rect('bill-slip'), to: a.rect('pile-top'), go: false } })
      await a.set((s) => ({ flight: { ...s.flight!, go: true }, sheet: 'sent' }))
      await a.wait(SEND * 0.4)
      await a.set({ inNew: true })
      await a.wait(SEND * 0.6)
      await a.set({ flight: null, ticket: 'landed', seen: true })
      await a.wait(900)
    } else {
      await a.set({ lifted: true, sheet: 'sent' })
      await a.wait(1500)
      a.mark('shop')
      await a.set({ view: 'board' })
      await a.wait(650)
      await a.set({ inNew: true })
      await a.wait(560)
      await a.set({ seen: true })
      await a.wait(800)
    }

    // 6. Staff accept it. The card crosses to Preparing as that column
    // opens, and the customer's phone says it is being prepared.
    a.mark('accept')
    await carry(a, 'new', !board, async () => {
      if (board) {
        await a.move({ at: 'accept', x: 0.9, y: 0.72 })
        await a.wait(260)
      }
      await press('accept')
    })
    await a.wait(360)
    if (board) void a.move('rest')
    await a.wait(540)
    await a.set({ move: null, arrived: true, status: 'preparing' })
    await a.wait(120)
    await a.set({ ready: true })
    await a.wait(board ? 1100 : 900)

    // 7. It is ready. The card crosses to Ready, and the phone says so.
    a.mark('ready')
    await carry(a, 'prep', !board, async () => {
      if (board) {
        await a.move({ at: 'ready-btn', x: 0.9, y: 0.72 })
        await a.wait(260)
      }
      await press('ready-btn')
    })
    await a.wait(360)
    if (board) void a.move('rest')
    await a.wait(540)
    await a.set({ move: null, arrivedReady: true, ...(board ? { status: 'ready' as const } : null) })
    if (!board) {
      // Back to the customer, whose phone turns as they look at it
      await a.wait(900)
      a.mark('phone-ready')
      await a.set({ view: 'phone' })
      await a.wait(650)
      await a.set({ status: 'ready' })
    }
    await a.wait(board ? 2800 : 2400)

    // What the story added leaves in one short stagger: the slip goes down
    // the way slips go, the order moves on, and the phone is ready for the
    // next customer, at the next shop.
    a.mark('exit')
    await a.set({ ticket: 'gone' })
    await a.wait(90)
    await a.set({ inReady: false, wipe: true })
    await a.wait(420)
    await a.snap((s) => {
      const next = (s.shop + 1) % demos.length
      queueMicrotask(() => notifyShop?.(next))
      return { ...START, shop: next, wipe: true }
    })
    await a.wait(60)
    await a.set({ wipe: false })
    await a.wait(300)
  }

/** A quantity in a fixed track, so the × signs line up whatever the figure. */
function Qty({ n }: { n: number }) {
  return (
    <span className="dc-qty">
      <span>{n}</span>×
    </span>
  )
}

/** The order the story is about, as it is drawn in a column and in flight.
 * Its one action reads as the column asks: Accept in New, Ready once it is
 * being prepared, Collected once it is ready. */
function OrderCard({ tone, ready = false, names, order }: { tone: Tone; ready?: boolean; names?: { card?: string; action?: string }; order: ShopOrder }) {
  const action = tone === 'ready' ? 'collect' : tone === 'prep' && ready ? 'ready' : 'accept'
  return (
    <div className="dc-slip" data-target={names?.card}>
      <div className="dc-card" data-tone={tone}>
        <div className="dc-card__top">
          <span className="dc-card__no">{order.no}</span>
          <span className="dc-card__age">now</span>
        </div>
        <div className="dc-card__meta">Online · Collection</div>
        <Badge className="dc-paid">Paid by card</Badge>
        {order.lines.map((l) => (
          <div key={l.name} className="dc-card__line">
            <Qty n={l.qty} />
            {/* Thumbs are already small webps. The stage scales its own pixels. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="dc-mini" src={l.thumb} alt="" width={32} height={24} />
            <span className="dc-card__dish">{l.name}</span>
          </div>
        ))}
        <div className="dc-card__total">
          <span className="dc-amount">{order.total}</span>
        </div>
        <div className="dc-card__actions">
          {/* One button whose words change on it, in a box that holds the longer */}
          <Button variant="primary" data-target={names?.action}>
            <States value={action} states={{ accept: 'Accept', ready: 'Ready', collect: 'Collected' }} />
          </Button>
          <Button variant="ghost">Edit</Button>
        </div>
      </div>
    </div>
  )
}

/** An order that was there before the story. Its number and channel are real
 * and the rest is filler. */
function QuietCard({ tone, no, channel, age, lines, paid, action = 56, bare }: { tone: Tone; no?: string; channel?: string; age?: string; lines: number[]; paid?: boolean; action?: number; bare?: boolean }) {
  return (
    <div className="dc-slip">
      <div className="dc-card" data-tone={tone}>
        {bare ? (
          <>
            <div className="dc-card__top">
              <Bar w={52} h={11} r={3} tone={4} />
              <Bar w={18} h={6} tone={2} />
            </div>
            <div className="dc-card__meta">
              <Bar w={96} h={6} tone={2} />
            </div>
          </>
        ) : (
          <>
            <div className="dc-card__top">
              <span className="dc-card__no">{no}</span>
              <span className="dc-card__age">{age}</span>
            </div>
            <div className="dc-card__meta">{channel}</div>
          </>
        )}
        {paid && !bare && <Badge className="dc-paid dc-paid--quiet">Paid by card</Badge>}
        {lines.map((w, i) => (
          <div key={i} className="dc-card__line">
            <Bar w={14} h={6} tone={3} />
            <Bar w={w} h={6} tone={3} />
          </div>
        ))}
        <div className="dc-card__total">
          <Bar w={46} h={9} r={3} tone={4} />
        </div>
        <div className="dc-card__actions">
          <Bar w={action} h={28} r={6} tone={2} />
        </div>
      </div>
    </div>
  )
}

function Column({ tone, label, count, children }: { tone: Tone; label: string; count: number; children: ReactNode }) {
  return (
    <section className="dc-col" data-tone={tone}>
      <header className="dc-col__head">
        <span className="dc-col__label">{label}</span>
        <span className="dc-col__count">
          <Roll>{String(count)}</Roll>
        </span>
      </header>
      <div className="dc-col__list">{children}</div>
    </section>
  )
}

function Board({ s }: { s: S }) {
  const order = shopOrder(s.shop)
  return (
    <Window url="online.dan.partners" className="dc-window">
      <aside className="dc-side">
        {[64, 78, 52, 70, 58, 84, 62].map((w, i) => (
          <div key={i} className="dc-nav" data-on={i === 0 || undefined}>
            <Bar w={12} h={12} r={3} tone={i === 0 ? 4 : 3} />
            <Bar w={w} h={6} tone={i === 0 ? 4 : 2} />
          </div>
        ))}
      </aside>
      <main className="dc-main">
        <div className="dc-head">
          <span className="dc-title">Orders</span>
          <Segmented className="dc-view" items={['Board', 'List']} value={0} />
        </div>
        <div className="dc-board">
          <Column tone="new" label="New" count={2 + (s.seen && s.shownNew ? 1 : 0)}>
            <Collapse open={s.inNew} reveal="drop" data-target="new-slot">
              <div className="dc-gap" data-hidden={!s.shownNew || undefined}>
                <OrderCard tone="new" order={order} names={{ card: 'card-new', action: 'accept' }} />
              </div>
            </Collapse>
            <QuietCard tone="new" no="#1856" channel="Collection" age="2m" lines={[92, 70]} paid />
            <QuietCard tone="new" no="#1855" channel="Delivery" age="4m" lines={[84, 92, 66]} />
            <QuietCard tone="new" lines={[76, 90]} bare />
          </Column>
          <Column tone="prep" label="Preparing" count={2 + (s.arrived && s.shownPrep && s.inPrep ? 1 : 0)}>
            <Collapse open={s.inPrep} reveal="drop" data-target="prep-slot">
              <div className="dc-gap" data-hidden={!s.arrived || !s.shownPrep || undefined}>
                <OrderCard tone="prep" ready={s.ready} order={order} names={{ card: 'card-prep', action: 'ready-btn' }} />
              </div>
            </Collapse>
            <QuietCard tone="prep" no="#1854" channel="Collection" age="9m" lines={[92, 76, 88]} />
            <QuietCard tone="prep" no="#1853" channel="Delivery" age="12m" lines={[72, 96]} />
            <QuietCard tone="prep" lines={[90, 64, 80]} bare />
          </Column>
          <Column tone="ready" label="Ready" count={2 + (s.arrivedReady && s.inReady ? 1 : 0)}>
            <Collapse open={s.inReady} reveal="drop" data-target="ready-slot">
              <div className="dc-gap" data-hidden={!s.arrivedReady || undefined}>
                <OrderCard tone="ready" order={order} names={{ card: 'card-ready' }} />
              </div>
            </Collapse>
            <QuietCard tone="ready" no="#1852" channel="Collection" age="18m" lines={[92, 64, 82]} paid action={72} />
            <QuietCard tone="ready" no="#1851" channel="Collection" age="21m" lines={[80, 92]} />
            <QuietCard tone="ready" lines={[70, 92, 60]} bare />
          </Column>
        </div>
      </main>
    </Window>
  )
}

/** An order that was there before the story, as one short slip in a list */
function QuietRow({ tone, no, channel, age, w }: { tone: Tone; no: string; channel: string; age: string; w: number }) {
  return (
    <div className="dc-slip">
      <div className="dc-card mb-row" data-tone={tone}>
        <span className="dc-card__no">{no}</span>
        <span className="mb-row__meta">
          {channel} · {age}
        </span>
        <Bar w={w} h={6} tone={3} />
      </div>
    </div>
  )
}

function Group({ tone, label, count, children }: { tone: Tone; label: string; count: number; children: ReactNode }) {
  return (
    <section className="mb-group" data-tone={tone}>
      <header className="mb-group__head">
        <span className="mb-group__label">
          <i />
          {label}
        </span>
        <span className="dc-col__count">
          <Roll>{String(count)}</Roll>
        </span>
      </header>
      <div className="mb-group__list">{children}</div>
    </section>
  )
}

/** The shop's orders board as a phone-width column: New, Preparing and
 * Ready one under another, so the order's card can cross from one to the
 * next at a size that reads. */
function MiniBoard({ s }: { s: S }) {
  const order = shopOrder(s.shop)
  return (
    <Window url="online.dan.partners" className="mb-window">
      <main className="mb-main">
        <div className="dc-head">
          <span className="dc-title">Orders</span>
          <Segmented className="dc-view" items={['Board', 'List']} value={0} />
        </div>
        <Group tone="new" label="New" count={1 + (s.seen && s.shownNew ? 1 : 0)}>
          <Collapse open={s.inNew} reveal="drop" data-target="new-slot">
            <div className="dc-gap" data-hidden={!s.shownNew || undefined}>
              <OrderCard tone="new" order={order} names={{ card: 'card-new', action: 'accept' }} />
            </div>
          </Collapse>
          <QuietRow tone="new" no="#1856" channel="Collection" age="2m" w={70} />
        </Group>
        <Group tone="prep" label="Preparing" count={1 + (s.arrived && s.shownPrep && s.inPrep ? 1 : 0)}>
          <Collapse open={s.inPrep} reveal="drop" data-target="prep-slot">
            <div className="dc-gap" data-hidden={!s.arrived || !s.shownPrep || undefined}>
              <OrderCard tone="prep" ready={s.ready} order={order} names={{ card: 'card-prep', action: 'ready-btn' }} />
            </div>
          </Collapse>
          <QuietRow tone="prep" no="#1854" channel="Collection" age="9m" w={84} />
        </Group>
        <Group tone="ready" label="Ready" count={1 + (s.arrivedReady && s.inReady ? 1 : 0)}>
          <Collapse open={s.inReady} reveal="drop" data-target="ready-slot">
            <div className="dc-gap" data-hidden={!s.arrivedReady || undefined}>
              <OrderCard tone="ready" order={order} names={{ card: 'card-ready' }} />
            </div>
          </Collapse>
          <QuietRow tone="ready" no="#1852" channel="Collection" age="18m" w={62} />
        </Group>
      </main>
    </Window>
  )
}

/**
 * The paper bill, as the ordering site prints it: the shop, what the bill is,
 * the lines and the total. Every size is in em, so the slip on the phone, in
 * flight and on the pile is one drawing at three font sizes. Paid, it is
 * stamped and carries its order number.
 */
function Slip({ order, paid }: { order: ShopOrder; paid: boolean }) {
  return (
    <div className="dc-bill" style={{ ['--shop' as string]: order.shop.colour }}>
      <p className="dc-bill__shop">{order.shop.nameEn}</p>
      <p className="dc-bill__what">
        <States value={paid ? 'paid' : 'bill'} states={{ bill: 'Bill · Number given once paid', paid: `Order ${order.no} · Collection` }} />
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
      {paid && <span className="dc-stamp">Paid</span>}
    </div>
  )
}

function WalletGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
      <rect x="3" y="6" width="18" height="13" rx="3" />
      <path d="M3 10h18" />
      <path d="M16 14.5h2" strokeLinecap="round" />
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

const STATUS_SAYS: Record<Status, string> = {
  new: 'Sent. Waiting for the shop to accept it.',
  preparing: 'Your order: being prepared.',
  ready: 'Ready to collect.',
}
const STATIONS = ['Received', 'Being prepared', 'Ready to collect', 'Collected']
const STATION: Record<Status, number> = { new: 0, preparing: 1, ready: 2 }

/** The order's own page once it is paid, after the ordering site's: the
 * order number, what is happening to it, its stations, and when it is
 * ready, a banner in the shop's colour over the top. */
function OrderStatus({ s, order }: { s: S; order: ShopOrder }) {
  const at = STATION[s.status]
  return (
    <div className="op-status" data-on={s.sheet === 'sent' || undefined}>
      <Collapse open={s.status === 'ready'} reveal="drop">
        <div className="op-ready-gap">
          <section className="op-ready">
            <span className="op-ready__shape" data-i="0" />
            <span className="op-ready__shape" data-i="1" />
            <span className="op-ready__text">
              <strong>Your order is ready</strong>
              <span>Show {order.no} at the counter to collect it.</span>
            </span>
            <span className="op-ready__no">{order.no}</span>
          </section>
        </div>
      </Collapse>
      <section className="op-track">
        <div className="op-track__top">
          <span>
            <span className="op-kicker">Order number</span>
            <strong className="op-track__no">{order.no}</strong>
          </span>
          <span className="op-live">
            <i />
            Live
          </span>
        </div>
        <p className="op-track__says">
          <States align="start" value={s.status} states={STATUS_SAYS} />
        </p>
        <div className="op-stations" style={{ ['--at' as string]: at } as CSSProperties}>
          <span className="op-stations__rail">
            <span className="op-stations__fill" />
          </span>
          <ol>
            {STATIONS.map((label, i) => (
              <li key={label} data-state={i < at ? 'done' : i === at ? 'now' : undefined}>
                <span className="op-stations__dot">{i < at ? <Icon name="check" size={13} stroke={3} /> : null}</span>
                {label}
              </li>
            ))}
          </ol>
        </div>
      </section>
      <p className="op-status__paid">
        Paid by card · <b>{order.total}</b>
      </p>
    </div>
  )
}

/** The phone's camera over the table, before the page: the shop's QR card
 * on the table, the camera coming in close, the code read and its link
 * offered, as the phone's own camera does. */
function Camera({ s, order, qr }: { s: S; order: ShopOrder; qr?: string }) {
  const shop = order.shop
  return (
    <div className="cam" data-on={s.camera || undefined} data-near={s.near || undefined} data-found={s.found || undefined}>
      <div className="cam-scene">
        <span className="cam-table" />
        <div className="cam-tent">
          <span className="cam-tent__head">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={shop.logo} alt="" width={36} height={36} />
            <b>{shop.nameEn}</b>
          </span>
          {qr ? <span className="cam-qr" dangerouslySetInnerHTML={{ __html: qr }} /> : <span className="cam-qr cam-qr--blank" />}
          <span className="cam-tent__say">Scan to order and pay</span>
        </div>
      </div>
      <span className="cam-frame" aria-hidden>
        <i />
        <i />
        <i />
        <i />
        <span className="cam-line" />
      </span>
      <span className="cam-mode">QR code</span>
      <div className="cam-link" data-target="cam-link">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={shop.logo} alt="" width={34} height={34} />
        <span>
          <b>{demoHostPath(shop.href)}</b>
          <span>Open {shop.nameEn}</span>
        </span>
      </div>
      <div className="cam-foot">
        <span className="cam-modes">
          <span>Video</span>
          <b>Photo</b>
          <span>Portrait</span>
        </span>
        <span className="cam-shutter" />
      </div>
    </div>
  )
}

/** The shop's ordering page on the customer's phone: its bar, its colour,
 * the menu, and the paper bill at the foot. Before it, the camera that
 * scanned the shop's QR code. */
function OrderPhone({ s, qr }: { s: S; qr?: string }) {
  const order = shopOrder(s.shop)
  const shop = order.shop
  const [tabA, tabB] = shop.tabs
  const count = s.added ? order.lines.length : order.before.count
  const total = s.added ? order.total : order.before.total
  const dishes = order.lines.slice(0, 2)
  return (
    <div className="op" style={{ ['--shop' as string]: shop.colour } as CSSProperties} data-wipe={s.wipe || undefined}>
      <header className="op-bar">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={shop.logo} alt="" width={44} height={44} />
        <span className="op-bar__who">
          <span className="op-bar__name">
            {shop.nameEn} <i>{shop.nameZh}</i>
          </span>
          <span className="op-bar__for">
            <i className="op-dot" />
            Order for collection
          </span>
        </span>
        <span className="op-lang">
          <b>EN</b>
          <span>中文</span>
        </span>
      </header>

      <div className="op-menu">
        <section className="op-hero">
          <span className="op-hero__shape" data-i="0" />
          <span className="op-hero__shape" data-i="1" />
          <span className="op-hero__shape" data-i="2" />
          <span className="op-open">
            <i />
            Open now
          </span>
          <strong>{shop.nameEn}</strong>
          <span className="op-hero__zh">{shop.nameZh}</span>
          <p>Order ahead on your phone, pay, and skip the queue.</p>
        </section>

        <nav className="op-tabs">
          <span data-on>
            {tabA.en} <i>{tabA.zh}</i>
          </span>
          <span>
            {tabB.en} <i>{tabB.zh}</i>
          </span>
        </nav>

        <div className="op-sec">
          <b>
            {tabA.en} <i>{tabA.zh}</i>
          </b>
          <span>{shop.firstCount} on the menu</span>
        </div>

        <ul className="op-dishes">
          {dishes.map((d, i) => (
            <li key={d.name}>
              <div className="op-dish__photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={d.thumb} alt="" width={180} height={135} />
                <span className="op-dish__no">{d.number}</span>
                {(i === 0 ? s.added : true) && <span className="op-dish__in">1 in your order</span>}
              </div>
              <div className="op-dish__text">
                <span className="op-dish__name">{d.name}</span>
                <span className="op-dish__zh">{d.nameZh}</span>
                <span className="op-dish__foot">
                  <span>from {d.price}</span>
                  <span className="op-plus" data-target={i === 0 ? 'add' : undefined}>
                    <Plus />
                  </span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="op-dim" data-on={s.sheet !== 'peek' || undefined} data-state={s.sheet} />

      <div className="op-sheet" data-state={s.sheet}>
        <div className="op-sheet__paper">
          <span className="op-sheet__handle" />
          <div className="op-sheet__head" data-target="peek">
            <States
              value={s.sheet === 'peek' ? 'peek' : 'open'}
              states={{
                peek: (
                  <span className="op-peek">
                    <span>
                      <b>
                        Your bill · <Roll>{`${count} items`}</Roll>
                      </b>
                      <span className="op-peek__hint">{s.added ? <span className="op-ticker">+ 1 × {order.lines[0].name}</span> : 'Slide up or tap to read it'}</span>
                    </span>
                    <strong>
                      <Roll>{total}</Roll>
                    </strong>
                  </span>
                ),
                open: (
                  <span className="op-peek">
                    <b>Your bill</b>
                    <span className="op-close">
                      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round">
                        <path d="M4 6l4 4 4-4" />
                      </svg>
                    </span>
                  </span>
                ),
              }}
            />
          </div>
          <div className="op-slip" data-target="bill-slip" data-lifted={s.lifted || undefined}>
            <Slip order={order} paid={s.stamped} />
          </div>
          <p className="op-hint">Pay to send your order to the shop.</p>
          <div className="op-pay" data-target="pay" data-state={s.pay}>
            <States
              value={s.pay}
              states={{
                idle: (
                  <span className="op-pay__label">
                    <WalletGlyph />
                    Pay {order.total}
                  </span>
                ),
                busy: <Spinner size={22} />,
                done: (
                  <span className="op-pay__label">
                    <Icon name="check" size={22} stroke={2.4} />
                    Paid
                  </span>
                ),
              }}
            />
          </div>
        </div>
      </div>

      {/* Over the bill sheet, so the emptied sheet is never seen as a second bill */}
      <OrderStatus s={s} order={order} />

      <Camera s={s} order={order} qr={qr} />
    </div>
  )
}

/** A slip that landed earlier: paper and filler, under the one the story sends. */
function OldSlip({ i }: { i: number }) {
  return (
    <div className="dc-old" data-i={i} aria-hidden>
      <div className="dc-bill">
        <div className="dc-old__head">
          <Bar w={86} h={10} r={3} tone={4} />
        </div>
        <div className="dc-old__line">
          <Bar w={120} h={6} tone={3} />
        </div>
        {[100, 78, 92].map((w) => (
          <div key={w} className="dc-old__line">
            <Bar w={w} h={6} tone={3} />
            <Bar w={30} h={6} tone={3} />
          </div>
        ))}
      </div>
    </div>
  )
}

/** The faces load once per page: a remount (a new shop picked) need not wait. */
let facesLoaded = false

/** Holds the stage back until its own faces have loaded: Roll and Button
 * measure their labels once, so a face that arrives late leaves them cut short. */
function useFaces(host: RefObject<HTMLDivElement | null>) {
  const [ready, setReady] = useState(facesLoaded)
  useEffect(() => {
    if (facesLoaded) return
    let live = true
    let frame = 0
    const done = () => {
      facesLoaded = true
      if (live) setReady(true)
    }
    const fonts = document.fonts
    const probes = [...(host.current?.querySelectorAll<HTMLElement>('.dc-faces > *') ?? [])]
    if (!fonts || !probes.length) return void done()
    const bare = (name: string) => name.trim().replace(/^["']|["']$/g, '')
    const wanted = probes.map((el) => {
      const cs = getComputedStyle(el)
      return { family: bare(cs.fontFamily.split(',')[0]), font: `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}` }
    })
    const declared = () => wanted.every((w) => [...fonts].some((f) => bare(f.family) === w.family))
    const started = performance.now()
    // A stylesheet that declares the faces may still be on its way
    const poll = () => {
      if (declared() || performance.now() - started > 1200) return void Promise.all(wanted.map((w) => fonts.load(w.font))).then(done, done)
      frame = requestAnimationFrame(poll)
    }
    poll()
    const late = setTimeout(done, 3000)
    return () => {
      live = false
      cancelAnimationFrame(frame)
      clearTimeout(late)
    }
  }, [host])
  return ready
}

/** Which design fits the column the demo sits in. Null until it is measured. */
function useVariant(frame: RefObject<HTMLDivElement | null>) {
  const [variant, setVariant] = useState<Variant | null>(null)
  // Measured before paint, so a remount never shows an empty frame
  useLayoutEffect(() => {
    const el = frame.current
    if (!el) return
    const measure = () => setVariant(variantFor(el.clientWidth))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [frame])
  return variant
}

/** Which of the compact design's steps the story is on */
const stepOf = (s: S) => (s.camera ? 0 : s.view === 'board' ? 2 : s.status === 'ready' && s.sheet === 'sent' ? 3 : 1)

/** `qrs` holds the demo shops' QR codes as SVG, in the order of `demos`: the camera reads the shown shop's. */
export function CounterDemo({ shop = 0, onShop, qrs }: { shop?: number; onShop?: (index: number) => void; qrs?: readonly string[] }) {
  useEffect(() => {
    notifyShop = onShop ?? null
    return () => {
      notifyShop = null
    }
  }, [onShop])
  const frame = useRef<HTMLDivElement>(null)
  const host = useRef<HTMLDivElement>(null)
  const faces = useFaces(host)
  const variant = useVariant(frame)
  const script = useMemo(() => (variant ? scriptFor(variant) : undefined), [variant])
  const ready = faces && variant !== null
  return (
    <div ref={frame} className="dc-frame">
      <div ref={host} className="dc-host">
        <span className="dc-faces" aria-hidden>
          <span>0</span>
          <b>0</b>
          <i>0</i>
          <em>0</em>
        </span>
        {ready && variant ? (
          <Stage<S>
            key={variant}
            width={DESIGN[variant].width}
            height={DESIGN[variant].height}
            fill
            initial={{ ...START, shop }}
            poster={{ ...POSTER, shop }}
            script={script}
            cursor={variant === 'wide' ? { at: DESIGN.wide.rest } : undefined}
            className={`dc dc--${variant}`}
          >
            {(s) => {
              const order = shopOrder(s.shop)
              const phone = (
                <Phone width={DESIGN[variant].phone} frame="pro" time="12:41" dark={s.camera} wallpaper={s.camera ? '#000' : '#f8f4ec'} className="dc-phone">
                  <OrderPhone s={s} qr={qrs?.[s.shop]} />
                </Phone>
              )
              const step = stepOf(s)
              return (
                <>
                  {variant === 'wide' ? (
                    <>
                      <Board s={s} />
                      <div className="dc-pile">
                        <OldSlip i={0} />
                        <OldSlip i={1} />
                        <div className="dc-pile__top" data-target="pile-top" data-state={s.ticket}>
                          <div className="dc-pile__turn">
                            <Slip order={order} paid />
                          </div>
                        </div>
                      </div>
                      {phone}
                    </>
                  ) : (
                    <>
                      <ol className="dc-steps" style={{ ['--shop' as string]: order.shop.colour } as CSSProperties}>
                        {STEPS.map((label, i) => (
                          <li key={label} data-state={i < step ? 'done' : i === step ? 'now' : undefined}>
                            <i>{i + 1}</i>
                            {label}
                          </li>
                        ))}
                      </ol>
                      <div className="dc-scene" data-scene="phone" data-on={s.view === 'phone' || undefined}>
                        {phone}
                      </div>
                      <div className="dc-scene" data-scene="board" data-on={s.view === 'board' || undefined}>
                        <MiniBoard s={s} />
                      </div>
                    </>
                  )}

                  {s.tap && <span key={s.tap.id} className="dc-tap" style={{ left: s.tap.at.x + s.tap.at.width / 2, top: s.tap.at.y + s.tap.at.height / 2 }} />}

                  {s.flight && (
                    <div
                      className="dc-flight"
                      data-go={s.flight.go || undefined}
                      style={
                        {
                          left: s.flight.to.x,
                          top: s.flight.to.y,
                          width: s.flight.to.width,
                          ['--fx' as string]: `${s.flight.from.x - s.flight.to.x}px`,
                          ['--fy' as string]: `${s.flight.from.y - s.flight.to.y}px`,
                          ['--fs' as string]: s.flight.from.width / (s.flight.to.width || 1),
                          ['--send' as string]: `${SEND}ms`,
                        } as CSSProperties
                      }
                    >
                      <div className="dc-flight__y">
                        <div className="dc-flight__turn">
                          <Slip order={order} paid />
                        </div>
                      </div>
                    </div>
                  )}

                  {s.move && (
                    <Fly from={s.move.from} to={s.move.to} go={s.move.go} duration={900} className="dc-carry">
                      <OrderCard tone={s.move.go ? s.move.tones[1] : s.move.tones[0]} ready={s.ready} order={order} />
                    </Fly>
                  )}
                  {variant === 'wide' && <span data-target="rest" className="dc-rest" style={{ left: DESIGN.wide.rest.x, top: DESIGN.wide.rest.y }} />}
                </>
              )
            }}
          </Stage>
        ) : (
          <div className="dc-hold" />
        )}
      </div>
    </div>
  )
}
