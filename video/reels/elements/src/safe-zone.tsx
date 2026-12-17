import { frame, safe, type Box, type Format } from './tokens'

// Dev-only guide. Never ship a render with it on: the render script only turns
// it on for the *.guide.png review files.

const shade = 'rgba(214, 40, 40, 0.22)'
const edge = 'rgba(214, 40, 40, 0.9)'

/** Instagram UI areas on a 1080x1920 reel, drawn as no-go zones. The left 180 px is kept clear to mirror the button column, so content centres on x 540. */
const REEL_UI: { box: Box; label: string }[] = [
  { box: { x0: 0, y0: 0, x1: 1080, y1: 160 }, label: 'top bar' },
  { box: { x0: 900, y0: 900, x1: 1080, y1: 1440 }, label: 'buttons' },
  { box: { x0: 0, y0: 1440, x1: 1080, y1: 1920 }, label: 'caption area' },
  { box: { x0: 0, y0: 900, x1: 180, y1: 1440 }, label: 'side padding' },
]

export function SafeZoneOverlay({ format }: { format: Format }) {
  const { width, height } = frame[format]
  const s = safe[format]
  const label = { position: 'absolute', font: '600 20px/1 "DM Sans", sans-serif', color: '#fff', background: edge, padding: '6px 10px', borderRadius: 6 } as const
  return (
    <div data-guide aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <path
          fillRule="evenodd"
          fill={shade}
          d={`M0 0H${width}V${height}H0Z M${s.x0} ${s.y0}V${s.y1}H${s.x1}V${s.y0}Z`}
        />
        <rect x={s.x0} y={s.y0} width={s.x1 - s.x0} height={s.y1 - s.y0} fill="none" stroke={edge} strokeWidth={3} strokeDasharray="14 10" />
        {format === 'reel'
          ? REEL_UI.map(({ box }, i) => <rect key={i} x={box.x0} y={box.y0} width={box.x1 - box.x0} height={box.y1 - box.y0} fill={shade} />)
          : null}
      </svg>
      <span style={{ ...label, left: s.x0 + 8, top: s.y0 + 8 }}>
        safe x {s.x0}-{s.x1}, y {s.y0}-{s.y1}
      </span>
      {format === 'reel'
        ? REEL_UI.map(({ box, label: text }) => (
            <span key={text} style={{ ...label, left: box.x0 + 12, top: box.y0 + 12 }}>
              {text}
            </span>
          ))
        : null}
    </div>
  )
}

export type Violation = { what: string; rect: Box }

/**
 * Every visible piece of content inside the frame: text runs, logos and other
 * SVG or images, and any box with a fill, border or shadow (cards, chips,
 * buttons, phones). Subtrees marked data-bg are background and may bleed.
 */
export function checkSafe(root: HTMLElement, box: Box): Violation[] {
  const origin = root.getBoundingClientRect()
  const out: Violation[] = []
  const rel = (r: DOMRect): Box => ({ x0: r.left - origin.left, y0: r.top - origin.top, x1: r.right - origin.left, y1: r.bottom - origin.top })
  const tol = 0.5
  const inside = (b: Box) => b.x0 >= box.x0 - tol && b.y0 >= box.y0 - tol && b.x1 <= box.x1 + tol && b.y1 <= box.y1 + tol
  const name = (el: Element) => {
    const t = (el.textContent ?? '').trim().slice(0, 40)
    return `<${el.tagName.toLowerCase()}${el.getAttribute('aria-label') ? ` ${el.getAttribute('aria-label')}` : ''}>${t ? ` "${t}"` : ''}`
  }
  const hidden = (el: Element | null): boolean => {
    for (let e = el; e && e !== root.parentElement; e = e.parentElement) {
      const cs = getComputedStyle(e)
      if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) return true
    }
    return false
  }
  const test = (el: Element, r: DOMRect) => {
    if (r.width < 0.5 || r.height < 0.5) return
    const b = rel(r)
    if (!inside(b)) out.push({ what: name(el), rect: b })
  }

  const walk = (el: Element) => {
    if (el.hasAttribute('data-bg') || el.hasAttribute('data-guide')) return
    if (hidden(el)) return
    if (el instanceof SVGElement || el instanceof HTMLImageElement || el.classList.contains('dan-logo')) {
      test(el, el.getBoundingClientRect())
      return
    }
    if (el !== root) {
      const cs = getComputedStyle(el)
      const painted =
        !/rgba\(\d+, \d+, \d+, 0\)|transparent/.test(cs.backgroundColor) ||
        parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth) + parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderRightWidth) > 0 ||
        cs.boxShadow !== 'none'
      if (painted) test(el, el.getBoundingClientRect())
    }
    for (const node of el.childNodes) {
      if (node.nodeType === Node.TEXT_NODE && node.textContent!.trim()) {
        const range = document.createRange()
        range.selectNodeContents(node)
        for (const r of range.getClientRects()) test(el, r)
      } else if (node.nodeType === Node.ELEMENT_NODE) walk(node as Element)
    }
  }
  walk(root)
  return out
}
