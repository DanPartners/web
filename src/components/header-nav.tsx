"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { L } from "@/components/l";
import { headsFor, mouse, whenAtRest } from "@/lib/hover";

export type HeaderEntry = {
  key: string;
  href: string;
  en: string;
  zh: string;
  current?: boolean;
  /** What opens under it. Without one it is a link and no more. */
  panel?: ReactNode;
};

/** How long a panel stays after the mouse has left it, or while the mouse is on its way to it. */
const GRACE = 300;

/**
 * The header's links on a computer. Two of them have a panel: it opens when the
 * mouse comes to rest on them, stays while the mouse heads for it, and grows
 * from the word it belongs to. Beside the word is a button for the keyboard and
 * for a finger, which do not hover. The word itself is always a plain link.
 */
export function HeaderNav({ entries, deeper = false }: { entries: readonly HeaderEntry[]; deeper?: boolean }) {
  const [open, setOpen] = useState<string>();
  // A panel is drawn the first time somebody comes near, so its pictures cost nothing before.
  const [near, setNear] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const id = useId();
  const now = useRef<string | undefined>(undefined);
  const show = (key: string | undefined) => {
    now.current = key;
    setOpen(key);
  };

  useEffect(() => {
    const host = nav.current;
    if (!host) return;
    let over: string | undefined;
    let apex = { x: 0, y: 0 };
    let hold = 0;
    let quiet: string | undefined;
    let stop: (() => void) | undefined;
    let grace: number | undefined;
    let again: number | undefined;

    const settle = () => {
      const panel = now.current && host.querySelector(`[data-panel="${now.current}"]`)?.getBoundingClientRect();
      if (panel && over !== now.current && headsFor(panel, apex)) hold = performance.now() + GRACE;
      window.clearTimeout(again);
      if (performance.now() < hold) {
        again = window.setTimeout(settle, 40);
        return;
      }
      stop?.();
      if (over === now.current) return;
      stop = whenAtRest(() => {
        if (over !== quiet) show(over && host.querySelector(`[data-panel="${over}"]`) ? over : undefined);
      });
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch" || !(event.target instanceof Element)) return;
      window.clearTimeout(grace);
      if (event.target.closest("[data-panel]")) {
        stop?.();
        window.clearTimeout(again);
        return;
      }
      const item = event.target.closest<HTMLElement>("[data-nav]")?.dataset.nav;
      if (item === now.current) apex = mouse() ?? apex;
      if (item !== quiet) quiet = undefined;
      if (item === over && item !== now.current && performance.now() >= hold && stop) return;
      over = item;
      settle();
    };
    const onLeave = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      stop?.();
      window.clearTimeout(again);
      window.clearTimeout(grace);
      over = quiet = undefined;
      grace = window.setTimeout(() => show(undefined), GRACE);
    };
    // The link was taken: the panel does not come back under a mouse that rests there.
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element) || !event.target.closest("a")) return;
      quiet = event.target.closest<HTMLElement>("[data-nav]")?.dataset.nav;
      stop?.();
      show(undefined);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !now.current) return;
      const inside = host.contains(document.activeElement);
      const button = host.querySelector<HTMLElement>(`[data-nav="${now.current}"] button`);
      show(undefined);
      if (inside) button?.focus();
    };
    const onBlur = (event: FocusEvent) => {
      if (event.relatedTarget instanceof Node && !host.contains(event.relatedTarget)) show(undefined);
    };
    const onDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !host.contains(event.target)) show(undefined);
    };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("click", onClick);
    host.addEventListener("focusout", onBlur);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      stop?.();
      window.clearTimeout(grace);
      window.clearTimeout(again);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("click", onClick);
      host.removeEventListener("focusout", onBlur);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <nav ref={nav} aria-label="Main" className="hidden items-center gap-0.5 lg:flex" data-testid="header-nav" onPointerEnter={() => setNear(true)} onFocus={() => setNear(true)}>
      {entries.map((item) => (
        <div key={item.key} className="nav-item" data-nav={item.key} data-open={open === item.key || undefined}>
          <Link className="nav-link" href={item.href} aria-current={item.current ? "page" : undefined} transitionTypes={deeper ? ["deeper"] : undefined}>
            <L en={item.en} zh={item.zh} />
          </Link>
          {item.panel ? (
            <>
              <button
                type="button"
                className="nav-more"
                aria-expanded={open === item.key}
                aria-controls={`${id}-${item.key}`}
                onClick={(event) => {
                  // A mouse has opened it by resting here: its click does not close it again.
                  const byMouse = (event.nativeEvent as PointerEvent).pointerType === "mouse";
                  show(open === item.key && !byMouse ? undefined : item.key);
                }}
              >
                <span className="sr-only">
                  <L en={`Show ${item.en}`} zh={`顯示${item.zh}`} />
                </span>
                <ChevronDown aria-hidden strokeWidth={2} />
              </button>
              <div id={`${id}-${item.key}`} className="nav-panel" data-panel={item.key} inert={open !== item.key}>
                {near ? item.panel : null}
              </div>
            </>
          ) : null}
        </div>
      ))}
    </nav>
  );
}
