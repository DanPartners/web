"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, type ComponentProps } from "react";
import { mayLoadAhead, whenAtRest } from "@/lib/hover";

/**
 * A link that loads its page when the visitor means it, not when it scrolls
 * into view (DAN-151): the mouse comes to rest on it, a button or a finger goes
 * down, or the keyboard stays there. Feature pages carry a large screenshot,
 * so loading every card's page on sight cost a phone about 1 MB on /features.
 * It leads to a page under this one, so the page changes that way (page-motion.tsx).
 */
export function IntentLink({ href, transitionTypes = ["deeper"], ...props }: Omit<ComponentProps<typeof Link>, "href" | "prefetch"> & { href: string }) {
  const router = useRouter();
  const stop = useRef<(() => void) | undefined>(undefined);
  const load = () => {
    if (mayLoadAhead()) router.prefetch(href);
  };
  const wait = (how: () => () => void) => {
    stop.current?.();
    stop.current = how();
  };
  const after = (ms: number) => () => {
    const timer = window.setTimeout(load, ms);
    return () => window.clearTimeout(timer);
  };
  const forget = () => stop.current?.();
  useEffect(() => () => stop.current?.(), []);

  return (
    <Link
      href={href}
      prefetch={false}
      transitionTypes={transitionTypes}
      onPointerEnter={(event) => event.pointerType !== "touch" && wait(() => whenAtRest(load))}
      onPointerLeave={forget}
      onPointerDown={(event) => (event.pointerType === "touch" ? wait(after(80)) : load())}
      onPointerCancel={forget}
      onFocus={() => wait(after(300))}
      onBlur={forget}
      {...props}
    />
  );
}
