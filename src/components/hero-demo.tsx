"use client";

import { useEffect, useState } from "react";
import { CounterDemo } from "@/components/counter-demo/counter-demo";
import { useHeroShop } from "@/components/hero-shop";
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
 * Shop chips over the hero animation. The animation itself advances the shop
 * at the end of each loop. `qrs` holds one SVG per demo shop, in the order of
 * `demos`, drawn on the server.
 */
export function HeroDemo({ qrs }: { qrs: readonly string[] }) {
  const reduced = useReducedMotion();
  const { shown, nonce, pick, advance } = useHeroShop();
  const shop = demos[shown] ?? demos[0];

  return (
    <div>
      <div role="group" aria-label="Demo shops" className="hero-shops">
        {demos.map((item, index) => {
          const on = index === shown;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={on}
              className="hero-shop"
              style={on ? { borderColor: item.colour, boxShadow: `0 0 0 1px ${item.colour}` } : undefined}
              onClick={() => pick(index)}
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
      <p className="sr-only" aria-live="polite">
        <L en={`Showing ${shop.nameEn}.`} zh={`正在顯示${shop.nameZh}。`} />
      </p>
      <div aria-hidden>
        <CounterDemo key={reduced ? shown : nonce} shop={shown} onShop={reduced ? undefined : advance} qrs={qrs} />
      </div>
    </div>
  );
}
