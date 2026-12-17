import type { CSSProperties, ReactNode } from 'react'
import { GLYPH_PATH } from '@site/components/mark'
import { Collapse } from '@kit/motion/Collapse'
import { Window } from '@kit/window'
import { money, OPTIONS, orderLabel, type Reel } from '../data'
import { cardLink } from '../order/OrderPhone'
import { QR } from '../qr'
import './dash.css'

// The shop's dashboard (online.dan.partners), drawn after its Orders board,
// its Settings › QR codes sheet and its floor plan. The Served column, the
// demo notes and the sound prompt are left out: none of them is in a beat.

export type Column = 'new' | 'preparing' | 'ready'

export type DashState = {
  scene: 'cards' | 'board' | 'floor'
  /** Table 4's card is picked out on the QR sheet. */
  focus: boolean
  /** The new order is on the board. */
  arrived: boolean
  col: Column
  /** A pay-at-the-counter order has been marked paid. */
  paid: boolean
  /** Table 4 is picked on the floor plan. */
  tile: boolean
}

export const DASH_START: DashState = { scene: 'board', focus: false, arrived: false, col: 'new', paid: false, tile: false }

type DocketLine = { num: number; en: string; zh: string; note?: string; qty: number }
type Docket = { n: number; label: string; lines: DocketLine[]; total: number; when: string }

const noteOf = (reel: Reel) => {
  const groups = OPTIONS[reel.id]
  const picked = groups.map((g) => g.options[g.pick ?? g.picked]!.en)
  return [reel.id === 'takeaway' ? 'Regular' : '', ...picked].filter(Boolean).join(' · ') || undefined
}

/** The order the phone has just sent, as the board shows it. */
export function orderOf(reel: Reel): Docket {
  const d = reel.shop.dishes
  const line = (i: number, note?: string): DocketLine => ({ num: d[i]!.num, en: d[i]!.en, zh: d[i]!.zh, note, qty: 1 })
  const lines = reel.id === 'restaurant' ? [line(0), line(1), line(2)] : reel.id === 'cafe' ? [line(0, noteOf(reel)), line(2)] : [line(0, noteOf(reel))]
  const total = lines.reduce((sum, l) => sum + d.find((x) => x.num === l.num)!.price, 0)
  return { n: reel.order, label: reel.kind === 'table' ? 'EAT IN · TABLE 4' : 'ONLINE · COLLECTION', lines, total, when: 'Just now' }
}

/** One order already under way, so the board is a working one. */
function earlierOf(reel: Reel): Docket {
  const d = reel.shop.dishes
  if (reel.id === 'restaurant')
    return { n: reel.order - 1, label: 'EAT IN · TABLE 2', lines: [{ num: d[1]!.num, en: d[1]!.en, zh: d[1]!.zh, qty: 2 }], total: d[1]!.price * 2, when: '9m' }
  const i = reel.id === 'stall' ? 1 : reel.id === 'cafe' ? 1 : 3
  const note = reel.id === 'stall' ? '6 pieces' : reel.id === 'cafe' ? 'Dairy milk' : 'Regular'
  return { n: reel.order - 1, label: 'ONLINE · COLLECTION', lines: [{ num: d[i]!.num, en: d[i]!.en, zh: d[i]!.zh, note, qty: 1 }], total: d[i]!.price, when: '4m' }
}

function Glyph() {
  return (
    <svg className="db-glyph" viewBox="0 0 250 310" aria-hidden>
      <path fill="#fff" fillRule="evenodd" d={GLYPH_PATH} />
    </svg>
  )
}

function Sidebar({ reel, scene }: { reel: Reel; scene: DashState['scene'] }) {
  const table = reel.kind === 'table'
  const nav: [string, string, DashState['scene'] | null][] = [
    ['Orders', '訂單', 'board'],
    ...(table ? ([['Floor plan', '枱位圖', 'floor']] as [string, string, DashState['scene']][]) : []),
    ['Menu', '餐牌', null],
    ['Sales', '營業', null],
    ['Settings', '設定', 'cards'],
  ]
  return (
    <aside className="db-side">
      <div className="db-brand">
        <Glyph />
        <span>
          <small>
            online.dan.partners | <span lang="zh-Hant">網上單拍檔</span>
          </small>
          <b>Dan</b>
        </span>
      </div>
      <div className="db-who">
        <b>{reel.shop.en}</b>
        <span lang="zh-Hant">{reel.shop.zh}</span>
        <small>
          Signed in as <b>Owner</b>
        </small>
        <small className="db-label">THU 12:00</small>
        <span className="db-open">
          Open <i />
        </span>
      </div>
      <nav className="db-nav">
        {nav.map(([en, zh, s]) => (
          <span key={en} data-on={s === scene || undefined}>
            {en} <i lang="zh-Hant">{zh}</i>
          </span>
        ))}
      </nav>
    </aside>
  )
}

