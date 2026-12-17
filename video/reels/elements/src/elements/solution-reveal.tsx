import { DanLogo } from '../logo'
import { Bilingual, DictEntry, Frame, Rule, SafeArea } from '../parts'
import { enter, grow, progress, useTime } from '../time'
import { logoSize, space, type Format } from '../tokens'

export const SOLUTION_DURATION = 3.6

export type SolutionRevealProps = {
  format?: Extract<Format, 'reel' | 'portrait' | 'square'>
  /** Chinese headline, formal written Chinese. */
  zh?: string
  en?: string
  /** The dictionary entry under the lockup. On by default. */
  dictionary?: boolean
  guide?: boolean
}

const layout = {
  reel: { scale: 1, logo: logoSize.hero, gapTop: space['3xl'], gapBottom: space['2xl'] },
  portrait: { scale: 0.9, logo: 116, gapTop: space['2xl'] + space.sm, gapBottom: space.xl + space.sm },
  square: { scale: 0.78, logo: 100, gapTop: space['2xl'], gapBottom: space.xl },
} as const

/**
 * "Here's your solution." The turn in a reel from the problem to Dan: the
 * headline, then the master lockup centred under it, then the dictionary entry
 * as a quiet secondary. One centred column, even spacing, nothing floating.
 */
export function SolutionReveal({ format = 'reel', zh = '解決方案在此。', en = 'Here’s your solution.', dictionary = true, guide }: SolutionRevealProps) {
  const t = useTime()
  const l = layout[format]
  return (
    <Frame format={format} guide={guide}>
      <SafeArea format={format}>
        <div style={enter(t, 0.1)}>
          <Bilingual zh={zh} en={en} step="title" enStep="lead" scale={l.scale} />
        </div>
        <div style={{ marginTop: l.gapTop, ...grow(t, 0.7, 0.8) }}>
          <DanLogo height={l.logo} />
        </div>
        {dictionary ? (
          <>
            <Rule
              scale={l.scale}
              style={{ marginTop: l.gapBottom, transform: `scaleX(${progress(t, 1.4, 0.5)})` }}
            />
            <div style={{ marginTop: l.gapBottom, ...enter(t, 1.7, 0.6, 16) }}>
              <DictEntry scale={l.scale} />
            </div>
          </>
        ) : null}
      </SafeArea>
    </Frame>
  )
}
