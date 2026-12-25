"use client";

import { useEffect, useState, ViewTransition, type ReactNode } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";

/** The kind of shop that was opened last: only its thing travels, there and back. */
let opened: string | undefined;

/** The link of a bay. As it is opened, its thing gets the name that the one on the next page has. */
export function TradeLink({ slug, className, children, items }: { slug: string; className: string; children: ReactNode; items: ReactNode }) {
  const [open, setOpen] = useState(() => opened === slug);
  return (
    <Link
      href={`/${slug}`}
      className={className}
      transitionTypes={["deeper"]}
      onClickCapture={() => {
        opened = slug;
        flushSync(() => setOpen(true));
      }}
    >
      <Travels slug={slug} on={open}>
        {items}
      </Travels>
      {children}
    </Link>
  );
}

/** At the top of the kind of shop's own page. */
export function TradeStage({ slug, children }: { slug: string; children: ReactNode }) {
  useEffect(() => {
    opened = slug;
  }, [slug]);
  return (
    <Travels slug={slug} on>
      {children}
    </Travels>
  );
}

function Travels({ slug, on, children }: { slug: string; on: boolean; children: ReactNode }) {
  // The same tree with and without the name: the picture under the pointer must not be made anew in the middle of a click.
  return (
    <ViewTransition name={on ? `trade-${slug}` : "auto"} share={on ? "travel" : "none"} default="none">
      <div className="trade-items">{children}</div>
    </ViewTransition>
  );
}
