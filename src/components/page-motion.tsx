"use client";

import { addTransitionType, startTransition, useEffect, useLayoutEffect, useState, ViewTransition, type ReactNode } from "react";

/** The browser's own list of the pages behind and ahead. Not every browser has it. */
type Entry = { index: number; key: string };
type Pages = EventTarget & { currentEntry?: Entry | null };
type PageChange = Event & { navigationType?: string | null; from?: Entry };
type PageStart = PageChange & { canIntercept: boolean; hashChange: boolean; destination: { key: string }; intercept: (how: { scroll: "manual"; focusReset: "manual" }) => void };
const pages = () => (window as unknown as { navigation?: Pages }).navigation;

/** How far down each page was, by its place in that list. */
const places = new Map<string, number>();
/** Where the page that is on its way back has to stand. */
let returnTo: number | undefined;

const way = { deeper: "page-deeper", up: "page-up", default: "page" };

/**
 * The part of a page that moves when the page changes: everything under the
 * header (page-motion.css). Links say which way they go, with Next's own
 * `transitionTypes`: "deeper" to a page under this one, "up" to the one above.
 * Without a word, one page fades into the next.
 */
export function PageStage({ children }: { children: ReactNode }) {
  // Back shows a page where it was left, from its first frame.
  useLayoutEffect(() => {
    if (returnTo !== undefined) window.scrollTo({ top: returnTo, behavior: "instant" });
    returnTo = undefined;
  }, []);

  return (
    <ViewTransition enter={way} exit={way} default="none">
      {children}
    </ViewTransition>
  );
}

/**
 * The browser's Back and Forward buttons. They carry no word for the way they
 * go, so it is given here, in the same transition in which Next.js then changes
 * the page. And the browser would scroll the page that is leaving, softly, to
 * where the other one was: it is asked not to, and PageStage does it.
 */
export function PageMotion() {
  const [, setCount] = useState(0);

  useEffect(() => {
    const navigation = pages();
    if (!navigation?.currentEntry) return;
    let next: "deeper" | "up" = "up";
    let here = navigation.currentEntry.key;
    let top = window.scrollY;

    const onStart = (event: Event) => {
      const start = event as PageStart;
      if (start.navigationType === "traverse" && start.canIntercept && !start.hashChange && places.has(start.destination.key)) {
        start.intercept({ scroll: "manual", focusReset: "manual" });
      }
    };
    const onScroll = () => {
      top = window.scrollY;
    };
    const onChange = (event: PageChange) => {
      places.set(here, top);
      const now = navigation.currentEntry;
      here = now?.key ?? "";
      if (event.navigationType !== "traverse") return;
      next = (now?.index ?? 0) > (event.from?.index ?? 0) ? "deeper" : "up";
    };
    const onPop = () => {
      returnTo = places.get(here);
      startTransition(() => {
        addTransitionType(next);
        setCount((count) => count + 1);
      });
    };
    navigation.addEventListener("navigate", onStart);
    navigation.addEventListener("currententrychange", onChange);
    window.addEventListener("popstate", onPop, true);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      navigation.removeEventListener("navigate", onStart);
      navigation.removeEventListener("currententrychange", onChange);
      window.removeEventListener("popstate", onPop, true);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
