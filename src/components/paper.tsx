import type { CSSProperties, ReactNode } from "react";

/**
 * A slip of paper on the page (DAN-287): the torn edge of the product's tickets
 * and bills, a small lean, and a shadow that falls down and to the left, as in
 * Dan's pictures of paper in low sun. Its styles are in globals.css, `.paper`.
 */
export function Paper({
  teeth = "bottom",
  lean = 0,
  className = "",
  sheet = "",
  children,
}: {
  teeth?: "bottom" | "both" | "none";
  /** Degrees. Never more than two: it is lying there, not falling over. */
  lean?: number;
  className?: string;
  /** For the sheet itself: its padding. */
  sheet?: string;
  children: ReactNode;
}) {
  return (
    <div className={`paper ${className}`} data-teeth={teeth} style={{ ["--lean" as string]: `${lean}deg` } as CSSProperties}>
      <div className={`paper__sheet ${sheet}`}>{children}</div>
    </div>
  );
}
