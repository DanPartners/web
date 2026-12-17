// Render the Reels to MP4 (H.264, 1080 × 1920, 30 fps, no audio), each with a
// cover PNG, and check every sampled frame against Instagram's overlay zones.
//
//   node scripts/render.mjs [stall takeaway cafe restaurant] [--url http://localhost:5190]
//        [--check-only] [--every 3]
//
// The page runs on the kit's virtual clock (?render), so time moves only when
// this script steps it, one frame at a time: every frame is exact and every
// beat lands on its frame. Needs the dev server (npm run dev) and ffmpeg.
//
// Safe zone: the element library's own check (elements/src/safe-zone.tsx,
// checkSafe against safe.reel: x 60 to 900, y 160 to 1440) runs on the whole
// frame every --every'th frame (every 0.1 s by default, as the library checks
// its own elements); any breach fails the run. A press must also land above a
// stage's faded foot. At each beat a still with the library's SafeZoneOverlay
// drawn on is saved to out/guide/. The logo masters are checked against
// elements/brand/logo/SHA256SUMS first, as the library's build does.

import { spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..')
const args = process.argv.slice(2)
const flag = (name, fallback) => {
  const i = args.indexOf(name)
  return i >= 0 ? args[i + 1] : fallback
}
const base = flag('--url', 'http://localhost:5190')
const every = Number(flag('--every', '3'))
const checkOnly = args.includes('--check-only')
const ALL = ['stall', 'takeaway', 'cafe', 'restaurant']
const ids = args.filter((a, i) => ALL.includes(a) && !String(args[i - 1]).startsWith('--'))
const reels = ids.length ? ids : ALL
const FPS = 30
const COVER_AT = { stall: 18.9, takeaway: 20.5, cafe: 20.8, restaurant: 23.0 }

const stills = new Set(String(flag('--stills', '')).split(',').filter(Boolean).map((s) => Math.round(Number(s) * FPS)))

const out = join(root, 'out')
mkdirSync(join(out, 'guide'), { recursive: true })
mkdirSync(join(out, 'stills'), { recursive: true })

const browser = await chromium.launch({ executablePath: process.env.CHROME ?? '/usr/local/bin/google-chrome', args: ['--hide-scrollbars', '--force-color-profile=srgb'] })

const logos = join(root, 'elements/brand/logo')
for (const line of readFileSync(join(logos, 'SHA256SUMS'), 'utf8').trim().split('\n')) {
  const [hash, name] = line.split(/\s+/)
  if (createHash('sha256').update(readFileSync(join(logos, name))).digest('hex') !== hash) {
    console.error(`elements/brand/logo/${name} differs from the master (SHA256SUMS). Restore it; never edit logo files.`)
    process.exit(1)
  }
}

/** In the page: the library's check on the frame, plus any press in a stage's faded foot. */
function auditFrame() {
  const bad = window.__checkReel().map(({ what, rect: r }) => `${what} at x ${Math.round(r.x0)}–${Math.round(r.x1)}, y ${Math.round(r.y0)}–${Math.round(r.y1)}`)
  for (const el of document.querySelectorAll('.reel [data-pressed]')) {
    const stage = el.closest('.ss-stage')
    const r = el.getBoundingClientRect()
    if (stage && (r.top + r.bottom) / 2 > stage.getBoundingClientRect().bottom - 24) bad.push(`pressed in the faded foot: ${el.getAttribute('data-target') ?? el.tagName}`)
  }
  return bad
}

/** The library's own proof that its checker catches a breach, on this page. */
function probeCatches() {
  const reel = document.querySelector('.reel')
  const probe = document.createElement('div')
  probe.textContent = 'probe'
  probe.style.cssText = 'position:absolute;left:940px;top:1200px;font-size:30px'
  reel.appendChild(probe)
  const n = window.__checkReel().length
  probe.remove()
  return n > 0
}

async function guide(page, on) {
  await page.evaluate(async (on) => {
    window.__setGuide(on)
    await window.__stageshow.clock.settle()
  }, on)
}

const report = {}
for (const id of reels) {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 })
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  await page.goto(`${base}/?reel=${id}&render`, { waitUntil: 'load' })
  await page.waitForFunction(() => window.__stageshow?.clock && window.__reelT0 !== undefined)
  await page.evaluate(() => document.fonts.ready)
  // Placement: let layout settle without moving time
  for (let i = 0; i < 200; i++) {
    const placing = await page.evaluate(async () => {
      const c = window.__stageshow.clock
      await c.flushLayout()
      await c.settle()
      return document.querySelectorAll('.ss-stage[data-placing]').length
    })
    if (!placing) break
    await page.waitForTimeout(20)
  }
  if (!(await page.evaluate(probeCatches))) throw new Error(`${id}: the safe-zone check missed a deliberate breach`)
  const cdp = await page.context().newCDPSession(page)
  const { beats, duration } = await page.evaluate(() => window.__reel)
  const frames = Math.round(duration * FPS)
  // A guide still in the middle of each beat
  const beatFrames = new Map()
  beats.forEach((at, k) => beatFrames.set(Math.round(((at + (beats[k + 1] ?? duration)) / 2) * FPS), k))
  const coverFrame = Math.round(COVER_AT[id] * FPS)
  const mp4 = join(out, `${id}.mp4`)
  const ff = checkOnly
    ? null
    : spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', '-r', String(FPS), '-movflags', '+faststart', mp4], { stdio: ['pipe', 'inherit', 'inherit'] })
  const violations = []
  const t0 = Date.now()
  for (let f = 0; f < frames; f++) {
    if (f > 0) await page.evaluate(() => window.__stageshow.clock.step(1))
    if (f % every === 0) {
      const bad = await page.evaluate(auditFrame)
      for (const b of bad) violations.push(`${(f / FPS).toFixed(2)}s ${b}`)
    }
    if (ff) {
      const { data } = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 95, captureBeyondViewport: false })
      const buf = Buffer.from(data, 'base64')
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r))
    }
    if (f === coverFrame && !checkOnly) await page.screenshot({ path: join(out, `${id}-cover.png`) })
    if (stills.has(f)) await page.screenshot({ path: join(out, 'stills', `${id}-${(f / FPS).toFixed(1)}.png`) })
    if (beatFrames.has(f)) {
      await guide(page, true)
      await page.screenshot({ path: join(out, 'guide', `${id}-${String(beatFrames.get(f)).padStart(2, '0')}.png`) })
      await guide(page, false)
    }
  }
  if (ff) {
    ff.stdin.end()
    await new Promise((r) => ff.on('close', r))
  }
  const first = new Map()
  for (const v of violations) {
    const [, at, what] = v.replace(/\s+/g, " ").match(/^([\d.]+s) (.*)$/)
    if (!first.has(what)) first.set(what, at)
  }
  const unique = [...first].map(([what, at]) => `${what} (first at ${at})`)
  report[id] = { frames, checked: Math.ceil(frames / every), violations: violations.length, unique: unique.slice(0, 30), errors, seconds: Math.round((Date.now() - t0) / 1000) }
  console.log(`${id}: ${frames} frames, ${report[id].checked} checked, ${violations.length} outside the clear area${errors.length ? `, ${errors.length} page errors` : ''} (${report[id].seconds}s)`)
  for (const u of unique.slice(0, 12)) console.log(`  ${u}`)
  for (const e of errors.slice(0, 5)) console.log(`  error: ${e}`)
  await page.close()
}
await browser.close()
writeFileSync(join(out, 'safe-zone.json'), JSON.stringify(report, null, 2))
const failed = Object.values(report).some((r) => r.violations || r.errors.length)
console.log(failed ? 'safe zone: FAILED' : 'safe zone: passed')
process.exit(failed ? 1 : 0)
