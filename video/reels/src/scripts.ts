import type { Act } from '@kit/act'
import type { ReelId } from './data'
import type { DashState } from './dash/Dashboard'
import type { PhoneState } from './order/OrderPhone'
import { tapAt, until } from './timeline'

// Each Reel's two scripts, the customer's phone and the shop's dashboard,
// timed to the Reel's beats (data.ts). Times are seconds from the first frame.

type P = Act<PhoneState>
type D = Act<DashState>

const qty = (i: number, n = 1) => (s: PhoneState) => ({ qty: s.qty.map((q, k) => (k === i ? q + n : q)) })

async function scan(a: P, at: number) {
  await until(a, at + 0.2)
  await a.set({ lock: true })
  await until(a, at + 0.7)
  await a.set({ link: true })
  await tapAt(a, at + 1.4, 'link')
  await a.set({ screen: 'menu', link: false, lock: false })
}

/** Bill to payment for a collection order: confirm, details (filled in), how you will pay, the card form, Pay. */
async function payByCard(a: P, t: { confirm: number; details?: number; next: number; toPayment: number; pay: number; status: number }) {
  await tapAt(a, t.confirm, 'go')
  await a.set({ step: 'details', name: t.details ? '' : 'Sam', phone: t.details ? '' : '07700 900123' })
  if (t.details) {
    await tapAt(a, t.details, 'name')
    await a.set({ focus: 'name' })
    await a.type('name', 'Sam', { interval: 70 })
    await tapAt(a, t.details + 0.6, 'phone')
    await a.set({ focus: 'phone' })
    await a.type('phone', '07700 900123', { interval: 32 })
    await a.set({ focus: '' })
  }
  await tapAt(a, t.next, 'go')
  await a.set({ step: 'pay' })
  await tapAt(a, t.toPayment, 'go')
  await a.set({ step: 'paying' })
  await tapAt(a, t.pay, 'go')
  await a.set({ stamp: 'paid' })
  await until(a, t.status)
  await a.set({ screen: 'status', sheet: false, status: 'sent', hint: '' })
  await a.wait(500)
  await a.snap({ step: 'bill', stamp: '' })
}

async function ready(a: P, preparingAt: number, readyAt: number) {
  await until(a, preparingAt)
  await a.set({ status: 'preparing' })
  await until(a, readyAt)
  await a.set({ status: 'ready' })
}

export const PHONE: Record<ReelId, (a: P) => Promise<void>> = {
  async stall(a) {
    await scan(a, 2.3)
    a.mark('pick')
    await tapAt(a, 6.0, 'add-0')
    await a.set({ chooser: true })
    await tapAt(a, 6.9, 'add-to-order')
    await a.set({ chooser: false, hint: '+ 1 × Original Osaka' })
    await a.set(qty(0))
    a.mark('pay')
    await tapAt(a, 7.9, 'peek')
    await a.set({ sheet: true })
    await payByCard(a, { confirm: 8.7, next: 9.5, toPayment: 10.3, pay: 11.1, status: 12.3 })
    await ready(a, 15.0, 18.3)
  },
  async takeaway(a) {
    await scan(a, 2.4)
    a.mark('choose')
    await tapAt(a, 6.1, 'add-0')
    await a.set({ chooser: true })
    await tapAt(a, 7.0, 'opt-0-2')
    await a.set({ picks: [2, 0] })
    await tapAt(a, 7.8, 'opt-1-1')
    await a.set({ picks: [2, 1] })
    await tapAt(a, 8.6, 'add-to-order')
    await a.set({ chooser: false, hint: '+ 1 × Classic Pearl Milk Tea' })
    await a.set(qty(0))
    a.mark('pay')
    await tapAt(a, 9.6, 'peek')
    await a.set({ sheet: true })
    await payByCard(a, { confirm: 10.3, next: 11.0, toPayment: 11.8, pay: 12.6, status: 13.8 })
    await ready(a, 16.5, 19.9)
  },
  async cafe(a) {
    await scan(a, 2.5)
    a.mark('add')
    await tapAt(a, 6.0, 'add-0')
    await a.set({ chooser: true })
    await tapAt(a, 6.8, 'add-to-order')
    await a.set({ chooser: false, hint: '+ 1 × Flat white' })
    await a.set(qty(0))
    await a.scroll('menu', 'food', { duration: 500, offset: 8 })
    await tapAt(a, 7.85, 'add-2')
    await a.set({ hint: '+ 1 × Bacon roll' })
    await a.set(qty(2))
    await tapAt(a, 8.3, 'peek')
    await a.set({ sheet: true })
    a.mark('details')
    await payByCard(a, { confirm: 8.85, details: 9.45, next: 11.0, toPayment: 11.7, pay: 12.6, status: 14.0 })
    await ready(a, 17.0, 20.2)
  },
  async restaurant(a) {
    await scan(a, 5.1)
    a.mark('add')
    await tapAt(a, 6.9, 'add-0')
    await a.set(qty(0))
    await tapAt(a, 7.5, 'add-1')
    await a.set(qty(1))
    await tapAt(a, 8.0, 'peek')
    await a.set({ sheet: true })
    await until(a, 8.4)
    await a.set({ tom: true })
    await tapAt(a, 9.2, 'go')
    a.mark('details')
    await a.set({ step: 'details', name: 'Sam', phone: '' })
    await tapAt(a, 9.8, 'phone')
    await a.set({ focus: 'phone' })
    await a.type('phone', '07700 900123', { interval: 32 })
    await a.set({ focus: '' })
    a.mark('send')
    await tapAt(a, 11.3, 'go')
    await a.set({ step: 'pay' })
    await tapAt(a, 12.0, 'go')
    await a.set({ stamp: 'sent' })
    await until(a, 12.9)
    await a.set({ screen: 'status', sheet: false, status: 'sent', hint: '' })
    await a.wait(500)
    await a.snap({ step: 'bill', stamp: '' })
    await until(a, 19.0)
    await a.set({ paid: true, status: 'preparing' })
    await until(a, 22.2)
    await a.set({ status: 'onway' })
    await until(a, 23.9)
    await a.set({ status: 'served' })
  },
}

async function board(a: D, t: { arrive: number; accept: number; ready: number }) {
  await until(a, t.arrive)
  await a.set({ arrived: true })
  await tapAt(a, t.accept, 'accept')
  await a.set({ col: 'preparing' })
  await tapAt(a, t.ready, 'ready')
  await a.set({ col: 'ready' })
}

export const DASH: Record<ReelId, (a: D) => Promise<void>> = {
  stall: (a) => board(a, { arrive: 13.5, accept: 16.1, ready: 17.0 }),
  takeaway: (a) => board(a, { arrive: 15.1, accept: 17.8, ready: 18.7 }),
  cafe: (a) => board(a, { arrive: 15.5, accept: 18.1, ready: 19.0 }),
  async restaurant(a) {
    await until(a, 3.4)
    await a.set({ focus: true })
    await until(a, 13.0)
    await a.snap({ scene: 'board', focus: false })
    await until(a, 14.3)
    await a.set({ arrived: true })
    await tapAt(a, 17.0, 'paid')
    await a.set({ paid: true })
    await tapAt(a, 18.2, 'accept')
    await a.set({ col: 'preparing' })
    await until(a, 22.0)
    await a.snap({ col: 'ready' })
    await until(a, 24.5)
    await a.snap({ scene: 'floor' })
    await tapAt(a, 26.1, 'tile-4')
    await a.set({ tile: true })
  },
}
