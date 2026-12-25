import type { ReactNode } from "react";
import { BoardHead, onBoard, Ticket, type DrawnOrder } from "@/components/counter-demo/parts";
import { Collapse } from "@/stageshow/kit/motion/Collapse";
import type { Board, BoardTab } from "@/lib/shop-picker";

/** The shop's screen is laid out in the dashboard's own points, as a phone's width of it, and scaled to the tablet. */
const PAGE = 390;
const BEZEL = 11;

/** How many of the tablet's points one point of the dashboard takes, for a slip that has to land at its size. */
export const pageScale = (width: number) => (width - BEZEL * 2) / PAGE;

/** The shop's small tablet, upright on the counter: the dashboard runs in its browser. */
export function Tablet({ width, height, children }: { width: number; height: number; children: ReactNode }) {
  const scale = pageScale(width);
  return (
    <div className="tb" style={{ width, height, padding: BEZEL }}>
      <div className="tb__screen">
        <div className="tb__page" style={{ width: PAGE, height: (height - BEZEL * 2) / scale, transform: `scale(${scale})` }}>
          {children}
        </div>
      </div>
    </div>
  );
}

const TABS: readonly BoardTab[] = ["new", "prep", "ready"];

/**
 * The orders board. The story's order has one place, at the top, and the tabs
 * follow it: the orders under it are the ones that share its tab. `space` opens
 * its place as the slip comes over, and `landed` is when the slip is down.
 */
export function OrdersBoard({ board, order, tab, space, landed }: { board: Board; order: DrawnOrder; tab: BoardTab; space: boolean; landed: boolean }) {
  const story = onBoard(order);
  const counts = Object.fromEntries(TABS.map((id) => [id, board[id].length + (landed && id === tab ? 1 : 0)])) as Record<BoardTab, number>;
  return (
    <div className="bd">
      <BoardHead tab={tab} counts={counts} />
      <div className="bd-list">
        <Collapse open={space} reveal="drop">
          <div className="bd-gap">
            <Ticket order={story} tab={tab} />
          </div>
        </Collapse>
        <div className="bd-rest">
          {TABS.map((id) => (
            <div key={id} data-on={id === tab || undefined}>
              {board[id].map((entry) => (
                <Ticket key={entry.no} order={entry} tab={id} />
              ))}
            </div>
          ))}
        </div>
        <div className="bd-story" data-on={landed || undefined} data-target="ticket">
          <Ticket order={story} tab={tab} target="step" />
        </div>
      </div>
    </div>
  );
}
