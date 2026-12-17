import logoSvg from '../brand/logo/dan-logo.svg'
import markSvg from '../brand/logo/dan-mark.svg'
import type { CSSProperties } from 'react'

// The master files, inlined as they are. Size is the only thing these take:
// no colour, font or shape props, and the SVG markup is never edited.

const LOGO_RATIO = 94.024 / 34
const MARK_RATIO = 1

type SizeProps = { height: number; width?: never } | { width: number; height?: never }

function sizeOf(p: SizeProps, ratio: number) {
  return p.height !== undefined
    ? { width: p.height * ratio, height: p.height }
    : { width: p.width!, height: p.width! / ratio }
}

function Master({ svg, size, label, style }: { svg: string; size: { width: number; height: number }; label: string; style?: Pick<CSSProperties, 'opacity' | 'transform'> }) {
  return (
    <span
      className="dan-logo"
      role="img"
      aria-label={label}
      style={{ display: 'inline-block', flex: 'none', lineHeight: 0, ...size, ...style }}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}

/** The lockup: mark plus "Dan". Pass a height (or width); the other follows. At height 34 it is the dan.partners header logo. */
export function DanLogo(props: SizeProps & { style?: Pick<CSSProperties, 'opacity' | 'transform'> }) {
  return <Master svg={logoSvg} size={sizeOf(props, LOGO_RATIO)} label="Dan" style={props.style} />
}

/** The seal on its own: vermilion rounded square with the white 單. */
export function DanMark(props: SizeProps & { style?: Pick<CSSProperties, 'opacity' | 'transform'> }) {
  return <Master svg={markSvg} size={sizeOf(props, MARK_RATIO)} label="Dan" style={props.style} />
}
