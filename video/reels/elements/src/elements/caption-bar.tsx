import type { CSSProperties, ReactNode } from 'react'
import { DanMark } from '../logo'
import { Frame, textStyle } from '../parts'
import { enter, progress, useTime } from '../time'
import { color, font, radius, safe, space } from '../tokens'

export const CAPTION_DURATION = 3

const S = safe.reel

export type CaptionBarProps = {
  zh: ReactNode
  en: ReactNode
  /** Optional step number, e.g. "01". */
  step?: string
  /** Seconds into the scene when the bar comes in. */
  at?: number
  /** Bottom edge of the bar in px. Defaults to 40 px above the safe box bottom (y 1400). */
  bottom?: number
}

/**
 * A scene caption for reels: a raised card, Chinese on top, English below.
 * Place it inside a 1080x1920 frame over the scene. It always sits inside the
 * safe box (x 180-900), centred on the frame, and clears the caption area.
 */
export function CaptionBar({ zh, en, step, at = 0.2, bottom = S.y1 - 40 }: CaptionBarProps) {
  const t = useTime()
  const style: CSSProperties = {
    position: 'absolute',
    left: S.x0 + space.md,
    width: S.x1 - S.x0 - space.md * 2,
    bottom: 1920 - bottom,
    display: 'flex',
    alignItems: 'center',
    gap: space.lg,
    padding: `${space.lg}px ${space.lg}px`,
    background: color.card,
    border: `2px solid ${color.line}`,
    borderRadius: radius.card,
    boxShadow: '0 24px 48px -28px rgba(27,25,22,.45)',
    ...enter(t, at, 0.5, 20),
  }
  return (
    <div style={style}>
      {step ? (
        <div style={{ flex: 'none', width: 72, height: 72, borderRadius: 20, background: color.vermilionSoft, color: color.vermilion, display: 'grid', placeItems: 'center', fontFamily: font.sans, fontWeight: 600, fontSize: 28, fontVariantNumeric: 'tabular-nums' }}>
          {step}
        </div>
      ) : null}
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: space.xs, textAlign: 'left' }}>
        <div lang="zh-Hant" style={{ ...textStyle('heading', 'zh'), fontSize: 44, textWrap: 'pretty' }}>
          {zh}
        </div>
        <div lang="en-GB" style={{ ...textStyle('body', 'en'), fontSize: 28, color: color.inkSoft, textWrap: 'pretty' }}>
          {en}
        </div>
      </div>
    </div>
  )
}

/** A miniature phone with placeholder rows, standing in for a product scene. */
export function PhoneMock({ t, style }: { t: number; style?: CSSProperties }) {
  const rows = [0, 1, 2, 3]
  return (
    <div style={{ position: 'absolute', width: 460, height: 900, borderRadius: 64, background: color.ink, padding: 14, boxShadow: '0 40px 80px -40px rgba(27,25,22,.55)', ...style }}>
      <div style={{ width: '100%', height: '100%', borderRadius: 52, background: color.card, padding: `${space['2xl']}px ${space.lg}px`, display: 'flex', flexDirection: 'column', gap: space.md }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: space.sm }}>
          <DanMark height={40} />
          <span style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 20, color: color.ink }}>online.dan.partners</span>
        </div>
        {rows.map((i) => {
          const p = progress(t, 0.1 + i * 0.12, 0.4)
          return (
            <div key={i} style={{ height: 120, borderRadius: 20, border: `2px solid ${color.line}`, background: color.paper, padding: space.md, display: 'flex', flexDirection: 'column', gap: 12, opacity: 0.4 + 0.6 * p }}>
              <div style={{ width: '55%', height: 18, borderRadius: 9, background: color.lineStrong }} />
              <div style={{ width: '80%', height: 14, borderRadius: 7, background: color.line }} />
              <div style={{ width: '35%', height: 14, borderRadius: 7, background: color.line }} />
            </div>
          )
        })}
      </div>
    </div>
  )
}

/** Example scene: the caption bar over a miniature product UI. */
export function CaptionBarDemo({ guide }: { guide?: boolean }) {
  const t = useTime()
  return (
    <Frame format="reel" guide={guide}>
      <PhoneMock t={t} style={{ left: (S.x0 + S.x1) / 2 - 230, top: 240 }} />
      <CaptionBar step="01" zh="顧客以手機下單及付款。" en="Customers order and pay on their phones." at={0.6} />
    </Frame>
  )
}
