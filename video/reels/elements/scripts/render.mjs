// Renders every element in src/registry.tsx and checks safe zones.
//   node scripts/render.mjs              all PNGs, MP4s, guides, contact sheet
//   node scripts/render.mjs --check-only safe-zone check only
//   node scripts/render.mjs <id> ...     just these elements
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { chromium } from 'playwright-core'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'renders')
const args = process.argv.slice(2)
const checkOnly = args.includes('--check-only')
const only = args.filter((a) => !a.startsWith('--'))
const FPS = 30
const sizes = { reel: [1080, 1920], portrait: [1080, 1350], square: [1080, 1080], cover: [1640, 624] }
const chrome = ['/usr/local/bin/google-chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(existsSync)

mkdirSync(out, { recursive: true })
const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox', '--font-render-hinting=none', '--allow-file-access-from-files'] })

async function open(id, format, guide = false) {
  const [width, height] = sizes[format]
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 })
  const url = pathToFileURL(join(root, 'preview.html')).href + `?el=${id}${guide ? '&guide=1' : ''}`
  await page.goto(url)
  await page.evaluate(() => Promise.all(['500 40px "DM Sans"', '500 40px "Noto Sans TC"'].map((f) => document.fonts.load(f, '單Dan'))).then(() => document.fonts.ready))
  const fonts = await page.evaluate(() => ['500 40px "DM Sans"', '500 40px "Noto Sans TC"'].map((f) => document.fonts.check(f, '單Dan')))
  if (fonts.includes(false)) throw new Error(`${id}: fonts did not load (${fonts})`)
  return page
}

const entries = await (async () => {
  const p = await browser.newPage()
  await p.goto(pathToFileURL(join(root, 'preview.html')).href)
  const list = await p.evaluate(() => [...document.querySelectorAll('li > a:first-child')].map((a) => new URL(a.href).searchParams.get('el')))
  await p.close()
  return list
})()

// Registry metadata comes from the page itself so it never drifts.
async function meta(id) {
  const p = await browser.newPage()
  await p.goto(pathToFileURL(join(root, 'preview.html')).href + `?el=${id}`)
  const m = await p.evaluate(() => ({ duration: window.__el.duration, format: document.querySelector('[data-frame]').dataset.format, title: document.title }))
  await p.close()
  return m
}

let failed = 0
const report = []

// The checker has to catch a breach, or a pass means nothing.
{
  const p = await open('solution-reveal-reel', 'reel')
  const caught = await p.evaluate(() => {
    const f = document.querySelector('[data-frame]')
    const probe = document.createElement('div')
    probe.textContent = 'probe'
    probe.style.cssText = 'position:absolute;left:940px;top:1200px;font-size:30px'
    f.appendChild(probe)
    const v = window.__el.check()
    probe.remove()
    return v.length
  })
  await p.close()
  if (!caught) throw new Error('safe-zone checker missed a deliberate breach')
}

for (const id of entries) {
  if (only.length && !only.includes(id)) continue
  const { duration, format } = await meta(id)
  const page = await open(id, format)

  // Safe zone: every 0.1 s through an animation, and the final frame.
  const times = duration ? [...Array(Math.ceil(duration * 10) + 1).keys()].map((i) => Math.min(i / 10, duration)) : []
  times.push(Infinity)
  const breaches = []
  for (const t of times) {
    await page.evaluate((t) => window.__el.seek(t), t)
    for (const v of await page.evaluate(() => window.__el.check())) breaches.push({ t, ...v })
  }
  const r = (n) => Math.round(n)
  if (breaches.length) {
    failed++
    console.log(`FAIL ${id}`)
    for (const b of breaches.slice(0, 12)) console.log(`  t=${b.t} ${b.what} at x ${r(b.rect.x0)}-${r(b.rect.x1)}, y ${r(b.rect.y0)}-${r(b.rect.y1)}`)
  } else console.log(`pass ${id} (${format}${duration ? `, ${times.length} frames checked` : ''})`)
  report.push({ id, format, duration, pass: !breaches.length })

  if (!checkOnly) {
    await page.evaluate(() => window.__el.seek(Infinity))
    await page.screenshot({ path: join(out, `${id}.png`) })
    const g = await open(id, format, true)
    await g.screenshot({ path: join(out, `${id}.guide.png`) })
    await g.close()
    if (duration) await video(page, id, duration + 0.8)
  }
  await page.close()
}

