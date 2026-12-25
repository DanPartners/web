"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** A row that is swiped along on a phone. While there is more of it than fits, the keyboard can stop on it and scroll it too. */
export function Swipe({ className, children }: { className: string; children: ReactNode }) {
  const row = useRef<HTMLUListElement>(null);
  const [swipes, setSwipes] = useState(false);
  useEffect(() => {
    const list = row.current;
    if (!list) return;
    const watch = new ResizeObserver(() => setSwipes(getComputedStyle(list).overflowX !== "visible" && list.scrollWidth > list.clientWidth));
    watch.observe(list);
    return () => watch.disconnect();
  }, []);
  return (
    <ul ref={row} className={className} tabIndex={swipes ? 0 : undefined}>
      {children}
    </ul>
  );
}
