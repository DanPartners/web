"use client";

import { useId, useRef, useState } from "react";
import { Figure } from "@/components/figure";
import { L, Other } from "@/components/l";
import { Paper } from "@/components/paper";
import { feeExample, feeRateShortEn, formatGbp, stripeRateShortEn, STRIPE_CARD_UK, type PublicPricing } from "@/lib/pricing";

/** An order on the slip, in pounds: what it opens with, and how far it goes. */
const FIRST = 20;
const FROM = 5;
const TO = 100;

const money = (pence: number) => `£${(pence / 100).toFixed(2)}`;

/**
 * The bill for one order paid online, and what reaches the shop (DAN-287). The
 * visitor sets the order to the shop's own average. The figures are worked out
 * by the same code as the Pricing page's examples. They follow the hand at once
 * while it drags. After a key, or a click further along, their digits roll.
 */
export function YourSlip({ pricing }: { pricing: PublicPricing }) {
  const [pounds, setPounds] = useState(FIRST);
  const [drag, setDrag] = useState(false);
  const down = useRef(false);
  const id = useId();
  const row = feeExample(pounds * 100, pricing);
  const cap = formatGbp(pricing.feeCapPence);
  return (
    <Paper className="your-slip" sheet="your-slip__sheet" lean={-0.8} teeth="both">
      <div className="your-slip__line your-slip__order">
        <label htmlFor={id}>
          <L en="Your average order" zh="你的平均訂單金額" />
        </label>
        <output htmlFor={id}>
          <Figure quick={drag}>{money(row.orderPence)}</Figure>
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={FROM}
        max={TO}
        step={1}
        value={pounds}
        aria-valuetext={money(row.orderPence)}
        style={{ ["--set" as string]: `${((pounds - FROM) / (TO - FROM)) * 100}%` }}
        onChange={(event) => setPounds(Number(event.target.value))}
        onPointerDown={() => {
          down.current = true;
        }}
        onPointerMove={() => {
          if (down.current) setDrag(true);
        }}
        onPointerUp={() => {
          down.current = false;
          setDrag(false);
        }}
        onPointerCancel={() => {
          down.current = false;
          setDrag(false);
        }}
        data-testid="your-order"
      />
      <div className="your-slip__line">
        <span>
          <L en="Dan" zh="Dan 收取" /> <small>{feeRateShortEn(pricing)}</small>
        </span>
        <span>
          <Figure quick={drag}>{`−${money(row.danPence)}`}</Figure>
        </span>
      </div>
      <div className="your-slip__line">
        <span>
          <L en="Stripe" zh="Stripe 收取" /> <small>{stripeRateShortEn(STRIPE_CARD_UK)}</small>
        </span>
        <span>
          <Figure quick={drag}>{`−${money(row.stripePence)}`}</Figure>
        </span>
      </div>
      <div className="your-slip__total" aria-live="polite">
        <span>
          <L en="You receive" zh="你收到" /> <Other en="You receive" zh="你收到" />
        </span>
        <b data-testid="you-receive">
          <Figure quick={drag}>{money(row.orderPence - row.totalPence)}</Figure>
          {/* The red pencil of Dan's pictures */}
          <svg aria-hidden viewBox="0 0 400 24" preserveAspectRatio="none">
            <path
              d="M3 16C90 6 190 19 262 11S372 5 397 8"
              fill="none"
              stroke="currentColor"
              strokeWidth="6"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </b>
      </div>
      <p className="your-slip__note">
        <L
          en={`Worked out for a standard UK card, paid online. Dan's fee is never more than ${cap} an order. There is none on cash, on your own card machine or on a bank transfer made by hand.`}
          zh={`以英國標準卡在網上付款計算。Dan 的費用，每張訂單最多 ${cap}。現金、店舖自己的刷卡機及手動銀行轉賬，均不收 Dan 的費用。`}
        />
      </p>
    </Paper>
  );
}
