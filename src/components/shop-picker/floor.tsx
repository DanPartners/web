import type { CSSProperties, ReactNode } from "react";
import { Sidebar } from "@/components/counter-demo/parts";
import { Segmented } from "@/stageshow/kit/controls/Segmented";
import { Collapse } from "@/stageshow/kit/motion/Collapse";
import { Roll } from "@/stageshow/kit/motion/Roll";
import { Window } from "@/stageshow/kit/window";
import type { DrawnFloor, DrawnTable } from "@/lib/shop-picker";

/**
 * The floor plan a restaurant's staff have open (DAN-229), after the
 * dashboard's own (DanPartners/dashboard, floor-plan.tsx): a free table is a
 * soft tint, one in use is ink with what its orders come to, and one with
 * something still to pay is red. A call from a table is a bell on it, and a
 * line under "Calls from tables" with a Seen button.
 */

/** What the story's table is doing: nobody yet, an order to pay, and a guest asking for something. */
export type TableNow = { ordered: boolean; calling: boolean; total: string };

export function Bell({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9M10.2 20a2 2 0 0 0 3.6 0M3 7.5A8 8 0 0 1 5.2 3.4M21 7.5a8 8 0 0 0-2.2-4.1" />
    </svg>
  );
}

/** One table: its name, then what is said about it. The story's own changes as the order and the call arrive. */
function Table({ table, now, style }: { table: DrawnTable; now?: TableNow; style?: CSSProperties }) {
  const state = now?.ordered ? "pay" : table.total ? "busy" : "free";
  return (
    <span className="fp-table" data-state={state} data-round={table.round || undefined} style={style}>
      <b>{table.name}</b>
      {now ? (
        <span className="fp-table__says" data-on={now.ordered || undefined}>
          <span>{now.total}</span>
          <span>To pay</span>
        </span>
      ) : table.total ? (
        <span>{table.total}</span>
      ) : table.booked ? (
        <span>{table.booked}</span>
      ) : null}
      {now ? (
        <span className="fp-badge" data-on={now.calling || undefined}>
          <Bell size={11} />1
        </span>
      ) : null}
    </span>
  );
}

/** Staff press it once someone is on it, and the guest's phone says so. */
const Seen = () => (
  <span className="fp-seen" data-target="seen">
    Seen
  </span>
);

const inUse = (floor: DrawnFloor, now: TableNow) => floor.tables.filter((table) => table.total).length + (now.ordered ? 1 : 0);

/** The dashboard's Floor plan page, on the shop's tablet. */
export function Floor({ floor, now }: { floor: DrawnFloor; now: TableNow }) {
  const busy = inUse(floor, now);
  const place = (at: { x: number; y: number; width: number; length: number }) =>
    ({ left: `${(at.x / floor.width) * 100}%`, top: `${(at.y / floor.length) * 100}%`, width: `${(at.width / floor.width) * 100}%`, height: `${(at.length / floor.length) * 100}%` }) as CSSProperties;
  const live: ReactNode[] = [
    <Roll key="new">{`New ${now.ordered ? 1 : 0}`}</Roll>,
    "Preparing 0",
    "Ready 0",
    <Roll key="tables">{`${busy} of ${floor.count} tables busy`}</Roll>,
    <Roll key="pay">{`${now.ordered ? now.total : "£0.00"} to pay at tables`}</Roll>,
    "0 collection",
  ];
  return (
    <Window url="online.dan.partners" className="sp-window">
      <Sidebar />
      <main className="dc-main fp">
        <div className="dc-head">
          <span className="dc-title">
            Floor plan <i>枱位圖</i>
          </span>
        </div>
        <Collapse open={now.calling} reveal="drop">
          <div className="fp-calls-gap">
            <section className="fp-calls">
              <b className="fp-calls__title">
                <Bell size={14} />
                Calls from tables · 1 call
              </b>
              <p>
                <b>{`Table ${floor.story}`}</b>
                <span>Water</span>
                <span className="fp-calls__since">0 min</span>
                <Seen />
              </p>
            </section>
          </div>
        </Collapse>
        <section className="fp-card">
          <div className="fp-tabs">
            <Segmented items={[`All ${floor.count}`, <Roll key="busy">{`Busy ${busy}`}</Roll>, <Roll key="free">{`Free ${floor.count - busy}`}</Roll>]} value={0} className="fp-filter" />
            <Segmented items={["Dining room", "Bar"]} value={0} className="fp-rooms" />
          </div>
          <div className="fp-room" style={{ aspectRatio: `${floor.width} / ${floor.length}` }}>
            <span className="fp-kitchen" style={place(floor.kitchen)}>
              Kitchen
            </span>
            {floor.tables.map((table) => (
              <Table key={table.name} table={table} now={table.name === floor.story ? now : undefined} style={place(table)} />
            ))}
          </div>
        </section>
        <p className="fp-live">
          <span className="fp-live__on">
            <i />
            Live
          </span>
          {live.map((words, index) => (
            <span key={index} data-strong={(now.ordered && (index === 0 || index === 4)) || undefined}>
              {words}
            </span>
          ))}
        </p>
      </main>
    </Window>
  );
}

/** The same floor plan where there is no room for the tablet: its first four tables, on a card under the phone. */
export function FloorCard({ floor, now }: { floor: DrawnFloor; now: TableNow }) {
  return (
    <section className="fp fp-small">
      <div className="fp-small__head" data-calling={now.calling || undefined}>
        <p>
          <b>
            Floor plan <i>枱位圖</i>
          </b>
          <Roll>{`${inUse(floor, now)} of ${floor.count} tables busy`}</Roll>
        </p>
        <p>
          <b className="fp-calls__title">
            <Bell size={16} />
            {`Table ${floor.story} · Water`}
          </b>
          <Seen />
        </p>
      </div>
      <div className="fp-small__tables">
        {floor.tables.slice(0, 4).map((table) => (
          <Table key={table.name} table={table} now={table.name === floor.story ? now : undefined} />
        ))}
      </div>
    </section>
  );
}
