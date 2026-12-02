/** A QR code made by `qrSvg` (src/lib/qr.ts) on the server. */
export function DemoQr({ svg, label, className = "size-24" }: { svg: string; label: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`qr block shrink-0 rounded-xl border border-line bg-white p-1 [&_svg]:block [&_svg]:size-full ${className}`}
      // The SVG is made on the server from our own URL, not from user input.
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
