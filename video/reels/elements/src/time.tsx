import { createContext, useContext, type CSSProperties } from 'react'

// Animation time, in seconds. Renders seek it frame by frame, so every frame is
// exact. Outside a timeline it is Infinity: everything shows its end state,
// which is what static posts use.
const TimeContext = createContext<number>(Infinity)

export const TimeProvider = TimeContext.Provider

export function useTime() {
  return useContext(TimeContext)
}

export const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3)
export const easeInOutCubic = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)

/** Eased 0 to 1 progress of a beat that starts at `start` and lasts `dur`. */
export function progress(t: number, start: number, dur: number, ease = easeOutCubic) {
  if (t <= start) return 0
  if (t >= start + dur) return 1
  return ease((t - start) / dur)
}

/** Fade and rise in from `px` below. Moves inward only, never across a safe edge. */
export function enter(t: number, start: number, dur = 0.6, px = 24): CSSProperties {
  const p = progress(t, start, dur)
  return { opacity: p, transform: `translateY(${(1 - p) * px}px)` }
}

/** Fade in while growing from `from` to full size, from the element's centre. */
export function grow(t: number, start: number, dur = 0.7, from = 0.94): CSSProperties {
  const p = progress(t, start, dur)
  return { opacity: p, transform: `scale(${from + (1 - from) * p})` }
}

/** A short press: dips to `depth` and back, for tapping the key action. */
export function press(t: number, at: number, depth = 0.96): CSSProperties {
  const d = 0.24
  if (t < at || t > at + d) return {}
  const x = (t - at) / d
  const s = 1 - (1 - depth) * Math.sin(Math.PI * x)
  return { transform: `scale(${s})` }
}
