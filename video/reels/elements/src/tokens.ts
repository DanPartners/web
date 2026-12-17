// Dan brand tokens for marketing. Values match dan.partners (src/app/globals.css
// in DanPartners/web) except paper, which marketing pins to #f4efe4.

export const color = {
  paper: '#f4efe4',
  paperDeep: '#ede7da',
  card: '#fffdf8',
  ink: '#1b1916',
  inkSoft: '#5f5a50',
  inkFaint: '#8a8478',
  line: '#1b19161f',
  lineStrong: '#1b191638',
  vermilion: '#b83a2e',
  vermilionDeep: '#972e24',
  vermilionSoft: '#b83a2e14',
  white: '#ffffff',
} as const

export const font = {
  /** All English text. */
  sans: '"DM Sans", "Helvetica Neue", Arial, sans-serif',
  /** All Chinese text (Traditional characters). */
  zh: '"Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif',
  /**
   * Bodoni Moda is used only for the word "Dan", and only through the master
   * logo files, which carry it as outlines. Never set text in it.
   */
  wordmark: 'Bodoni Moda (master logo outlines only)',
} as const

/** Spacing scale in px at 1080 wide. Use these steps, nothing in between. */
export const space = {
  xs: 8,
  sm: 16,
  md: 24,
  lg: 32,
  xl: 48,
  '2xl': 64,
  '3xl': 96,
  '4xl': 128,
} as const

/** Type scale in px at 1080 wide: size, line height, weight. */
export const type = {
  display: { size: 96, line: 1.12, weight: 700 },
  title: { size: 76, line: 1.18, weight: 600 },
  heading: { size: 56, line: 1.25, weight: 600 },
  lead: { size: 40, line: 1.3, weight: 500 },
  body: { size: 32, line: 1.4, weight: 400 },
  caption: { size: 26, line: 1.4, weight: 500 },
  small: { size: 22, line: 1.4, weight: 500 },
} as const

export type TypeStep = keyof typeof type

/** Chinese sits one step lighter in tracking and slightly looser leading. */
export const zhTracking = '0.04em'
export const enTracking = '0.005em'

export const radius = {
  control: 20,
  card: 32,
  pill: 9999,
} as const

/** Logo heights in px. Logos only ever scale proportionally from the master. */
export const logoSize = {
  /** Exactly the dan.partners site header lockup (mark 34, gap 10, word 26). */
  header: 34,
  corner: 56,
  endCard: 96,
  hero: 128,
} as const

export const frame = {
  reel: { width: 1080, height: 1920, fps: 30 },
  portrait: { width: 1080, height: 1350 },
  square: { width: 1080, height: 1080 },
  cover: { width: 1640, height: 624 },
} as const

export type Box = { x0: number; y0: number; x1: number; y1: number }

/**
 * Where text, logos, UI and the key action may sit, per format. Only
 * background may extend outside.
 *
 * reel: Instagram reel and story UI. Avoid the top bar (y 0-160), the right
 * button column (x 900-1080 from y 900 down) and the caption area
 * (y 1440-1920). Content is centred on the frame (x 540) with symmetric
 * 180 px side padding, so the safe box is x 180-900, y 160-1440.
 *
 * portrait / square: a 60 px margin, plus the profile grid's 3:4 crop, which
 * trims 34 px from each side of a 4:5 post and 135 px from each side of a
 * square one.
 *
 * cover: a 1640x624 page cover. Phones show only the centre (about 1110 px
 * wide), desktop overlays the profile picture bottom left. Keep content in the
 * centre 1080x480.
 */
export const safe: Record<keyof typeof frame, Box> = {
  reel: { x0: 180, y0: 160, x1: 900, y1: 1440 },
  portrait: { x0: 94, y0: 60, x1: 986, y1: 1290 },
  square: { x0: 135, y0: 60, x1: 945, y1: 1020 },
  cover: { x0: 280, y0: 72, x1: 1360, y1: 552 },
}

export type Format = keyof typeof frame
