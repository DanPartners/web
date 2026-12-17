import { useEffect, useState } from 'react'
import { clock } from '@kit/clock'
import { Stage } from '@kit/stage'
import { CaptionBar } from '../elements/src/elements/caption-bar'
import { EndCard } from '../elements/src/elements/end-card'
import { Accent, HookTitle } from '../elements/src/elements/hook-title'
import { Phrase, phrases } from '../elements/src/parts'
import { checkSafe, SafeZoneOverlay } from '../elements/src/safe-zone'
import { progress, TimeProvider } from '../elements/src/time'
import { safe } from '../elements/src/tokens'
import { REELS, type Reel as ReelData, type ReelId, type View } from './data'
import { Dashboard, DASH_START, type DashState } from './dash/Dashboard'
import { OrderPhone, PHONE_START, type PhoneState } from './order/OrderPhone'
import { DASH, PHONE } from './scripts'
import { elapsed, stampStart } from './timeline'

// One Reel, 1080 × 1920. Everything that matters sits inside the area
// Instagram leaves clear (safe.reel: x 180 to 900, y 160 to 1440, centred on
// the frame at x 540): the phone
// or the dashboard at the top of it, each on its own stage, the element
// library's caption bar under them, and its hook title and end card over the
// whole frame. Only the paper runs to the frame's edges.

// The tallest caption bar (two lines of Chinese) starts at y 1129; the phone
// stage ends 24px above it. The dashboard stage is shorter, so the window it
// crops still reads as a desktop window, and is centred in the same space
// (reel.css).
const STAGE_W = 720
const PHONE_H = 929
const DASH_H = 680
const PHONE_W = 450
const DASH_SCALE = 672 / 712

export type Solo = 'phone' | 'dash' | null

function beatAt(reel: (typeof REELS)[ReelId], t: number) {
  let i = 0
  reel.beats.forEach((b, k) => {
    if (t >= b.at * 1000) i = k
  })
  return i
}

export function Reel({ id, solo, guide: guideAtStart }: { id: ReelId; solo: Solo; guide: boolean }) {
  const reel = REELS[id]
  const [guide, setGuide] = useState(guideAtStart)
  Object.assign(window, { __setGuide: setGuide, __checkReel: checkReel })
  stampStart()
  ;(window as unknown as { __reel?: object }).__reel = { beats: reel.beats.map((b) => b.at), duration: reel.duration }
  const [beat, setBeat] = useState(0)
  useEffect(() => {
    const timers = reel.beats.map((b, k) => clock.timeout(() => setBeat(k), Math.max(0, b.at * 1000 - elapsed())))
    return () => timers.forEach((t) => clock.clearTimeout(t))
  }, [reel])
  const view: View = solo ?? reel.beats[beat]!.view
  const phoneStart: PhoneState = { ...PHONE_START }
  const dashStart: DashState = { ...DASH_START, scene: reel.kind === 'table' ? 'cards' : 'board' }
  return (
    <main className="reel" data-reel={id} data-view={view} data-solo={solo ?? undefined}>
      <div className="reel__stage reel__stage--phone" data-on={view === 'phone' || undefined}>
        <Stage<PhoneState>
          width={STAGE_W}
          height={PHONE_H}
          initial={phoneStart}
          poster={{ ...phoneStart, screen: 'status', status: 'ready', qty: [1, 0, 0, 0] }}
          script={PHONE[id]}
          play="once"
          cursor={{ at: { x: STAGE_W / 2, y: 700 }, style: 'touch', ripple: true }}
          className="reel-stage"
        >
          {(s) => (
            <div className="reel-fade reel-fade--phone">
              <OrderPhone reel={reel} s={s} width={PHONE_W} />
            </div>
          )}
        </Stage>
      </div>
      <div className="reel__stage reel__stage--dash" data-on={view === 'dash' || undefined}>
        <Stage<DashState>
          width={STAGE_W}
          height={DASH_H}
          initial={dashStart}
          poster={{ ...dashStart, scene: 'board', arrived: true, col: 'ready', paid: true }}
          script={DASH[id]}
          play="once"
          cursor={{ at: { x: STAGE_W / 2, y: 400 }, style: 'touch', ripple: true }}
          className="reel-stage"
        >
          {(s) => (
            <div className="reel-fade reel-fade--dash">
              <div className="reel-dash" style={{ transform: `scale(${DASH_SCALE})` }}>
                <Dashboard reel={reel} s={s} />
              </div>
            </div>
          )}
        </Stage>
      </div>
      {solo ? null : <Overlays reel={reel} />}
      {guide ? <SafeZoneOverlay format="reel" /> : null}
    </main>
  )
}

