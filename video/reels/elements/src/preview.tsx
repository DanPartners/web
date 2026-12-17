import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import './tokens.css'
import { registry } from './registry'
import { checkSafe } from './safe-zone'
import { TimeProvider } from './time'
import { safe } from './tokens'

// preview.html?el=<id>[&guide=1][&t=<seconds>][&play=1]
// With no el, lists every element. Renders drive window.__el.seek(t).

const q = new URLSearchParams(location.search)
const entry = registry.find((e) => e.id === q.get('el'))
const guide = q.get('guide') === '1'

declare global {
  interface Window {
    __el: { seek: (t: number) => void; check: () => ReturnType<typeof checkSafe>; duration: number }
  }
}

let setTime: (t: number) => void = () => {}

function App() {
  const start = q.has('t') ? Number(q.get('t')) : entry?.duration && q.get('play') === '1' ? 0 : Infinity
  const [t, setT] = useState(start)
  setTime = setT
  useEffect(() => {
    if (!entry?.duration || q.get('play') !== '1') return
    const t0 = performance.now()
    let id = 0
    const tick = () => {
      setT(((performance.now() - t0) / 1000) % (entry.duration! + 1))
      id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [])
  if (!entry)
    return (
      <ul style={{ color: '#fff', padding: 40, font: '18px/2 "DM Sans", sans-serif' }}>
        {registry.map((e) => (
          <li key={e.id}>
            <a style={{ color: '#fff' }} href={`?el=${e.id}${e.duration ? '&play=1' : ''}`}>
              {e.title}
            </a>{' '}
            (<a style={{ color: '#fff' }} href={`?el=${e.id}&guide=1`}>guide</a>)
          </li>
        ))}
      </ul>
    )
  return <TimeProvider value={t}>{entry.render(guide)}</TimeProvider>
}

window.__el = {
  seek: (t) => flushSync(() => setTime(t)),
  check: () => checkSafe(document.querySelector<HTMLElement>('[data-frame]')!, safe[entry!.format]),
  duration: entry?.duration ?? 0,
}

createRoot(document.getElementById('root')!).render(<App />)
