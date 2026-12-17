import type { ReactElement } from 'react'
import { CaptionBarDemo, CAPTION_DURATION } from './elements/caption-bar'
import { Cover } from './elements/cover'
import { EndCard, END_CARD_DURATION } from './elements/end-card'
import { Accent, HookTitle, HOOK_DURATION } from './elements/hook-title'
import { LogoSheet, TokensSheet } from './elements/brand-sheets'
import { SolutionReveal, SOLUTION_DURATION } from './elements/solution-reveal'
import { Phrase } from './parts'
import type { Format } from './tokens'

export type Entry = {
  id: string
  title: string
  format: Format
  /** Seconds. Animated entries also render an MP4. */
  duration?: number
  render: (guide: boolean) => ReactElement
}

// Every renderable screen. render.mjs renders each one to renders/<id>.png
// (plus .mp4 when animated and .guide.png with the safe-zone overlay) and
// fails if any of them breaks its format's safe zone.
export const registry: Entry[] = [
  { id: 'logo-sheet', title: 'Logo: master lockup and mark sizes', format: 'portrait', render: (g) => <LogoSheet guide={g} /> },
  { id: 'tokens-sheet', title: 'Brand tokens', format: 'portrait', render: (g) => <TokensSheet guide={g} /> },
  {
    id: 'hook-title-reel',
    title: 'Hook title card',
    format: 'reel',
    duration: HOOK_DURATION,
    render: (g) => (
      <HookTitle
        guide={g}
        kicker={{ zh: '午市繁忙時段', en: 'Lunch rush' }}
        zh={
          <>
            <Phrase>店舖門外</Phrase>
            <Phrase>
              <Accent>大排長龍</Accent>？
            </Phrase>
          </>
        }
        en="Queue out the door?"
      />
    ),
  },
  { id: 'caption-bar-reel', title: 'Scene caption bar over a product scene', format: 'reel', duration: CAPTION_DURATION, render: (g) => <CaptionBarDemo guide={g} /> },
  { id: 'solution-reveal-reel', title: 'Solution reveal, reel', format: 'reel', duration: SOLUTION_DURATION, render: (g) => <SolutionReveal guide={g} /> },
  { id: 'solution-reveal-reel-plain', title: 'Solution reveal, reel, no dictionary line', format: 'reel', duration: SOLUTION_DURATION, render: (g) => <SolutionReveal guide={g} dictionary={false} /> },
  { id: 'solution-reveal-portrait', title: 'Solution reveal, post 4:5', format: 'portrait', render: (g) => <SolutionReveal format="portrait" guide={g} /> },
  { id: 'solution-reveal-square', title: 'Solution reveal, post 1:1', format: 'square', render: (g) => <SolutionReveal format="square" guide={g} /> },
  { id: 'end-card-reel', title: 'End card (CTA), reel', format: 'reel', duration: END_CARD_DURATION, render: (g) => <EndCard guide={g} /> },
  { id: 'end-card-portrait', title: 'End card, post 4:5', format: 'portrait', render: (g) => <EndCard format="portrait" guide={g} /> },
  { id: 'end-card-square', title: 'End card, post 1:1', format: 'square', render: (g) => <EndCard format="square" guide={g} /> },
  { id: 'cover', title: 'Cover 1640x624 with safe crop', format: 'cover', render: (g) => <Cover guide={g} /> },
]
