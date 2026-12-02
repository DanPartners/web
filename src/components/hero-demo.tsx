"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { CounterDemo } from "@/components/counter-demo/counter-demo";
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

/** Shop chips over the hero animation. The animation itself advances the shop at the end of each loop. */
export function HeroDemo() {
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
        <a className="btn btn-line btn-sm" href={shop.href} target="_blank" rel="noopener noreferrer">
          <L en="Open this demo" zh="開啟此示範" />
          <ArrowUpRight aria-hidden strokeWidth={2} />
        </a>
      </div>
      <p className="sr-only" aria-live="polite">
        <L en={`Showing ${shop.nameEn}.`} zh={`正在顯示${shop.nameZh}。`} />
      </p>
      <div aria-hidden>
        <CounterDemo key={reduced ? shown : nonce} shop={shown} onShop={reduced ? undefined : setShown} />
      </div>
    </div>
  );
}
