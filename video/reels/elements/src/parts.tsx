import type { CSSProperties, ReactNode } from 'react'
import { color, font, frame, radius, safe, space, type, enTracking, zhTracking, type Format, type TypeStep } from './tokens'
import { SafeZoneOverlay } from './safe-zone'

/** A canvas at one of the brand formats. Paper ground; `guide` draws the safe-zone overlay (dev only). */
export function Frame({ format, guide = false, ground = color.paper, children }: { format: Format; guide?: boolean; ground?: string; children: ReactNode }) {
  const { width, height } = frame[format]
  return (
    <div data-frame data-format={format} style={{ position: 'relative', width, height, overflow: 'hidden', background: ground }}>
      {children}
      {guide ? <SafeZoneOverlay format={format} /> : null}
    </div>
  )
}

/** Fills the format's safe box and centres its children in a column. Lay screens out inside this. */
export function SafeArea({ format, justify = 'center', gap = 0, children, style }: { format: Format; justify?: CSSProperties['justifyContent']; gap?: number; children: ReactNode; style?: CSSProperties }) {
  const b = safe[format]
  return (
    <div
      style={{
        position: 'absolute',
        left: b.x0,
        top: b.y0,
        width: b.x1 - b.x0,
        height: b.y1 - b.y0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: justify,
        textAlign: 'center',
        gap,
        ...style,
      }}
    >
      {children}
    </div>
  )
}

export function textStyle(step: TypeStep, lang: 'zh' | 'en', scale = 1): CSSProperties {
  const s = type[step]
  return {
    fontFamily: lang === 'zh' ? font.zh : font.sans,
    fontSize: Math.round(s.size * scale),
    lineHeight: lang === 'zh' ? s.line + 0.08 : s.line,
    fontWeight: s.weight,
    letterSpacing: lang === 'zh' ? zhTracking : enTracking,
    textWrap: 'balance',
  }
}

/**
 * Chinese first, English below: the order for every bilingual line. The
 * English sits two type steps down in soft ink.
 */
export function Bilingual({
  zh,
  en,
  step = 'title',
  enStep,
  gap = space.sm,
  scale = 1,
  align = 'center',
  zhColor = color.ink,
  style,
  zhStyle,
  enStyle,
}: {
  zh: ReactNode
  en: ReactNode
  step?: TypeStep
  enStep?: TypeStep
  gap?: number
  scale?: number
  align?: 'center' | 'left'
  zhColor?: string
  style?: CSSProperties
  zhStyle?: CSSProperties
  enStyle?: CSSProperties
}) {
  const steps: TypeStep[] = ['display', 'title', 'heading', 'lead', 'body', 'caption', 'small']
  const en2 = enStep ?? steps[Math.min(steps.indexOf(step) + 2, steps.length - 1)]
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: align === 'center' ? 'center' : 'flex-start', textAlign: align, gap: gap * scale, ...style }}>
      <div lang="zh-Hant" style={{ ...textStyle(step, 'zh', scale), color: zhColor, ...zhStyle }}>
        {zh}
      </div>
      <div lang="en-GB" style={{ ...textStyle(en2, 'en', scale), fontWeight: 400, color: color.inkSoft, ...enStyle }}>
        {en}
      </div>
    </div>
  )
}

/**
 * A phrase that never breaks inside. Chinese wraps anywhere by default; wrap
 * each phrase of a line in one of these so a line only breaks between them.
 */
export function Phrase({ children }: { children: ReactNode }) {
  return <span style={{ display: 'inline-block' }}>{children}</span>
}

/** Phrase-by-phrase Chinese from a list of strings. */
export function phrases(parts: string[]) {
  return parts.map((p, i) => <Phrase key={i}>{p}</Phrase>)
}

/** A soft vermilion pill holding a short bilingual fact, Chinese first. */
export function Chip({ zh, en, scale = 1, style }: { zh: string; en: string; scale?: number; style?: CSSProperties }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: space.sm * scale,
        height: 64 * scale,
        padding: `0 ${space.lg * scale}px`,
        borderRadius: radius.pill,
        background: color.vermilionSoft,
        border: `${2 * scale}px solid #b83a2e33`,
        color: color.vermilion,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      <span lang="zh-Hant" style={{ fontFamily: font.zh, fontWeight: 600, fontSize: 28 * scale, letterSpacing: zhTracking }}>
        {zh}
      </span>
      <span aria-hidden style={{ width: 2 * scale, height: 24 * scale, background: '#b83a2e40' }} />
      <span lang="en-GB" style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 28 * scale, letterSpacing: enTracking }}>
        {en}
      </span>
    </div>
  )
}

/** The https://dan.partners button, in the site's seal style. The key action on end cards. */
export function UrlButton({ label = 'https://dan.partners', scale = 1, style }: { label?: string; scale?: number; style?: CSSProperties }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: 104 * scale,
        padding: `0 ${space['2xl'] * scale}px`,
        borderRadius: radius.control * scale,
        background: color.vermilion,
        color: color.white,
        fontFamily: font.sans,
        fontWeight: 600,
        fontSize: 44 * scale,
        letterSpacing: '0.01em',
        boxShadow: `0 ${2 * scale}px 0 #ffffff33 inset, 0 ${6 * scale}px ${18 * scale}px -${8 * scale}px #1b191666`,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {label}
    </div>
  )
}

/** A short centred hairline, for separating a primary block from its secondary. */
export function Rule({ width = 72, scale = 1, style }: { width?: number; scale?: number; style?: CSSProperties }) {
  return <div aria-hidden style={{ width: width * scale, height: 2 * scale, background: color.lineStrong, ...style }} />
}

/**
 * The dictionary entry from the dan.partners hero, as a calm secondary:
 * 單 daan¹, then the sense in Chinese, then in English.
 */
export function DictEntry({ scale = 1, style }: { scale?: number; style?: CSSProperties }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: space.xs * scale, color: color.inkSoft, ...style }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: space.sm * scale }}>
        <span lang="zh-Hant" style={{ fontFamily: font.zh, fontWeight: 700, fontSize: 44 * scale, lineHeight: 1, color: color.vermilion }}>
          單
        </span>
        <span lang="yue-Latn" style={{ fontFamily: font.sans, fontWeight: 500, fontSize: 32 * scale, color: color.ink }}>
          daan<sup style={{ fontSize: '0.6em' }}>1</sup>
        </span>
      </div>
      <div lang="zh-Hant" style={{ ...textStyle('body', 'zh', scale), fontSize: 30 * scale, fontWeight: 400 }}>
        名詞 · 訂單；賬單
      </div>
      <div lang="en-GB" style={{ ...textStyle('body', 'en', scale), fontSize: 28 * scale, fontWeight: 400 }}>
        noun · an order slip; the bill
      </div>
    </div>
  )
}
