"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps } from "react";

/**
 * A link that loads its page when it is pointed at, touched or focused, not
 * when it scrolls into view (DAN-151). Feature pages carry a large screenshot,
 * so loading every card's page on sight cost a phone about 1 MB on /features.
 */
export function IntentLink({ href, ...props }: Omit<ComponentProps<typeof Link>, "href" | "prefetch"> & { href: string }) {
  const router = useRouter();
  const load = () => router.prefetch(href);
  return <Link href={href} prefetch={false} onPointerEnter={load} onTouchStart={load} onFocus={load} {...props} />;
}
