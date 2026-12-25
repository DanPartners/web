"use client";

import { useId, useState } from "react";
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
 * by the same code as the Pricing page's examples.
 */
export function YourSlip({ pricing }: { pricing: PublicPricing }) {
  const [pounds, setPounds] = useState(FIRST);
  const id = useId();
  const row = feeExample(pounds * 100, pricing);
  const cap = formatGbp(pricing.feeCapPence);
  return (
    <Paper className="your-slip" sheet="your-slip__sheet" lean={-0.8} teeth="both">
      <div className="your-slip__line your-slip__order">
        <label htmlFor={id}>
          <L en="Your average order" zh="你的平均訂單" />
        </label>
        <output htmlFor={id}>{money(row.orderPence)}</output>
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
        data-testid="your-order"
      />
      <div className="your-slip__line">
        <span>
          <L en="Dan" zh="Dan 收取" /> <small>{feeRateShortEn(pricing)}</small>
        </span>
        <span>−{money(row.danPence)}</span>
      </div>
      <div className="your-slip__line">
        <span>
          <L en="Stripe" zh="Stripe 收取" /> <small>{stripeRateShortEn(STRIPE_CARD_UK)}</small>
        </span>
        <span>−{money(row.stripePence)}</span>
      </div>
      <div className="your-slip__total" aria-live="polite">
        <span>
          <L en="You receive" zh="你收到" /> <Other en="You receive" zh="你收到" />
        </span>
        <b data-testid="you-receive">
          {money(row.orderPence - row.totalPence)}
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
          en={`For an order paid online with a standard UK card. Dan never takes more than ${cap} from an order. No Dan fee on cash, on your own card machine or on a bank transfer made by hand.`}
          zh={`以英國標準卡在網上付款的訂單計算。每張訂單，Dan 最多收取 ${cap}。現金、店舖自己的刷卡機及手動銀行轉賬，均不收 Dan 的費用。`}
        />
      </p>
    </Paper>
  );
}
