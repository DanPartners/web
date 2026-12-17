import { DanLogo } from '../logo'
import { Bilingual, Chip, Frame, phrases, SafeArea } from '../parts'
import { color, font, space } from '../tokens'

/**
 * Page cover, 1640x624. Everything sits in the centre 1080x480, which survives
 * the phone crop and clears the profile picture on desktop. The ground runs
 * full bleed.
 */
export function Cover({ guide }: { guide?: boolean }) {
  return (
    <Frame format="cover" guide={guide}>
      <div data-bg aria-hidden style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 10, background: color.vermilion }} />
      <SafeArea format="cover" gap={space.xl}>
        <div style={{ display: 'flex', alignItems: 'center', gap: space['2xl'] }}>
          <DanLogo height={112} />
          <div aria-hidden style={{ width: 2, height: 128, background: color.lineStrong }} />
          <Bilingual
            align="left"
            zh={phrases(['為英國小型企業', '處理網上訂單及付款。'])}
            en="Online orders and payments for small UK businesses."
            step="heading"
            enStep="body"
            gap={space.xs}
            style={{ maxWidth: 560 }}
            zhStyle={{ fontSize: 40, textWrap: 'balance' }}
            enStyle={{ fontSize: 26 }}
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: space.lg }}>
          <Chip zh="沒有月費" en="No monthly fee" scale={0.86} />
          <span style={{ fontFamily: font.sans, fontWeight: 600, fontSize: 30, color: color.ink, letterSpacing: '0.01em' }}>dan.partners</span>
        </div>
      </SafeArea>
    </Frame>
  )
}
