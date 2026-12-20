"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { createContext, useContext, useMemo, useState } from "react";
import { DemoQr } from "@/components/demo-qr";
import { L } from "@/components/l";
import { demos } from "@/lib/demos";
import { site } from "@/site";

type HeroShop = {
  /** Index into `demos` of the shop on the stage. */
  shown: number;
  /** Bumped when a visitor picks a shop, so the animation restarts. */
  nonce: number;
  pick: (index: number) => void;
  /** The animation moving on to the next shop at the end of a loop. */
  advance: (index: number) => void;
};

const Context = createContext<HeroShop | null>(null);

/** Shares the shop on the hero stage between the hero's buttons and its animation. */
export function HeroShopProvider({ children }: { children: React.ReactNode }) {
  const [shown, setShown] = useState(0);
  const [nonce, setNonce] = useState(0);
  const value = useMemo<HeroShop>(
    () => ({
      shown,
      nonce,
      pick: (index) => {
        setShown(index);
        setNonce((n) => n + 1);
      },
      advance: setShown,
    }),
    [shown, nonce],
  );
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useHeroShop(): HeroShop {
  const value = useContext(Context);
  if (!value) throw new Error("useHeroShop must be used inside HeroShopProvider");
  return value;
}

/**
 * The hero's two calls to action. "Order as a customer" opens the ordering
 * demo of the shop on the stage; on wide screens its QR code sits beside the
 * button for a visitor to scan with their own phone. `qrs` holds one SVG per
 * demo shop, in the order of `demos`.
 */
export function HeroCtas({ qrs }: { qrs: readonly string[] }) {
  const { shown } = useHeroShop();
  const shop = demos[shown] ?? demos[0];
  return (
    <div className="hero-ctas mt-6">
      <div className="hero-ctas__customer">
        <a className="btn btn-seal" href={shop.href} target="_blank" rel="noopener noreferrer" data-testid="hero-order">
          <L en="Try the live demo" zh="試用示範店舖" />
          <ArrowRight aria-hidden strokeWidth={2} />
        </a>
        <div className="hero-ctas__qr" data-testid="hero-qr">
          <DemoQr svg={qrs[shown] ?? qrs[0]} label={`QR code for the ${shop.nameEn} demo ordering page`} className="size-14 rounded-lg p-0.5" />
          <span>
            <L en="Or scan with your phone" zh="或以手機掃描" />
          </span>
        </div>
      </div>
      <a className="btn btn-ink" href={site.demoUrl} target="_blank" rel="noopener noreferrer" data-testid="hero-dashboard">
        <L en="See the shop dashboard" zh="查看店舖訂單板" />
        <ArrowUpRight aria-hidden strokeWidth={2} />
      </a>
      <p className="hero-ctas__note m-0">
        <L en="No call or sales pitch required. Nothing is charged." zh="無需通話，亦無需聽取銷售介紹。不會從銀行卡扣款。" />
      </p>
    </div>
  );
}
