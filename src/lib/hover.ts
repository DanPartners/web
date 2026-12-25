/**
 * Hover answers what the visitor means, not where the mouse happens to be
 * (DAN-287; the rules are those of batuhankarasakal/Skills, hover-intent). A
 * mouse on its way somewhere else opens nothing. One that comes to rest does.
 */

type At = { x: number; y: number; t: number };

/** Slower than this, in pixels a millisecond, is at rest. */
const REST = 0.1;
/** Where the mouse was during the last quarter of a second. */
const trail: At[] = [];
let watching = false;

function watch() {
  if (watching) return;
  watching = true;
  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType === "touch") return;
      trail.push({ x: event.clientX, y: event.clientY, t: performance.now() });
      while (trail.length > 1 && trail[0].t < performance.now() - 250) trail.shift();
    },
    { passive: true },
  );
}

const last = (): At | undefined => trail.at(-1);

/** Where the mouse was `ms` ago: it stays at its last place while it does not move. */
function before(ms: number): At | undefined {
  const then = performance.now() - ms;
  return trail.findLast((at) => at.t <= then) ?? trail[0];
}

function atRest(): boolean {
  const from = before(100);
  const to = last();
  return !from || !to || Math.hypot(to.x - from.x, to.y - from.y) / 100 < REST;
}

/** Is `p` inside the triangle from `a` to the two ends of the panel's top edge? */
export function inTriangle(p: { x: number; y: number }, a: { x: number; y: number }, b: { x: number; y: number }, c: { x: number; y: number }): boolean {
  const side = (u: typeof p, v: typeof p) => (v.x - u.x) * (p.y - u.y) - (v.y - u.y) * (p.x - u.x);
  const [one, two, three] = [side(a, b), side(b, c), side(c, a)];
  return !((one < 0 || two < 0 || three < 0) && (one > 0 || two > 0 || three > 0));
}

/** Is the mouse on its way from `apex`, on the open button, down to the panel under it? */
export function headsFor(panel: DOMRect, apex: { x: number; y: number }): boolean {
  const now = last();
  const from = before(40);
  if (!now || !from || now.y - from.y < 0.5) return false;
  return inTriangle(now, apex, { x: panel.left - 8, y: panel.top }, { x: panel.right + 8, y: panel.top });
}

/** Calls `then` as soon as the mouse is at rest. The answer stops waiting. */
export function whenAtRest(then: () => void): () => void {
  watch();
  const started = performance.now();
  const timer = window.setInterval(() => {
    if (performance.now() - started < 90 || !atRest()) return;
    window.clearInterval(timer);
    then();
  }, 30);
  return () => window.clearInterval(timer);
}

export { last as mouse };

type Line = { saveData?: boolean; effectiveType?: string };

/** Nothing is loaded ahead for a visitor who saves data, or on a very slow line. */
export function mayLoadAhead(): boolean {
  const line = (navigator as Navigator & { connection?: Line }).connection;
  return !line?.saveData && !/2g/.test(line?.effectiveType ?? "");
}
