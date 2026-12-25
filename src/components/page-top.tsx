import type { ReactNode } from "react";
import { L, Other } from "@/components/l";
import { Paper } from "@/components/paper";
import "./bay.css";
import "./page-top.css";

/** Dan's red, ink, the deeper red, paper, and card. */
export type Bay = "seal" | "ink" | "deep" | "paper" | "card";

/**
 * The first screen of a page inside the site (DAN-287): the slip, with the
 * page's name in both languages as an order slip has it, and beside it, on the
 * counter, a drawn thing that the page is about. `children` stand under the title.
 */
export function PageTop({ bay, nameEn, nameZh, title, items, children }: { bay: Bay; nameEn: string; nameZh: string; title: ReactNode; items: ReactNode; children: ReactNode }) {
  return (
    <section id="top" className={`page-top bay-${bay}`} aria-labelledby="top-title">
      <div className="page-top__in">
        <Paper className="page-top__slip" sheet="page-top__sheet" lean={-0.7}>
          <p className="page-top__name">
            <L en={nameEn} zh={nameZh} /> <Other en={nameEn} zh={nameZh} />
          </p>
          <h1 id="top-title" className="display m-0">
            {title}
          </h1>
          {children}
        </Paper>
        <div className="page-top__items">{items}</div>
      </div>
    </section>
  );
}
