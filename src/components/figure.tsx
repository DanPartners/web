"use client";

import { useEffect, useState } from "react";
import { Roll } from "@/stageshow/kit/motion/Roll";

/**
 * An amount that changes. The digits that are different roll to the new ones,
 * and the others stand still. While a hand is still moving a slider it follows
 * at once (`quick`): a roll for every step would be a blur. A screen reader gets
 * the whole amount, once, when it has stopped changing.
 */
export function Figure({ children, quick = false }: { children: string; quick?: boolean }) {
  const [said, setSaid] = useState(children);
  useEffect(() => {
    const id = setTimeout(() => setSaid(children), 400);
    return () => clearTimeout(id);
  }, [children]);
  return (
    <span>
      <span className="sr-only">{said}</span>
      <span aria-hidden>{quick ? children : <Roll>{children}</Roll>}</span>
    </span>
  );
}
