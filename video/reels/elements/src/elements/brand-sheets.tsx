import type { ReactNode } from 'react'
import { DanLogo, DanMark } from '../logo'
import { Frame, SafeArea, textStyle } from '../parts'
import { color, font, logoSize, radius, space, type, type TypeStep } from '../tokens'

const label = { fontFamily: font.sans, fontSize: 20, fontWeight: 500, color: color.inkSoft, letterSpacing: '0.06em', textTransform: 'uppercase' } as const

function Cell({ title, children, ground = color.card }: { title: string; children: ReactNode; ground?: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: space.sm, width: '100%' }}>
      <div style={{ ...label, textAlign: 'left' }}>{title}</div>
      <div style={{ background: ground, border: `2px solid ${color.line}`, borderRadius: 24, padding: space.xl, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: space.xl }}>{children}</div>
    </div>
  )
}

/** The master logo at its approved sizes, and the rules. */
export function LogoSheet({ guide }: { guide?: boolean }) {
  return (
    <Frame format="portrait" guide={guide}>
      <SafeArea format="portrait" gap={space.xl} justify="flex-start" style={{ paddingTop: space.xl }}>
        <Cell title="Lockup, hero 128 px" ground={color.paper}>
          <DanLogo height={logoSize.hero} />
        </Cell>
        <Cell title="End card 96 · corner 56 · site header 34">
          <DanLogo height={logoSize.endCard} />
          <DanLogo height={logoSize.corner} />
          <DanLogo height={logoSize.header} />
        </Cell>
        <Cell title="Mark 128 · 56 · 34" ground={color.paper}>
          <DanMark height={128} />
          <DanMark height={56} />
          <DanMark height={34} />
        </Cell>
        <div style={{ ...textStyle('body', 'en'), fontSize: 26, color: color.inkSoft, textAlign: 'left', width: '100%' }}>
          Master files only, scaled proportionally. Never redraw, recolour, retype, restyle, stretch or re-space. Leave clear space around it.
        </div>
      </SafeArea>
    </Frame>
  )
}

/** Colours, fonts and the type scale. */
export function TokensSheet({ guide }: { guide?: boolean }) {
  const swatches: [string, string][] = [
    ['paper', color.paper],
    ['ink', color.ink],
    ['vermilion', color.vermilion],
    ['card', color.card],
    ['ink soft', color.inkSoft],
    ['vermilion soft', '#f0dcd5'],
  ]
  const steps = Object.keys(type) as TypeStep[]
  return (
    <Frame format="portrait" guide={guide}>
      <SafeArea format="portrait" gap={space.xl} justify="flex-start" style={{ paddingTop: space.xl, alignItems: 'stretch', textAlign: 'left' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: space.md }}>
          {swatches.map(([n, c]) => (
            <div key={n} style={{ display: 'flex', flexDirection: 'column', gap: space.xs }}>
              <div style={{ height: 112, borderRadius: radius.control, background: c, border: `2px solid ${color.line}` }} />
              <div style={{ fontFamily: font.sans, fontSize: 22, fontWeight: 600 }}>{n}</div>
              <div style={{ fontFamily: font.sans, fontSize: 20, color: color.inkSoft }}>{c === '#f0dcd5' ? '#b83a2e at 8%' : c}</div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: space.sm }}>
          <div style={label}>Type</div>
          {steps.map((s) => (
            <div key={s} style={{ display: 'flex', alignItems: 'baseline', gap: space.md, whiteSpace: 'nowrap', overflow: 'hidden' }}>
              <span style={{ ...label, width: 150, flex: 'none' }}>
                {s} {type[s].size}
              </span>
              <span lang="zh-Hant" style={{ ...textStyle(s, 'zh'), textWrap: 'nowrap' }}>訂單</span>
              <span style={{ ...textStyle(s, 'en'), textWrap: 'nowrap' }}>Orders</span>
            </div>
          ))}
        </div>
        <div style={{ ...textStyle('body', 'en'), fontSize: 24, color: color.inkSoft }}>
          DM Sans for English, Noto Sans TC for Chinese. Bodoni Moda only in the word Dan, through the master logo. Spacing steps 8, 16, 24, 32, 48, 64, 96, 128.
        </div>
      </SafeArea>
    </Frame>
  )
}
