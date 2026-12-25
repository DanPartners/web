"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Figure } from "@/components/figure";
import { L } from "@/components/l";
import { feeExample, formatGbp, STRIPE_CARD_UK, type PublicPricing } from "@/lib/pricing";
import "./fee-chart.css";

const money = (pence: number) => `£${(pence / 100).toFixed(2)}`;

/** The next round number up, so that an axis ends on one: 1, 2, 2.5, 3, 4, 5 or 6 times ten. */
function roundUp(value: number): number {
  const ten = 10 ** Math.floor(Math.log10(value));
  return ([1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((step) => step * ten >= value - 1e-9) ?? 10) * ten;
}

/** Four or five steps of a round size, from nothing to the top. */
function ticksTo(top: number): number[] {
  const step = [0.05, 0.1, 0.25, 0.5, 1, 2, 5, 10, 20, 50, 100].find((size) => top / size <= 5.01) ?? top;
  return Array.from({ length: Math.floor(top / step + 1.001) }, (_, at) => Math.round(at * step * 100) / 100);
}

const label = (pounds: number) => (Number.isInteger(pounds) ? `£${pounds}` : `£${pounds.toFixed(2)}`);

/** In half a second and as softly as it started: the scale, the lines, the numbers beside them and the grid on one clock. */
const LONG = 480;
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/** `value`, on its way to `to`. A change on the way starts from where it is now. */
function useGlide(to: number): number {
  const [value, setValue] = useState(to);
  const now = useRef(to);
  useEffect(() => {
    const from = now.current;
    if (from === to) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const started = performance.now();
    let frame = requestAnimationFrame(function step() {
      const t = still ? 1 : Math.min(1, (performance.now() - started) / LONG);
      now.current = from + (to - from) * ease(t);
      setValue(now.current);
      if (t < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [to]);
  return value;
}

/**
 * What Dan and Stripe take from one order, by its amount (DAN-287): Dan's line
 * goes flat at the cap. The numbers come from the same code as the table under
 * it, which is the chart in words. One line is Dan's red and the other a quiet
 * ink, because the chart is about Dan's.
 *
 * It is one slider: point, drag, or use the arrow keys, and the line above says
 * what that order costs. Without Stripe's line the scale closes in on Dan's.
 */
export function FeeChart({ pricing }: { pricing: PublicPricing }) {
  const { feePercent, feeFixedPence, feeCapPence } = pricing;
  const [pounds, setPounds] = useState(20);
  const [both, setBoth] = useState(true);
  const [quick, setQuick] = useState(false);
  const plot = useRef<HTMLDivElement>(null);

  // From this amount on, Dan takes the cap and no more.
  const capAt = feePercent > 0 ? (feeCapPence - feeFixedPence) / feePercent : 0;
  const right = roundUp(Math.max(100, capAt * 1.5));
  const dan = (x: number) => Math.min(feeCapPence, feeFixedPence + feePercent * x) / 100;
  const stripe = (x: number) => (STRIPE_CARD_UK.fixedPence + STRIPE_CARD_UK.percent * x) / 100;
  const topBoth = roundUp(stripe(right));
  const topDan = roundUp((feeCapPence / 100) * 1.1);
  const top = useGlide(both ? topBoth : topDan);

  const ticks = { both: ticksTo(topBoth), dan: ticksTo(topDan) };
  const near = topBoth === topDan ? 1 : (top - topDan) / (topBoth - topDan);
  const y = (value: number) => 100 - (value / top) * 100;
  const x = (value: number) => (value / right) * 100;
  const points = (line: (at: number) => number) => (capAt > 0 && capAt < right ? [0, capAt, right] : [0, right]).map((at, i) => `${i ? "L" : "M"}${x(at) * 10} ${y(line(at)) * 10}`).join("");

  const row = feeExample(pounds * 100, pricing);
  const set = (value: number) => setPounds(Math.min(right, Math.max(1, Math.round(value))));
  const follow = (event: PointerEvent) => {
    const box = plot.current?.getBoundingClientRect();
    if (box) set(((event.clientX - box.left) / box.width) * right);
  };
  const onKey = (event: KeyboardEvent) => {
    const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[event.key];
    const to = event.key === "Home" ? 1 : event.key === "End" ? right : by ? pounds + by * (event.shiftKey ? 10 : 1) : undefined;
    if (to === undefined) return;
    event.preventDefault();
    setQuick(event.repeat);
    set(to);
  };

  return (
    <figure className="fee-chart">
      <figcaption>
        <h2>
          <L en={`Dan's fee stops at ${formatGbp(feeCapPence)}.`} zh={`Dan 的費用，\u200b最多 ${formatGbp(feeCapPence)}。`} />
        </h2>
        <p>
          <L en="What Dan and Stripe take from one order, by its amount. Standard UK card, paid online." zh="Dan 及 Stripe 從一張訂單收取的費用，按訂單金額計算。以英國標準卡在網上付款。" />
        </p>
      </figcaption>

      <dl className="fee-chart__now" aria-hidden>
        <div>
          <dt>
            <L en="An order of" zh="訂單" />
          </dt>
          <dd>
            <Figure quick={quick}>{money(row.orderPence)}</Figure>
          </dd>
        </div>
        <div data-line="dan">
          <dt>
            <L en="Dan" zh="Dan 收取" />
          </dt>
          <dd>
            <Figure quick={quick}>{money(row.danPence)}</Figure>
          </dd>
        </div>
        <div data-line="stripe">
          <dt>
            <L en="Stripe" zh="Stripe 收取" />
          </dt>
          <dd>
            <Figure quick={quick}>{money(row.stripePence)}</Figure>
          </dd>
        </div>
        <div className="fee-chart__left">
          <dt>
            <L en="You receive" zh="你收到" />
          </dt>
          <dd>
            <Figure quick={quick}>{money(row.orderPence - row.totalPence)}</Figure>
          </dd>
        </div>
      </dl>

      <div className="fee-chart__room">
        {[...new Set([...ticks.both, ...ticks.dan])].map((tick) => {
          // A step of the other scale leaves towards its place there, and is gone before it gets in the way.
          const here = ticks.both.includes(tick) && ticks.dan.includes(tick) ? 1 : ticks.both.includes(tick) ? near * 2 - 1 : 1 - near * 2;
          return tick / top > 1.02 || here <= 0 ? null : (
            <span key={tick} className="fee-chart__tick" style={{ top: `${y(tick)}%`, opacity: here }} data-zero={tick === 0 || undefined}>
              <span>{label(tick)}</span>
            </span>
          );
        })}
        {ticksTo(right).map((tick) => (
          <span key={`x${tick}`} className="fee-chart__order" style={{ left: `${x(tick)}%` }}>
            {label(tick)}
          </span>
        ))}

        <span className="fee-chart__axis">
          <L en="Order amount" zh="訂單金額" />
        </span>

        <div
          ref={plot}
          className="fee-chart__plot"
          role="slider"
          tabIndex={0}
          aria-label="Order amount / 訂單金額"
          aria-valuemin={1}
          aria-valuemax={right}
          aria-valuenow={pounds}
          aria-valuetext={`${money(row.orderPence)}: Dan ${money(row.danPence)}, Stripe ${money(row.stripePence)}, ${money(row.orderPence - row.totalPence)}`}
          data-testid="fee-chart"
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            setQuick(false);
            follow(event);
          }}
          onPointerMove={(event) => {
            if (event.pointerType === "touch" && !event.buttons) return;
            setQuick(true);
            follow(event);
          }}
          onKeyDown={onKey}
          onKeyUp={() => setQuick(false)}
        >
          <svg aria-hidden viewBox="0 0 1000 1000" preserveAspectRatio="none">
            <path className="fee-chart__stripe" d={points(stripe)} data-off={!both || undefined} />
            <path className="fee-chart__dan" d={points(dan)} />
          </svg>
          {capAt > 0 && capAt < right ? (
            <span className="fee-chart__cap" style={{ left: `${x(capAt)}%`, top: `${y(dan(capAt))}%` }}>
              <L en={`From ${label(capAt)}: ${formatGbp(feeCapPence)}`} zh={`由 ${label(capAt)} 起：${formatGbp(feeCapPence)}`} />
            </span>
          ) : null}
          <span className="fee-chart__name" data-line="dan" style={{ top: `${y(dan(right))}%` }}>
            Dan
          </span>
          <span className="fee-chart__name" data-line="stripe" data-off={!both || undefined} style={{ top: `${y(stripe(right))}%` }}>
            Stripe
          </span>
          <span className="fee-chart__guide" data-quick={quick || undefined} style={{ ["--at" as string]: x(pounds) }}>
            <i data-line="stripe" data-off={!both || undefined} style={{ top: `${y(stripe(pounds))}%` }} />
            <i data-line="dan" style={{ top: `${y(dan(pounds))}%` }} />
          </span>
        </div>
      </div>

      <button type="button" className="fee-chart__key" aria-pressed={both} onClick={() => setBoth(!both)}>
        <span aria-hidden />
        <L en="Show Stripe's fee" zh="顯示 Stripe 的費用" />
      </button>
    </figure>
  );
}
