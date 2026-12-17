import type { CSSProperties, ReactNode } from 'react'
import { Collapse } from '@kit/motion/Collapse'
import { Roll } from '@kit/motion/Roll'
import { States } from '@kit/motion/States'
import { Phone } from '@kit/phone'
import { money, OPTIONS, orderLabel, type Reel } from '../data'
import { QR } from '../qr'
import './order.css'

// The customer's phone, drawn after the ordering site (order.dan.partners):
// the shop bar, the hero in the shop's colour, the menu, the dish chooser,
// the paper bill that slides up with its steps, the payment, and the order's
// own page that follows it to Ready. Simplified to what each beat needs.

export type Step = 'bill' | 'details' | 'pay' | 'paying'
export type OrderStatus = 'sent' | 'preparing' | 'ready' | 'onway' | 'served'

export type PhoneState = {
  screen: 'camera' | 'menu' | 'status'
  /** The camera has found the code. */
  lock: boolean
  /** The camera's link to the page. */
  link: boolean
  chooser: boolean
  picks: number[]
  /** How many of each dish (by index) the guest has added. */
  qty: number[]
  /** A dish added by someone else at the table (the restaurant's shared bill). */
  tom: boolean
  /** The peek's second line after an add. */
  hint: string
  sheet: boolean
  step: Step
  name: string
  phone: string
  focus: '' | 'name' | 'phone'
  stamp: '' | 'paid' | 'sent'
  status: OrderStatus
  paid: boolean
}

export const PHONE_START: PhoneState = {
  screen: 'camera',
  lock: false,
  link: false,
  chooser: false,
  picks: [],
  qty: [0, 0, 0, 0],
  tom: false,
  hint: '',
  sheet: false,
  step: 'bill',
  name: '',
  phone: '',
  focus: '',
  stamp: '',
  status: 'sent',
  paid: false,
}

type Line = { key: string; num: number; qty: number; en: string; zh: string; note?: string; price: number; photo?: string; by?: string }

export function linesOf(reel: Reel, s: PhoneState): Line[] {
  const groups = OPTIONS[reel.id]
  const out: Line[] = []
  reel.shop.dishes.forEach((dish, i) => {
    const n = s.qty[i] ?? 0
    if (!n) return
    const note = i === 0 && groups.length ? [reel.id === 'takeaway' ? 'Regular' : '', ...groups.map((g, gi) => g.options[s.picks[gi] ?? g.picked].en)].filter(Boolean).join(' · ') : undefined
    out.push({ key: `d${i}`, num: dish.num, qty: n, en: dish.en, zh: dish.zh, note, price: dish.price * n, photo: dish.photo, by: reel.kind === 'table' ? 'you' : undefined })
  })
  if (s.tom) {
    const pie = reel.shop.dishes[2]!
    out.push({ key: 'tom', num: pie.num, qty: 1, en: pie.en, zh: pie.zh, price: pie.price, by: 'Tom' })
  }
  return out
}

const totalOf = (lines: Line[]) => lines.reduce((sum, line) => sum + line.price, 0)