/** Seconds since the first frame, updated every animation frame (one per video frame when rendering). */
function useReelTime() {
  const [t, setT] = useState(0)
  useEffect(() => {
    let id = 0
    const tick = () => {
      setT(elapsed() / 1000)
      id = clock.raf(tick)
    }
    id = clock.raf(tick)
    return () => clock.cancelRaf(id)
  }, [])
  return t
}

const FADE = 0.35

/**
 * The library's elements on the Reel's clock. Each gets its own time from
 * when its beat starts, so it animates as it does in the library: the hook
 * title over the opening beat, one caption bar per captioned beat (numbered,
 * the outgoing one fading as the next comes in) and the end card last.
 */
function Overlays({ reel }: { reel: ReelData }) {
  const t = useReelTime()
  const { beats } = reel
  const firstScene = beats[1]!.at
  const endAt = beats.find((b) => b.view === 'end')!.at
  const captioned = beats.flatMap((b, i) => (b.zh ? [{ ...b, next: beats[i + 1]?.at ?? reel.duration }] : []))
  const [zhLead, zhRest] = reel.title.zh.split(' Dan')[0]!.match(/^(.+?)(如何使用)$/)!.slice(1)
  return (
    <>
      {captioned.map((b, k) =>
        t >= b.at && t < b.next + FADE ? (
          <div key={b.at} className="reel__layer" style={{ opacity: 1 - progress(t, b.next, FADE) }}>
            <TimeProvider value={t - b.at}>
              <CaptionBar zh={phrases(b.zh.split('|'))} en={b.en} step={String(k + 1).padStart(2, '0')} at={0.15} />
            </TimeProvider>
          </div>
        ) : null,
      )}
      {t < firstScene + FADE ? (
        <div className="reel__layer" style={{ opacity: 1 - progress(t, firstScene, FADE) }}>
          <TimeProvider value={t}>
            <HookTitle
              kicker={{ zh: reel.shop.zh, en: reel.shop.en }}
              zh={
                <>
                  <Phrase>{zhLead}</Phrase>
                  <Phrase>
                    {zhRest} <Accent>Dan</Accent>
                  </Phrase>
                </>
              }
              en={reel.title.en}
            />
          </TimeProvider>
        </div>
      ) : null}
      {t >= endAt ? (
        <div className="reel__layer" style={{ opacity: progress(t, endAt, FADE) }}>
          <TimeProvider value={t - endAt}>
            <EndCard format="reel" />
          </TimeProvider>
        </div>
      ) : null}
    </>
  )
}

/**
 * The library's safe-zone check on the whole Reel, for the renderer, called
 * the way the library calls it. The hook title and end card are library
 * frames, checked with their own frame as the root (their paper ground fills
 * the frame by design). Each stage clips everything it draws (sheets parked
 * below the phone's screen, a menu scrolled past), so the stage's own box is
 * what the viewer can see and is what gets tested; the rest of the Reel (the
 * caption bars) is checked as it stands.
 */
export function checkReel() {
  const reel = document.querySelector<HTMLElement>('.reel')!
  const box = safe.reel
  const frames = [...reel.querySelectorAll<HTMLElement>('.reel__layer > [data-frame]')]
  const stages = [...reel.querySelectorAll<HTMLElement>('.ss-stage')]
  const parts = [...frames, ...stages]
  parts.forEach((el) => el.setAttribute('data-bg', ''))
  const out = checkSafe(reel, box)
  parts.forEach((el) => el.removeAttribute('data-bg'))
  for (const frame of frames) out.push(...checkSafe(frame, box))
  const origin = reel.getBoundingClientRect()
  for (const stage of stages) {
    if (Number(getComputedStyle(stage.closest('.reel__stage')!).opacity) === 0) continue
    const r = stage.getBoundingClientRect()
    const rect = { x0: r.left - origin.left, y0: r.top - origin.top, x1: r.right - origin.left, y1: r.bottom - origin.top }
    if (rect.x0 < box.x0 - 0.5 || rect.y0 < box.y0 - 0.5 || rect.x1 > box.x1 + 0.5 || rect.y1 > box.y1 + 0.5) out.push({ what: '<stage>', rect })
  }
  return out
}
