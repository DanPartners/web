import type { ReactNode } from 'react'
import { Frame, SafeArea, textStyle } from '../parts'
import { enter, progress, useTime } from '../time'
import { color, space } from '../tokens'

export const HOOK_DURATION = 2.6

/** Wrap a word of the hook to colour it vermilion. Use once per card at most. */
export function Accent({ children }: { children: ReactNode }) {
  return <span style={{ color: color.vermilion }}>{children}</span>
}

export type HookTitleProps = {
  /** The problem, in Chinese. Short: one or two lines at display size. */
  zh: ReactNode
  en: ReactNode
  /** Optional small label above, Chinese then English, e.g. a setting. */
  kicker?: { zh: string; en: string }
  guide?: boolean
}

/** The opening card of a reel: the problem, big, Chinese over English. */
export function HookTitle({ zh, en, kicker, guide }: HookTitleProps) {
  const t = useTime()
  return (
    <Frame format="reel" guide={guide}>
      <SafeArea format="reel" style={{ paddingBottom: space['3xl'] }}>
        <div aria-hidden style={{ width: 96, height: 8, borderRadius: 4, background: color.vermilion, transform: `scaleX(${progress(t, 0, 0.5)})` }} />
        {kicker ? (
          <div style={{ marginTop: space.lg, display: 'flex', gap: space.sm, alignItems: 'baseline', color: color.inkSoft, ...enter(t, 0.15, 0.5, 12) }}>
            <span lang="zh-Hant" style={{ ...textStyle('caption', 'zh'), fontSize: 30 }}>
              {kicker.zh}
            </span>
            <span style={{ ...textStyle('caption', 'en'), fontSize: 28 }}>{kicker.en}</span>
          </div>
        ) : null}
        <div lang="zh-Hant" style={{ marginTop: space.xl, ...textStyle('display', 'zh'), maxWidth: 720, ...enter(t, 0.3, 0.7, 32) }}>
          {zh}
        </div>
        <div lang="en-GB" style={{ marginTop: space.lg, ...textStyle('heading', 'en'), fontWeight: 500, color: color.inkSoft, maxWidth: 720, ...enter(t, 0.7, 0.6) }}>
          {en}
        </div>
      </SafeArea>
    </Frame>
  )
}
