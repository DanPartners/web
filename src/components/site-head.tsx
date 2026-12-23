"use client";

import { useEffect, useRef } from "react";

/**
 * Sticky site header. On a phone it hides while the visitor reads down the
 * page and returns as soon as they scroll up, so the screen stays with the
 * copy and the nav is one gesture away. Desktop stays pinned. Reduced motion
 * keeps the bar in place. Focus inside the header, or its menu open, also
 * keeps it visible.
 */
export function SiteHead({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = ref.current;
    if (!header) return;

    const mobile = window.matchMedia("(max-width: 63.99rem)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lastY = window.scrollY;
    const threshold = 8;
    const top = 24;

    const show = () => header.classList.remove("site-head--hidden");

    const onScroll = () => {
      if (!mobile.matches || reduce.matches) {
        show();
        lastY = window.scrollY;
        return;
      }
      if (header.contains(document.activeElement) || header.querySelector("details[open]")) {
        show();
        lastY = window.scrollY;
        return;
      }
      const y = window.scrollY;
      const delta = y - lastY;
      if (y <= top) show();
      else if (delta > threshold) header.classList.add("site-head--hidden");
      else if (delta < -threshold) show();
      lastY = y;
    };

    const onFocus = () => {
      if (header.contains(document.activeElement)) show();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    header.addEventListener("focusin", onFocus);
    mobile.addEventListener("change", onScroll);
    reduce.addEventListener("change", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      header.removeEventListener("focusin", onFocus);
      mobile.removeEventListener("change", onScroll);
      reduce.removeEventListener("change", onScroll);
    };
  }, []);

  return (
    <header ref={ref} className="site-head">
      {children}
    </header>
  );
}
