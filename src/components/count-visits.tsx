"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";
import { useSyncExternalStore } from "react";
import { L } from "@/components/l";
import { chooseCounted, isCounted, subscribeCounted } from "@/lib/visits";

/** Drops a visit after a "no", on a page where the counter has loaded already. */
const unlessRefused = (event: BeforeSendEvent) => (isCounted() ? event : null);

/**
 * Counts visits with Vercel Web Analytics, unless this browser has said no
 * (DAN-285). After a no the counter is not even loaded. It is never in the page
 * as built, because only the browser knows the choice.
 */
export function CountVisits() {
  const counted = useSyncExternalStore(subscribeCounted, isCounted, () => false);
  return counted ? <Analytics beforeSend={unlessRefused} /> : null;
}

/** "Do not count my visits", and the way back. In the footer of every page and on /terms/. */
export function VisitChoice() {
  const counted = useSyncExternalStore(subscribeCounted, isCounted, () => true);
  return (
    <>
      <span role="status">{counted ? null : <L en="Your visits are not counted. " zh="你的瀏覽不會被統計。" />}</span>
      <button type="button" className="link cursor-pointer" data-testid="visit-choice" onClick={() => chooseCounted(!counted)}>
        {counted ? <L en="Do not count my visits" zh="不要統計我的瀏覽" /> : <L en="Count my visits again" zh="重新統計我的瀏覽" />}
      </button>
    </>
  );
}
