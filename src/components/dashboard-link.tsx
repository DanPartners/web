"use client";

import { useSyncExternalStore, type ComponentProps } from "react";
import { readLang, subscribeLang, withLang } from "@/lib/lang";

/**
 * A link that opens in a new tab and, when it leads to the dashboard, carries
 * the language being read (DAN-231). The page as built has no mark, so until
 * the code arrives the dashboard chooses by the device.
 */
export function DashboardLink({ href, ...props }: Omit<ComponentProps<"a">, "href" | "target" | "rel"> & { href: string }) {
  const lang = useSyncExternalStore(subscribeLang, readLang, () => null);
  return <a {...props} href={lang ? withLang(href, lang) : href} target="_blank" rel="noopener noreferrer" />;
}
