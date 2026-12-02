"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Fades sections in as they scroll into view. It only hides things once it is
 * running (the js-motion class), and the CSS only hides them when the visitor
 * has not asked for reduced motion. It runs again after a client navigation,
 * because a new page brings new sections.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    let observer: IntersectionObserver | undefined;
    const frame = requestAnimationFrame(() => {
      const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal:not(.in)"));
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce || !("IntersectionObserver" in window)) {
        els.forEach((el) => el.classList.add("in"));
        return;
      }
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              observer?.unobserve(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
      );
      els.forEach((el) => observer?.observe(el));
      root.classList.add("js-motion");
    });
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
