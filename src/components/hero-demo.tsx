"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { CounterDemo } from "@/components/counter-demo/counter-demo";
import { DemoQr } from "@/components/demo-qr";
import { L } from "@/components/l";
import { demos } from "@/lib/demos";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

/**
 * Shop chips and the shop's real QR code over the hero animation. The
 * animation itself advances the shop at the end of each loop. `qrs` holds one
 * SVG per demo shop, in the order of `demos`, drawn on the server.
 */
export function HeroDemo({ qrs }: { qrs: readonly string[] }) {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(0);
  const [nonce, setNonce] = useState(0);
  const shop = demos[shown] ?? demos[0];

  return (
    <div>
      <div className="hero-shops">
        <div role="group" aria-label="Demo shops" className="hero-shops__list">
          {demos.map((item, index) => {
            const on = index === shown;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={on}
                className="hero-shop"
                style={on ? { borderColor: item.colour, boxShadow: `0 0 0 1px ${item.colour}` } : undefined}
                onClick={() => {
                  setShown(index);
                  setNonce((n) => n + 1);
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.logo} alt="" width={32} height={32} />
                <span>
                  <L en={item.nameEn} zh={item.nameZh} />
                </span>
              </button>
            );
          })}
        </div>
        <div className="hero-try" data-testid="hero-qr">
          <DemoQr svg={qrs[shown] ?? qrs[0]} label={`QR code for the ${shop.nameEn} demo ordering page`} className="size-[5.5rem]" />
          <div className="min-w-0">
            <p className="m-0 text-[0.9375rem] font-semibold leading-snug">
              <L en="Scan to order as a customer" zh="掃描以顧客身分下單" />
            </p>
            <p className="m-0 mt-1 text-sm leading-snug text-ink-soft">
              <L en="A demo shop. Nothing is charged, and no order is sent." zh="示範店舖。不會扣款，亦不會送出訂單。" />
            </p>
            <a className="link mt-1.5 inline-flex items-center gap-1 text-sm font-semibold" href={shop.href} target="_blank" rel="noopener noreferrer">
              <L en="Open this demo" zh="開啟此示範" />
              <ArrowUpRight aria-hidden className="size-4" strokeWidth={2} />
            </a>
          </div>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        <L en={`Showing ${shop.nameEn}.`} zh={`正在顯示${shop.nameZh}。`} />
      </p>
      <div aria-hidden>
        <CounterDemo key={reduced ? shown : nonce} shop={shown} onShop={reduced ? undefined : setShown} qrs={qrs} />
      </div>
    </div>
  );
}
