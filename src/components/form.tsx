"use client";

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { L } from "@/components/l";
import { site } from "@/site";
import "./form.css";

/**
 * What the site's forms share (DAN-287; the timings are those of
 * batuhankarasakal/Skills, interaction-states): a button that answers for every
 * moment, a field with its problem right under it, and one shake for a "no".
 */

const wait = (ms: number) => new Promise<void>((done) => window.setTimeout(done, ms));

/** A spinner has to earn its place: not before 100ms, and then for half a second at least. */
const BEFORE_SPINNER = 100;
const SPINNER = 500;

export type ActionState = "idle" | "busy" | "spinning" | "done";

/** The state of one button, and a way to run something behind it. The button takes no second press meanwhile. */
export function useAction() {
  const [state, setState] = useState<ActionState>("idle");
  const live = useRef(true);
  useEffect(() => {
    live.current = true;
    return () => {
      live.current = false;
    };
  }, []);

  /** Does the work. `went` says whether its answer is a yes, which the button shows with a check. */
  async function run<T>(work: () => Promise<T>, went: (answer: T) => boolean): Promise<T> {
    setState("busy");
    let since = 0;
    const timer = window.setTimeout(() => {
      since = performance.now();
      setState("spinning");
    }, BEFORE_SPINNER);
    const answer = await work();
    window.clearTimeout(timer);
    if (since) await wait(Math.max(0, SPINNER - (performance.now() - since)));
    if (!live.current) return answer;
    if (went(answer)) {
      setState("done");
      await wait(700);
    }
    if (live.current) setState("idle");
    return answer;
  }

  return { state, run };
}

/** The label never leaves its place, so the button keeps its width and its name. The mark lies over it. */
export function ActionButton({ state, disabled, className = "", buttonRef, children }: { state: ActionState; disabled?: boolean; className?: string; buttonRef?: RefObject<HTMLButtonElement | null>; children: ReactNode }) {
  const working = state !== "idle";
  return (
    <button ref={buttonRef} className={`btn btn-seal action ${className}`} type="submit" disabled={disabled} data-state={state} aria-disabled={working || undefined} aria-busy={state === "busy" || state === "spinning" || undefined}>
      <span className="action__label">{children}</span>
      <svg aria-hidden className="action__mark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" pathLength={100} />
        <path d="m5 12.5 4.6 4.6L19 7.6" pathLength={100} />
      </svg>
      <span className="sr-only" role="status">
        {state === "spinning" ? <L en="Sending" zh="正在傳送" /> : null}
      </span>
    </button>
  );
}

/** One shake, three swings that die away. Not for a visitor who asked for less motion. */
export function shake(element: Element | null | undefined) {
  if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const swings = [0, -5, 4.2, -3, 2, -1, 0.4, 0];
  element.animate(
    swings.map((x) => ({ transform: `translateX(${x}px)` })),
    { duration: 480, easing: "ease-out" },
  );
}

/** What went wrong and how to put it right, under the thing it is about. */
export function Problem({ id, mail = true, children }: { id?: string; mail?: boolean; children: ReactNode }) {
  return (
    <p id={id} role="alert" className="problem" data-testid="form-problem">
      {children}
      {mail ? <Email /> : null}
    </p>
  );
}

/** Always another way to reach Dan. */
export function Email() {
  return (
    <>
      <a className="link" href={`mailto:${site.contactEmail}`}>
        {site.contactEmail}
      </a>
      <L en="." zh="。" />
    </>
  );
}
