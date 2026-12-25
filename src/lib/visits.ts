/**
 * Counting visits, and saying no to it (DAN-285). Visits are counted only to
 * improve this site, and a visitor must have a simple, free way to refuse.
 * Only a refusal is kept, in the visitor's own browser and nowhere else.
 */

/** The name the refusal is kept under. /terms/ tells the visitor this name. */
export const UNCOUNTED_KEY = "dan-do-not-count";

/** What the footer and /privacy/ say, once, so that the two never differ. */
export const visitWords = {
  en: "This site sets no cookies. It remembers your choice of language in your browser. We count visits with Vercel Web Analytics only to see which pages people use, so that we can improve this site. It records the page, the site you came from, your rough location and your type of device, but no name.",
  zh: "本網站不設 cookies。你選擇的語言會儲存在你的瀏覽器。我們以 Vercel Web Analytics 統計瀏覽次數，只為了解哪些頁面有人使用，以改善本網站。系統會記錄頁面、來源網站、大概位置及裝置類型，不記錄姓名。",
};

const listeners = new Set<() => void>();

/** The choice made on this page, where the browser keeps nothing. */
let unkept: boolean | null = null;

export function subscribeCounted(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Whether visits from this browser may be counted: yes, until the visitor says no. */
export function isCounted(): boolean {
  if (unkept !== null) return unkept;
  try {
    return localStorage.getItem(UNCOUNTED_KEY) === null;
  } catch {
    return true;
  }
}

export function chooseCounted(counted: boolean) {
  try {
    if (counted) localStorage.removeItem(UNCOUNTED_KEY);
    else localStorage.setItem(UNCOUNTED_KEY, "yes");
    unkept = null;
  } catch {
    // Storage is blocked; the choice lasts until the page is closed.
    unkept = counted;
  }
  listeners.forEach((listener) => listener());
}
