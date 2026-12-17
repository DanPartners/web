import { useMemo } from 'react'
import QRCode from 'qrcode'

/** A real, scannable QR code drawn as one SVG path. */
export function QR({ text, size, color = '#1b1916', className }: { text: string; size: number; color?: string; className?: string }) {
  const { d, n } = useMemo(() => {
    const code = QRCode.create(text, { errorCorrectionLevel: 'M' })
    const count = code.modules.size
    let path = ''
    for (let y = 0; y < count; y++)
      for (let x = 0; x < count; x++) if (code.modules.get(y, x)) path += `M${x} ${y}h1v1h-1z`
    return { d: path, n: count }
  }, [text])
  return (
    <svg className={className} width={size} height={size} viewBox={`-1 -1 ${n + 2} ${n + 2}`} shapeRendering="crispEdges" aria-hidden>
      <path d={d} fill={color} />
    </svg>
  )
}
