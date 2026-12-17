import type { Act } from '@kit/act'
import { clock } from '@kit/clock'

// Every Reel runs on one clock: the director stamps the first frame, and each
// stage's script waits for its beats against that stamp. A stage that starts
// a few frames late (fonts, layout) still lands each beat on its frame.

type Host = { __reelT0?: number }

export function stampStart() {
  const w = window as unknown as Host
  if (w.__reelT0 === undefined) w.__reelT0 = clock.now()
  return w.__reelT0
}

export const elapsed = () => clock.now() - stampStart()

/** Wait until `sec` seconds after the first frame. */
export function until<S>(a: Act<S>, sec: number) {
  return a.wait(Math.max(0, sec * 1000 - elapsed()))
}

/** A tap: the finger is already there, as on a phone; only the press shows. */
export async function tap<S>(a: Act<S>, target: string) {
  // Follow a target that is still sliding in (a sheet opening), then press
  for (let i = 0; i < 12; i++) {
    const before = a.center(target)
    await a.move(target, { duration: 34 })
    const after = a.center(target)
    if (Math.hypot(after.x - before.x, after.y - before.y) < 0.5) break
  }
  await a.click(target)
}

/** Tap at a beat time: the press lands on `sec` once the target has settled. */
export async function tapAt<S>(a: Act<S>, sec: number, target: string) {
  await until(a, sec - 0.33)
  await tap(a, target)
}
