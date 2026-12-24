"use client";

import { useSyncExternalStore } from "react";
import { chooseLang, readLang, subscribeLang, type Lang } from "@/lib/lang";

/**
 * EN / 中文. The choice is remembered (see src/lib/lang.ts).
 * On a phone it is one button that says the other language, so that Get started
 * and the menu fit beside it.
 */
export function LangSwitch() {
  const lang = useSyncExternalStore(subscribeLang, readLang, () => "en" as Lang);

  // A tint track with the chosen one raised, 4px inside its 44px tap, as in both apps (DAN-191).
  const base = "relative isolate min-h-11 min-w-12 cursor-pointer rounded-control px-3 text-sm font-medium transition-colors";
  const on = "text-ink before:absolute before:inset-1 before:-z-10 before:rounded-small before:bg-card before:shadow-knob";
  const off = "text-ink-soft hover:text-ink";
  return (
    <>
      <button
        type="button"
        onClick={() => chooseLang(readLang() === "en" ? "zh-Hant" : "en")}
        className="min-h-11 min-w-11 cursor-pointer rounded-control px-2.5 text-[0.9375rem] font-medium sm:hidden"
        data-testid="other-language"
      >
        <span data-l="en" lang="zh-Hant" className="font-zh">
          中文
        </span>
        <span data-l="zh" lang="en">
          EN
        </span>
      </button>
      <div role="group" aria-label="Language / 語言" className="hidden rounded-control bg-tint sm:inline-flex">
        <button type="button" onClick={() => chooseLang("en")} aria-pressed={lang === "en"} lang="en" className={`${base} ${lang === "en" ? on : off}`}>
          EN
        </button>
        <button
          type="button"
          onClick={() => chooseLang("zh-Hant")}
          aria-pressed={lang === "zh-Hant"}
          lang="zh-Hant"
          className={`${base} font-zh ${lang === "zh-Hant" ? on : off}`}
        >
          中文
        </button>
      </div>
    </>
  );
}