async function video(page, id, seconds) {
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'slow', '-movflags', '+faststart', join(out, `${id}.mp4`)], { stdio: ['pipe', 'inherit', 'inherit'] })
  const done = new Promise((res, rej) => ff.on('close', (c) => (c ? rej(new Error(`ffmpeg ${c}`)) : res())))
  const n = Math.round(seconds * FPS)
  for (let f = 0; f < n; f++) {
    await page.evaluate((t) => window.__el.seek(t), f / FPS)
    const buf = await page.screenshot({ type: 'png' })
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r))
  }
  ff.stdin.end()
  await done
  console.log(`  video renders/${id}.mp4 (${n} frames)`)
}

if (!checkOnly && !only.length) await contactSheet()
await browser.close()
writeFileSync(join(out, 'safe-check.json'), JSON.stringify(report, null, 2) + '\n')
if (failed) {
  console.log(`\n${failed} element(s) break the safe zone`)
  process.exit(1)
}
console.log('\nall elements inside their safe zones')

async function contactSheet() {
  const rows = report
    .map(({ id, format, duration }) => {
      const tag = `${sizes[format].join('x')}${duration ? ` · animated ${duration}s · mp4` : ''}`
      return `<figure class="${format}"><div class="pair"><img src="${id}.png"><img src="${id}.guide.png"></div><figcaption><b>${id}</b><span>${tag} · safe zone pass</span></figcaption></figure>`
    })
    .join('')
  const logos = ['dan-logo.svg', 'dan-mark.svg', 'dan-logo-512.png', 'dan-mark-512.png', 'dan-apple-touch-icon.png']
    .map((f) => `<figure class="logo"><div class="tile"><img src="../brand/logo/${f}"></div><figcaption><b>${f}</b><span>master, byte-identical</span></figcaption></figure>`)
    .join('')
  const html = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="../dist/preview.css"><style>
  html,body{background:#e9e3d6}body{padding:72px;font-family:"DM Sans",sans-serif;color:#1b1916;width:2440px}
  h1{font-size:56px;font-weight:600;margin-bottom:8px} p.sub{font-size:24px;color:#5f5a50;margin-bottom:56px}
  h2{font-size:26px;letter-spacing:.08em;text-transform:uppercase;color:#5f5a50;margin:56px 0 24px;font-weight:600}
  .grid{display:flex;flex-wrap:wrap;gap:40px;align-items:flex-start}
  figure{background:#fffdf8;border:2px solid #1b19161f;border-radius:24px;padding:20px}
  .pair{display:flex;gap:12px} .pair img{display:block;border-radius:8px;border:1px solid #1b19161f}
  .reel .pair img{height:600px} .portrait .pair img{height:420px} .square .pair img{height:340px} .cover .pair img{height:300px}
  figcaption{display:flex;flex-direction:column;gap:4px;margin-top:14px;font-size:20px} figcaption span{color:#5f5a50;font-size:17px}
  .tile{width:300px;height:160px;display:grid;place-items:center;background:#f4efe4;border-radius:12px} .tile img{max-width:240px;max-height:110px}
  </style></head><body>
  <h1>Dan marketing element library</h1><p class="sub">Each element: final frame, then the same frame with the safe-zone guide (dev only). Regenerate with npm run render in elements/.</p>
  <h2>Logo masters</h2><div class="grid">${logos}</div>
  <h2>Reels 1080x1920</h2><div class="grid">${rows.split('</figure>').filter((s) => s.includes('class="reel"')).join('</figure>')}</figure></div>
  <h2>Posts, cover and brand sheets</h2><div class="grid">${rows.split('</figure>').filter((s) => s && !s.includes('class="reel"')).join('</figure>')}</figure></div>
  </body></html>`
  const file = join(out, 'contact-sheet.html')
  writeFileSync(file, html)
  const p = await browser.newPage({ viewport: { width: 2440, height: 1000 } })
  await p.goto(pathToFileURL(file).href)
  await p.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => (i.complete ? 0 : new Promise((r) => (i.onload = i.onerror = r))))]))
  await p.screenshot({ path: join(out, 'contact-sheet.png'), fullPage: true })
  await p.close()
  console.log('contact sheet renders/contact-sheet.png')
}