function Head({ en, zh, children }: { en: string; zh: string; children?: ReactNode }) {
  return (
    <header className="db-head">
      <h2>
        {en} <i lang="zh-Hant">{zh}</i>
      </h2>
      <span className="db-cloud">
        <i /> CLOUD
      </span>
      {children}
    </header>
  )
}

type Button = { label: string; target: string; line?: boolean }

function DocketCard({ d, accent, pill, button, flash }: { d: Docket; accent: string; pill: ReactNode; button?: Button; flash?: boolean }) {
  return (
    <article className="db-docket" style={{ ['--col' as string]: accent } as CSSProperties} data-flash={flash || undefined}>
      <header>
        <b>{orderLabel(d.n)}</b>
        <small>{d.when}</small>
      </header>
      <p className="db-label">{d.label}</p>
      {pill}
      <ul>
        {d.lines.map((l) => (
          <li key={l.num}>
            <span className="db-num">{l.num}</span>
            <span>
              {l.en} <i lang="zh-Hant">{l.zh}</i>
              {l.note ? <small>{l.note}</small> : null}
            </span>
            <span>×{l.qty}</span>
          </li>
        ))}
      </ul>
      <footer>
        {button ? (
          <span className="db-btn" data-line={button.line || undefined} data-target={button.target}>
            {button.label}
          </span>
        ) : null}
        <span className="db-foot">
          <span className="db-soft">Edit</span>
          <span className="db-soft">Print</span>
          <b>{money(d.total)}</b>
        </span>
      </footer>
    </article>
  )
}

const COLOURS = { new: '#1f9d55', preparing: '#2f6fdb', ready: '#c8402f' }

function Board({ reel, s }: { reel: Reel; s: DashState }) {
  const table = reel.kind === 'table'
  const ours = orderOf(reel)
  const earlier = earlierOf(reel)
  const toPay = table && !s.paid
  const inNew = s.arrived && s.col === 'new'
  const pillOurs = (col: Column) =>
    table ? (
      s.paid ? (
        <span className="db-pill" data-tint={col !== 'new' || undefined}>
          Paid
        </span>
      ) : (
        <span className="db-pill db-pill--due">To pay at the shop · {money(ours.total)}</span>
      )
    ) : (
      <span className="db-pill" data-tint={col !== 'new' || undefined}>
        Paid by card
      </span>
    )
  const counts = { new: inNew ? 1 : 0, preparing: 1 + (s.arrived && s.col === 'preparing' ? 1 : 0), ready: s.arrived && s.col === 'ready' ? 1 : 0 }
  const title = (en: string, zh: string, n: number) => (
    <h3>
      <span>
        {en} <i lang="zh-Hant">{zh}</i>
      </span>
      <small>{n}</small>
    </h3>
  )
  return (
    <div className="db-main">
      <Head en="Orders" zh="訂單" />
      <div className="db-tabs">
        <b>Board</b>
        <span>List</span>
      </div>
      <div className="db-board">
        <section className="db-col">
          {title('New', '新單', counts.new)}
          {table ? (
            <>
              <h4>
                TO PAY <small>{inNew && toPay ? 1 : 0}</small>
              </h4>
              <Collapse open={inNew && toPay} reveal="drop">
                <DocketCard d={ours} accent={COLOURS.new} pill={pillOurs('new')} button={{ label: 'Paid', target: 'paid', line: true }} flash />
              </Collapse>
            </>
          ) : null}
          <h4>
            PAID <small>{inNew && !toPay ? 1 : 0}</small>
          </h4>
          <Collapse open={inNew && !toPay} reveal="drop">
            <DocketCard d={ours} accent={COLOURS.new} pill={pillOurs('new')} button={{ label: 'Accept', target: 'accept' }} flash={!table} />
          </Collapse>
        </section>
        <section className="db-col">
          {title('Preparing', '製作中', counts.preparing)}
          <Collapse open={s.arrived && s.col === 'preparing'} reveal="drop">
            <DocketCard d={ours} accent={COLOURS.preparing} pill={pillOurs('preparing')} button={{ label: 'Ready', target: 'ready' }} />
          </Collapse>
          <DocketCard d={earlier} accent={COLOURS.preparing} pill={<span className="db-pill" data-tint>{table ? 'Paid' : 'Paid by card'}</span>} button={{ label: 'Ready', target: 'ready-earlier' }} />
        </section>
        <section className="db-col">
          {title('Ready', '可取', counts.ready)}
          <Collapse open={s.arrived && s.col === 'ready'} reveal="drop">
            <DocketCard d={ours} accent={COLOURS.ready} pill={pillOurs('ready')} button={{ label: table ? 'Served' : 'Collected', target: 'collected' }} />
          </Collapse>
        </section>
      </div>
    </div>
  )
}

