"use client";

import { useEffect, useRef } from "react";
import { L } from "@/components/l";

/**
 * The header's menu on a phone or a tablet (DAN-222). It is the browser's own
 * <details>, so it opens before the page's code has arrived. The code adds the
 * ways out: Escape, which gives the focus back to the button, a link, a tap
 * anywhere else, and leaving it with the keyboard. The panel grows from the
 * button and goes back into it (globals.css).
 */
export function SiteMenu({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const menu = ref.current;
    if (!menu) return;
    const outside = (target: EventTarget | null) => target instanceof Node && !menu.contains(target);

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !menu.open) return;
      menu.open = false;
      menu.querySelector("summary")?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (outside(event.target)) menu.open = false;
    };
    const onLeave = (event: FocusEvent) => {
      if (outside(event.relatedTarget)) menu.open = false;
    };
    const onClick = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest("a")) menu.open = false;
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    menu.addEventListener("focusout", onLeave);
    menu.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      menu.removeEventListener("focusout", onLeave);
      menu.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <details ref={ref} className="site-menu lg:hidden" data-testid="site-menu">
      <summary className="site-menu__button">
        <span className="sr-only">
          <L en="Menu" zh="選單" />
        </span>
        {/* Three lines that turn into a cross, and back. */}
        <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
          <path d="M4 6h16" />
          <path d="M4 12h16" />
          <path d="M4 18h16" />
        </svg>
      </summary>
      <nav aria-label="Main" className="site-menu__panel">
        {children}
      </nav>
    </details>
  );
}