function Plus({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

function Arrow({ back }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      {back ? <path d="M19 12H5M11 6l-6 6 6 6" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
    </svg>
  )
}

function Info() {
  return (
    <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="8" cy="8" r="6.5" />
      <path d="M8 7.2v4M8 4.8v.1" strokeLinecap="round" />
    </svg>
  )
}

function ShopBar({ reel, table }: { reel: Reel; table?: boolean }) {
  const { shop } = reel
  return (
    <header className="op-bar" data-table={table || undefined}>
      <img className="op-logo" src={shop.logo} alt="" />
      <span className="op-who">
        <b>
          {shop.en} <i lang="zh-Hant">{shop.zh}</i>
        </b>
        {table ? null : (
          <span>
            <span className="op-live-dot" />
            Order for collection
          </span>
        )}
      </span>
      {table ? null : (
        <span className="op-lang">
          <b>EN</b>
          <span lang="zh-Hant">中文</span>
        </span>
      )}
    </header>
  )
}

function TableHead() {
  return (
    <div className="op-table-head">
      <strong>Table 4</strong>
      <span className="op-large">Large text</span>
      <span className="op-lang">
        <b>EN</b>
        <span lang="zh-Hant">中文</span>
      </span>
    </div>
  )
}

export const cardLink = (reel: Reel) => `https://${reel.shop.address}${reel.kind === 'table' ? '/t/4' : ''}`

function Camera({ reel, s }: { reel: Reel; s: PhoneState }) {
  const table = reel.kind === 'table'
  return (
    <div className="op-camera">
      <div className="op-viewfinder">
        <div className="op-qr-card">
          <span className="op-qr-card__shop">
            <b>{reel.shop.en}</b>
            <i lang="zh-Hant">{reel.shop.zh}</i>
          </span>
          {table ? (
            <span className="op-qr-card__table">
              <small>
                TABLE · <span lang="zh-Hant">枱號</span>
              </small>
              <strong>4</strong>
            </span>
          ) : (
            <span className="op-qr-card__table">
              <small>
                SKIP THE QUEUE · <span lang="zh-Hant">免排隊</span>
              </small>
              <em>
                Order and pay on your phone · <span lang="zh-Hant">手機落單付款</span>
              </em>
            </span>
          )}
          <QR text={cardLink(reel)} size={150} />
          <span className="op-qr-card__scan">
            Scan to order · <span lang="zh-Hant">掃碼點餐</span>
          </span>
          <span className="op-qr-card__link">{cardLink(reel)}</span>
        </div>
        <span className="op-brackets" data-lock={s.lock || undefined}>
          <i />
          <i />
          <i />
          <i />
        </span>
      </div>
      <div className="op-camera__foot">
        <span className="op-link" data-on={s.link || undefined} data-target="link">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="9" />
            <path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8z" fill="currentColor" stroke="none" />
          </svg>
          {reel.shop.address.split('/')[0]}
        </span>
        <span className="op-modes">
          <span>VIDEO</span>
          <b>PHOTO</b>
          <span>PORTRAIT</span>
        </span>
        <span className="op-shutter" />
      </div>
    </div>
  )
}

function DishCard({ reel, i, s }: { reel: Reel; i: number; s: PhoneState }) {
  const dish = reel.shop.dishes[i]!
  const n = s.qty[i] ?? 0
  return (
    <li className="op-dish">
      <span className="op-dish__photo">
        <img src={dish.photo} alt="" />
        <span className="op-num">{dish.num}</span>
        <span className="op-in" data-on={n > 0 || undefined}>
          {n || 1} in your order
        </span>
      </span>
      <span className="op-dish__text">
        <b>{dish.en}</b>
        <i lang="zh-Hant">{dish.zh}</i>
      </span>
      <span className="op-dish__foot">
        <span>
          <small>
            <Info /> ALLERGENS
          </small>
          <strong>
            {dish.from ? 'from ' : ''}
            {money(dish.price)}
          </strong>
        </span>
        <span className="op-plus" data-target={`add-${i}`}>
          <Plus />
        </span>
      </span>
    </li>
  )
}

function DishRow({ reel, i, s }: { reel: Reel; i: number; s: PhoneState }) {
  const dish = reel.shop.dishes[i]!
  const n = s.qty[i] ?? 0
  return (
    <li className="op-row">
      <span className="op-row__num">{dish.num}</span>
      <span className="op-row__text">
        <b>{dish.en}</b>
        <i lang="zh-Hant">{dish.zh}</i>
        <span>{dish.blurb}</span>
        <span className="op-in op-in--row" data-on={n > 0 || undefined}>
          {n || 1} in your order
        </span>
      </span>
      <strong className="op-row__price">{money(dish.price)}</strong>
      <span className="op-plus" data-target={`add-${i}`}>
        <Plus />
      </span>
    </li>
  )
}

function Menu({ reel, s }: { reel: Reel; s: PhoneState }) {
  const { shop } = reel
  if (reel.kind === 'table') {
    return (
      <div className="op-menu">
        <ShopBar reel={reel} table />
        <TableHead />
        <nav className="op-pills op-pills--table">
          <span className="op-burger">
            <i />
            <i />
            <i />
          </span>
          <b>
            Starters <i lang="zh-Hant">前菜</i>
          </b>
          <span>
            Mains <i lang="zh-Hant">主菜</i>
          </span>
          <span>
            Puddings <i lang="zh-Hant">甜品</i>
          </span>
        </nav>
        <div className="op-list">
          <h3 className="op-section">
            <span>
              Starters <i lang="zh-Hant">前菜</i>
            </span>
            <small>3 on the menu</small>
          </h3>
          <ul>
            <DishRow reel={reel} i={0} s={s} />
          </ul>
          <h3 className="op-section">
            <span>
              Mains <i lang="zh-Hant">主菜</i>
            </span>
            <small>4 on the menu</small>
          </h3>
          <ul>
            <DishRow reel={reel} i={1} s={s} />
            <DishRow reel={reel} i={2} s={s} />
          </ul>
        </div>
      </div>
    )
  }
  const cafe = reel.id === 'cafe'
  return (
    <div className="op-menu">
      <ShopBar reel={reel} />
      <div className="op-scroll ss-scroll" data-target="menu">
        <section className="op-hero">
          <span className="op-now">
            <i /> Open now
          </span>
          <strong>{shop.en}</strong>
          <span className="op-hero__zh" lang="zh-Hant">
            {shop.zh}
          </span>
          <p>{shop.hero}</p>
        </section>
        <nav className="op-pills">
          <b>
            {shop.category.en} <i lang="zh-Hant">{shop.category.zh}</i>
          </b>
          <span>{cafe ? 'Tea and cold drinks' : reel.id === 'stall' ? 'Cheesy & Molten' : 'Fruit tea'}</span>
        </nav>
        <h3 className="op-section">
          <span>
            {shop.category.en} <i lang="zh-Hant">{shop.category.zh}</i>
          </span>
          <small>{shop.category.count} on the menu</small>
        </h3>
        <ul className="op-grid">
          <DishCard reel={reel} i={0} s={s} />
          <DishCard reel={reel} i={1} s={s} />
        </ul>
        {cafe ? (
          <>
            <h3 className="op-section" data-target="food">
              <span>
                Food <i lang="zh-Hant">食物</i>
              </span>
              <small>3 on the menu</small>
            </h3>
            <ul className="op-grid">
              <DishCard reel={reel} i={2} s={s} />
              <DishCard reel={reel} i={3} s={s} />
            </ul>
          </>
        ) : (
          <ul className="op-grid">
            <DishCard reel={reel} i={2} s={s} />
            <DishCard reel={reel} i={3} s={s} />
          </ul>
        )}
      </div>
    </div>
  )
}

function Chooser({ reel, s }: { reel: Reel; s: PhoneState }) {
  const dish = reel.shop.dishes[0]!
  const groups = OPTIONS[reel.id]
  return (
    <div className="op-chooser" data-open={s.chooser || undefined} data-tall={groups.length > 1 || undefined}>
      <span className="op-chooser__photo">
        <img src={dish.photo} alt="" />
        <span className="op-grabber" />
      </span>
      <div className="op-chooser__body">
        <span className="op-num op-num--soft">{dish.num}</span>
        <strong>{dish.en}</strong>
        <i lang="zh-Hant">{dish.zh}</i>
        {groups.map((g, gi) => (
          <section key={g.en} className="op-group">
            <h4>
              <span>
                {g.en} <i lang="zh-Hant">{g.zh}</i>
              </span>
              <small>CHOOSE ONE</small>
            </h4>
            <div className="op-options">
              {g.options.map((o, oi) => (
                <span key={o.en} className="op-option" data-on={(s.picks[gi] ?? g.picked) === oi || undefined} data-target={`opt-${gi}-${oi}`}>
                  <span className="op-radio" />
                  <span>
                    <b>{o.en}</b>
                    <i lang="zh-Hant">{o.zh}</i>
                    {o.extra ? <em>{o.extra}</em> : null}
                  </span>
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>
      <footer className="op-chooser__foot">
        <span className="op-stepper">
          <span>−</span>
          <b>1</b>
          <span>+</span>
        </span>
        <span className="op-add" data-target="add-to-order">
          Add to order <b>{money(dish.price)}</b>
        </span>
      </footer>
    </div>
  )
}

function Torn({ className }: { className: string }) {
  return <span className={className} aria-hidden />
}

function BillLines({ lines, table }: { lines: Line[]; table: boolean }) {
  return (
    <ul className="op-lines">
      {lines.map((line) => (
        <li key={line.key} className="op-line">
          {table ? <span className="op-line__num">{line.num}</span> : line.photo ? <img src={line.photo} alt="" /> : null}
          <span className="op-line__text">
            <span>
              <b>{line.qty} ×</b> {line.en}
            </span>
            <i lang="zh-Hant">{line.zh}</i>
            {line.note ? <small>{line.note}</small> : null}
            {line.by ? <em>ADDED BY {line.by.toUpperCase()}</em> : null}
          </span>
          <b className="op-line__price">{money(line.price)}</b>
        </li>
      ))}
    </ul>
  )
}

function PayOption({ icon, title, hint, on }: { icon: ReactNode; title: string; hint: string; on: boolean }) {
  return (
    <span className="op-pay" data-on={on || undefined}>
      <span className="op-pay__icon">{icon}</span>
      <span>
        <b>{title}</b>
        <small>{hint}</small>
      </span>
      <span className="op-radio" />
    </span>
  )
}

const CardIcon = (
  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8">
    <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
    <path d="M3 10h18M7 15h3" strokeLinecap="round" />
  </svg>
)
const BagIcon = (
  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
    <path d="M5 8h14l-1 12H6z" />
    <path d="M9 10V7a3 3 0 0 1 6 0v3" strokeLinecap="round" />
  </svg>
)

function BillSheet({ reel, s }: { reel: Reel; s: PhoneState }) {
  const table = reel.kind === 'table'
  const lines = linesOf(reel, s)
  const total = totalOf(lines)
  const count = lines.reduce((sum, line) => sum + line.qty, 0)
  const shown = count > 0 && s.screen === 'menu'
  const stepNo = { bill: 1, details: 3, pay: 4, paying: 4 }[s.step]
  const button =
    s.step === 'bill'
      ? 'Confirm'
      : s.step === 'details'
        ? 'Continue'
        : s.step === 'pay'
          ? table
            ? 'Send order'
            : 'Continue to payment'
          : s.stamp
            ? 'Paid'
            : `Pay ${money(total)}`
  return (
    <>
      <div className="op-dim" data-on={s.sheet || undefined} />
      <div className="op-sheet" data-shown={shown || undefined} data-open={s.sheet || undefined}>
        <Torn className="op-torn" />
        <span className="op-grabber op-grabber--sheet" />
        <div className="op-peek" data-target="peek">
          <span>
            <b>
              Your bill · {count} {count === 1 ? 'item' : 'items'}
            </b>
            <small data-hint={s.hint ? '' : undefined}>{s.hint || 'Slide up or tap to read it'}</small>
          </span>
          <strong>
            <Roll>{money(total)}</Roll>
          </strong>
        </div>
        <div className="op-open">
          <header className="op-open__head">
            <b>Your bill</b>
            <span className="op-chev" />
          </header>
          <div className="op-open__nav">
            <span className="op-back" data-on={s.step !== 'bill' || undefined}>
              <Arrow back /> Back
            </span>
            <span className="op-stepno">
              STEP <Roll>{String(stepNo)}</Roll> OF 4
            </span>
          </div>
          <div className="op-steps">
            <section className="op-step" data-on={s.step === 'bill' || undefined}>
              <p className="op-slip-head">
                <b>{reel.shop.en}</b>
                <small>BILL · NOT SENT YET</small>
              </p>
              {table ? (
                <p className="op-guest">
                  <span>
                    You are <b>Sam</b>
                  </span>
                  <span className="op-guest__add">Change name</span>
                </p>
              ) : null}
              <BillLines lines={lines} table={table} />
              <p className="op-note">The shop confirms the price when you send the order.</p>
            </section>
            <section className="op-step" data-on={s.step === 'details' || undefined}>
              <h3>Your details</h3>
              <div className="op-form">
                <label>NAME</label>
                <span className="op-field" data-focus={s.focus === 'name' || undefined} data-target="name">
                  {s.name}
                  {s.focus === 'name' ? <i className="op-caret" /> : null}
                </span>
                <label>PHONE NUMBER</label>
                <span className="op-field" data-focus={s.focus === 'phone' || undefined} data-target="phone">
                  {s.phone}
                  {s.focus === 'phone' ? <i className="op-caret" /> : null}
                </span>
                <small>The shop calls this number if there is a problem with the order.</small>
              </div>
            </section>
            <section className="op-step" data-on={s.step === 'pay' || undefined}>
              <h3>How you will pay</h3>
              {table ? (
                <PayOption icon={BagIcon} title="Pay at the counter" hint="Pay at the counter after you order. The shop starts your order once you have paid." on />
              ) : (
                <>
                  <PayOption icon={CardIcon} title="Pay now by card" hint="Card, Apple Pay or Google Pay, through Stripe. Your card details go to Stripe, not to the shop." on />
                  <PayOption icon={BagIcon} title="Pay at the counter" hint="Pay at the counter after you order. The shop starts your order once you have paid." on={false} />
                </>
              )}
            </section>
            <section className="op-step op-paying" data-on={s.step === 'paying' || undefined}>
              <p className="op-slip-head">
                <b>{reel.shop.en}</b>
                <small>BILL · NUMBER GIVEN ONCE PAID</small>
              </p>
              <ul className="op-paylines">
                {lines.map((line) => (
                  <li key={line.key}>
                    <span>
                      <b>{line.qty} ×</b> {line.en}
                    </span>
                    <b>{money(line.price)}</b>
                  </li>
                ))}
              </ul>
              <p className="op-note">Pay to send your order to the shop.</p>
              <div className="op-card-form" data-done={s.stamp ? '' : undefined}>
                <span className="op-card-tab">
                  {CardIcon}
                  Card
                </span>
                <label>Card number</label>
                <span className="op-card-field">
                  4242 4242 4242 4242
                  <span className="op-visa">VISA</span>
                </span>
                <span className="op-card-pair">
                  <span>
                    <label>Expiry date</label>
                    <span className="op-card-field">12 / 29</span>
                  </span>
                  <span>
                    <label>Security code</label>
                    <span className="op-card-field">123</span>
                  </span>
                </span>
              </div>
            </section>
            <span className="op-stamp" data-on={s.stamp !== '' || undefined}>
              {s.stamp === 'sent' ? 'Sent' : 'Paid'}
            </span>
          </div>
          <footer className="op-foot">
            <span className="op-total">
              <small>TOTAL</small>
              <b>{money(total)}</b>
            </span>
            <span className="op-go" data-target="go" data-done={s.stamp ? '' : undefined}>
              <Roll>{button}</Roll>
              <span className="op-go__arrow" data-off={s.step === 'paying' || undefined}>
                <Arrow />
              </span>
            </span>
          </footer>
        </div>
      </div>
    </>
  )
}

const STEPS_COLLECTION = ['Received', 'Being prepared', 'Ready to collect', 'Collected']
const STEPS_TABLE = ['Received', 'Being prepared', 'On its way', 'Served']

function Status({ reel, s }: { reel: Reel; s: PhoneState }) {
  const table = reel.kind === 'table'
  const number = orderLabel(reel.order)
  const at = { sent: 0, preparing: 1, ready: 2, onway: 2, served: 3 }[s.status]
  const ready = s.status === 'ready' || s.status === 'onway'
  const toPay = table && !s.paid
  const message = {
    sent: table ? 'Sent. Pay at the counter and the shop will start it.' : 'Sent. Waiting for the shop to accept it.',
    preparing: 'Your order: being prepared.',
    ready: 'Ready to collect.',
    onway: 'Ready, and on its way to your table.',
    served: 'Served. Enjoy your meal!',
  }[s.status]
  const steps = table ? STEPS_TABLE : STEPS_COLLECTION
  const lines = linesOf(reel, s)
  return (
    <div className="op-status">
      <ShopBar reel={reel} table={table} />
      {table ? <TableHead /> : null}
      <div className="op-status__body">
        <Collapse open={ready} reveal="drop">
          <div className="op-banner">
            <span>
              <b>{table ? 'On its way' : 'Ready'}</b>
              <small>{table ? 'Your order is coming to your table.' : `Show ${number} at the counter to collect it.`}</small>
            </span>
            {table ? null : <strong>{number}</strong>}
          </div>
        </Collapse>
        <Collapse open={toPay}>
          <div className="op-counter">
            <small>PAY AT THE COUNTER</small>
            <strong>{money(totalOf(lines))}</strong>
            <b>Go to the counter and complete your payment.</b>
            <span>Show your order number at the counter. The shop starts your order once you have paid.</span>
          </div>
        </Collapse>
        <section className="op-number">
          <header>
            <small>ORDER NUMBER</small>
            <span className="op-live">
              <i /> Live
            </span>
          </header>
          <strong>{number}</strong>
          <p>
            <Roll variant="fade">{message}</Roll>
          </p>
          {table ? <small className="op-eatin">EAT IN · TABLE 4</small> : null}
          <Collapse open={s.status === 'sent' || s.status === 'preparing'}>
            <div className="op-art">
              <States
                value={s.status === 'preparing' ? 'preparing' : 'new'}
                states={{
                  new: (
                    <svg viewBox="0 0 120 90" width="128" height="96">
                      <path d="M34 10h52v68l-6.5-5-6.5 5-6.5-5-6.5 5-6.5-5-6.5 5-6.5-5L34 78Z" fill="currentColor" opacity="0.18" />
                      <path d="M34 10h52v68l-6.5-5-6.5 5-6.5-5-6.5 5-6.5-5-6.5 5-6.5-5L34 78Z" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
                      <path d="M47 44l9 9 18-20" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ),
                  preparing: (
                    <svg viewBox="0 0 120 90" width="128" height="96">
                      <path d="M44 30c-5-6 5-10 0-17" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
                      <path d="M60 26c-5-6 5-10 0-17" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
                      <path d="M76 30c-5-6 5-10 0-17" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
                      <path d="M18 44h84c0 22-18 38-42 38S18 66 18 44Z" fill="currentColor" />
                      <path d="M18 44h84" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                      <ellipse cx="60" cy="44" rx="38" ry="5" fill="white" opacity="0.35" />
                    </svg>
                  ),
                }}
              />
            </div>
          </Collapse>
          <ol className="op-stations" style={{ ['--at' as string]: at } as CSSProperties}>
            {steps.map((label, i) => (
              <li key={label} data-state={i < at || (i === at && s.status === 'served') ? 'done' : i === at ? 'now' : undefined}>
                <span className="op-dot">
                  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3.5 8.5l3 3 6-7" />
                  </svg>
                </span>
                <small>{label}</small>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  )
}

export function OrderPhone({ reel, s, width, style }: { reel: Reel; s: PhoneState; width: number; style?: CSSProperties }) {
  const { shop } = reel
  const theme = {
    ['--shop' as string]: shop.accent,
    ['--shop-deep' as string]: shop.accentDeep,
    ['--shop-ink' as string]: shop.accentInk,
  } as CSSProperties
  return (
    <Phone width={width} dark={s.screen === 'camera'} className="op-phone" style={{ ...theme, ...style }} time="12:00">
      <div className="op-screens">
        <div className="op-screen" data-on={s.screen === 'camera' || undefined}>
          <Camera reel={reel} s={s} />
        </div>
        <div className="op-screen op-screen--paper" data-on={s.screen === 'menu' || undefined}>
          <Menu reel={reel} s={s} />
          {OPTIONS[reel.id].length ? <Chooser reel={reel} s={s} /> : null}
          <div className="op-dim op-dim--chooser" data-on={s.chooser || undefined} />
        </div>
        <div className="op-screen op-screen--paper" data-on={s.screen === 'status' || undefined}>
          <Status reel={reel} s={s} />
        </div>
        <BillSheet reel={reel} s={s} />
      </div>
    </Phone>
  )
}