function Cards({ reel, s }: { reel: Reel; s: DashState }) {
  const base = `https://${reel.shop.address}`
  const card = (table: number | null) => (
    <div key={table ?? 'shop'} className="db-card" data-focus={(table === 4 && s.focus) || undefined} data-target={table === 4 ? 'card-4' : undefined}>
      <b>
        {reel.shop.en} <span lang="zh-Hant">{reel.shop.zh}</span>
      </b>
      <small>{table === null ? 'SKIP THE QUEUE · 免排隊' : 'TABLE · 枱號'}</small>
      {table === null ? <em>Order and pay on your phone · <span lang="zh-Hant">手機落單付款</span></em> : <strong>{table}</strong>}
      <QR text={table === 4 ? cardLink(reel) : table === null ? base : `${base}/t/${table}`} size={92} />
      <span>
        Scan to order · <span lang="zh-Hant">掃碼點餐</span>
      </span>
    </div>
  )
  return (
    <div className="db-main">
      <Head en="QR codes" zh="二維碼" />
      <p className="db-lede">Each table on the floor plan gets its own card.</p>
      <div className="db-print">
        <span className="db-btn">Print · A4, 6 a page</span>
        <span className="db-soft">9 cards</span>
      </div>
      <div className="db-sheet">{[null, 1, 2, 3, 4, 5].map(card)}</div>
    </div>
  )
}

const TILES: { n: number; busy?: string; due?: boolean; amount?: number }[] = [
  { n: 1 },
  { n: 2, busy: '25 MIN', due: true, amount: 2350 },
  { n: 3 },
  { n: 4, busy: '14 MIN', amount: 4000 },
  { n: 5 },
  { n: 6 },
  { n: 7, busy: '6 MIN', due: true, amount: 1200 },
  { n: 8 },
]

function Floor({ s }: { s: DashState }) {
  return (
    <div className="db-main">
      <Head en="Floor plan" zh="枱位圖" />
      <div className="db-tabs">
        <b>All 8</b>
        <span>Busy 3</span>
        <span>Free 5</span>
      </div>
      <p className="db-label db-area">INSIDE</p>
      <div className="db-tiles">
        {TILES.map((t) => (
          <div key={t.n} className="db-tile" data-busy={t.busy ? '' : undefined} data-on={(t.n === 4 && s.tile) || undefined} data-target={t.n === 4 ? 'tile-4' : undefined}>
            <strong>{t.n}</strong>
            {t.due ? <span className="db-due">To pay</span> : null}
            <small>{t.busy ? `BUSY · ${t.busy}` : 'FREE'}</small>
            {t.amount ? <b>{money(t.amount)}</b> : null}
          </div>
        ))}
      </div>
      <div className="db-live">
        <span className="db-live__dot">
          <i /> LIVE
        </span>
        <b>New 0</b>
        <span>Preparing 2</span>
        <span>3 of 8 tables busy</span>
      </div>
    </div>
  )
}

const ROUTES = { board: 'orders', cards: 'settings/tables', floor: 'floor' }

export function Dashboard({ reel, s, style }: { reel: Reel; s: DashState; style?: CSSProperties }) {
  return (
    <Window url={`online.dan.partners/shop/${ROUTES[s.scene]}`} chrome="native" className="db-window" style={style}>
      <div className="db">
        <Sidebar reel={reel} scene={s.scene} />
        <div className="db-scenes">
          <div className="db-scene" data-on={s.scene === 'cards' || undefined}>
            {reel.kind === 'table' ? <Cards reel={reel} s={s} /> : null}
          </div>
          <div className="db-scene" data-on={s.scene === 'board' || undefined}>
            <Board reel={reel} s={s} />
          </div>
          <div className="db-scene" data-on={s.scene === 'floor' || undefined}>
            {reel.kind === 'table' ? <Floor s={s} /> : null}
          </div>
        </div>
      </div>
    </Window>
  )
}
