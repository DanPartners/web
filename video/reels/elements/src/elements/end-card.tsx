import { DanLogo } from '../logo'
import { Bilingual, Chip, Frame, phrases, Rule, SafeArea, UrlButton } from '../parts'
import { enter, grow, press, useTime } from '../time'
import { logoSize, space, type Format } from '../tokens'

export const END_CARD_DURATION = 4.5

// Copy from dan.partners only. Do not add claims here.
const COPY = {
  lineZh: ['為英國小型企業', '處理網上訂單及付款。'],
  lineEn: 'Online orders and payments for small UK businesses.',
  chipZh: '沒有月費',
  chipEn: 'No monthly fee',
  menuZh: ['請把餐牌交給我們。', '其餘由我們完成。'],
  menuEn: "Send us your menu. We'll do the rest.",
}

const layout = {
  reel: { scale: 1, logo: logoSize.endCard, gap: space['2xl'], width: 720, menuWidth: 640 },
  portrait: { scale: 0.86, logo: 84, gap: space.xl, width: 820, menuWidth: 820 },
  square: { scale: 0.7, logo: 72, gap: space.lg + space.xs, width: 790, menuWidth: 790 },
} as const

/**
 * The closing card (CTA): lockup, what Dan is, the no-monthly-fee chip, the
 * menu offer and the https://dan.partners button, which gets a tap near the end.
 */
export function EndCard({ format = 'reel', guide }: { format?: Extract<Format, 'reel' | 'portrait' | 'square'>; guide?: boolean }) {
  const t = useTime()
  const l = layout[format]
  const s = l.scale
  return (
    <Frame format={format} guide={guide}>
      <SafeArea format={format} gap={l.gap}>
        <div style={grow(t, 0, 0.7)}>
          <DanLogo height={l.logo} />
        </div>
        <div style={{ maxWidth: l.width, ...enter(t, 0.35) }}>
          <Bilingual zh={phrases(COPY.lineZh)} en={COPY.lineEn} step="heading" enStep="body" scale={s} zhStyle={{ fontSize: 60 * s }} />
        </div>
        <div style={grow(t, 0.9, 0.5, 0.9)}>
          <Chip zh={COPY.chipZh} en={COPY.chipEn} scale={s} />
        </div>
        <Rule scale={s} style={enter(t, 1.2, 0.5, 0)} />
        <div style={{ maxWidth: l.menuWidth, ...enter(t, 1.35) }}>
          <Bilingual zh={phrases(COPY.menuZh)} en={COPY.menuEn} step="lead" enStep="body" scale={s} />
        </div>
        <div style={enter(t, 1.9)}>
          <div style={press(t, 3.1)}>
            <UrlButton scale={s} />
          </div>
        </div>
      </SafeArea>
    </Frame>
  )
}
