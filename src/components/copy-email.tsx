"use client";

import { Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { L } from "@/components/l";
import { site } from "@/site";
import "./form.css";

/**
 * Copies Dan's email address: many shops write from a browser, where a mailto
 * link opens nothing. The icon turns into a check, and it says so in a word.
 */
export function CopyEmail() {
  const [done, setDone] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.contactEmail);
    } catch {
      return;
    }
    setDone(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setDone(false), 1600);
  }

  return (
    <button type="button" className="copy" data-done={done || undefined} data-testid="copy-email" onClick={copy}>
      <span className="sr-only">
        <L en="Copy the email address" zh="複製電郵地址" />
      </span>
      <Copy aria-hidden className="copy__sheets" strokeWidth={2} />
      <svg aria-hidden className="copy__done" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="m5 12.5 4.6 4.6L19 7.6" />
      </svg>
      <span className="copy__word" role="status">
        {done ? <L en="Copied" zh="已複製" /> : null}
      </span>
    </button>
  );
}
