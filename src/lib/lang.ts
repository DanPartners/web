import { site } from "../site.ts";

export type Lang = "en" | "zh-Hant";

export const LANG_KEY = "dan-lang";

/**
 * Runs in <head> before first paint, so the page never shows one language and
 * then the other. A choice made by hand wins. With none saved, a device whose
 * first language is any Chinese starts in Traditional Chinese, the only Chinese
 * there is, and anything else in English (DAN-231). Only a choice is stored.
 * Storage can throw (private windows), so it is wrapped on its own.
 */
export const LANG_BOOT_SCRIPT = `try{var l=null;try{l=localStorage.getItem("${LANG_KEY}")}catch(e){}if(l!=="zh-Hant"&&l!=="en")l=/^(zh|yue)(-|$)/i.test(navigator.languages&&navigator.languages[0]||navigator.language||"")?"zh-Hant":"en";document.documentElement.lang=l}catch(e){}`;

/*
 * The language being read is <html lang>: the script above sets it, and the
 * switch changes it. These are for the parts that must follow it in code.
 */
const listeners = new Set<() => void>();

export function subscribeLang(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function readLang(): Lang {
  return document.documentElement.lang === "zh-Hant" ? "zh-Hant" : "en";
}

/** A choice made by hand: shown at once, and kept. */
export function chooseLang(next: Lang) {
  document.documentElement.lang = next;
  listeners.forEach((listener) => listener());
  try {
    localStorage.setItem(LANG_KEY, next);
  } catch {
    // Storage is blocked; the choice lasts until the page is closed.
  }
}

/**
 * A link to the dashboard carries the language being read, `?lang=zh` or
 * `?lang=en`: the two sites cannot read each other's saved choice (DAN-231).
 * Any other address is left as it is.
 */
export function withLang(href: string, lang: Lang): string {
  const url = new URL(href);
  if (url.origin !== new URL(site.loginUrl).origin) return href;
  url.searchParams.set("lang", lang === "zh-Hant" ? "zh" : "en");
  return url.href;
}
