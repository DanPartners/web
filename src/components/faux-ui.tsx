"use client";

import type { ReactNode } from "react";
import { Stage, type StageProps } from "@/stageshow/kit/stage";
import { Phone } from "@/stageshow/kit/phone";
import { Window } from "@/stageshow/kit/window";
import { States } from "@/stageshow/kit/motion/States";
import { Collapse } from "@/stageshow/kit/motion/Collapse";
import { Badge } from "@/stageshow/kit/controls/Badge";
import { Segmented } from "@/stageshow/kit/controls/Segmented";
import { demos } from "@/lib/demos";
import { shopOrder } from "@/lib/shop-order";
import "./faux.css";

const shop = demos[0];
const order = shopOrder(0);

type Act<S> = Parameters<NonNullable<StageProps<S>["script"]>>[0];

function Crop({ wide, children }: { wide?: boolean; children: ReactNode }) {
  return <div className={wide ? "fx-crop fx-crop--desk" : "fx-crop"}>{children}</div>;
}

function FauxStage<S extends object>({
  width,
  height,
  initial,
  poster,
  script,
  wide,
  children,
}: {
  width: number;
  height: number;
  initial: S;
  poster: S;
  script: (act: Act<S>) => Promise<void>;
  wide?: boolean;
  children: (s: S) => ReactNode;
}) {
  return (
    <Crop wide={wide}>
      <Stage width={width} height={height} fill unframed initial={initial} poster={poster} script={script} className="fx-stage">
        {(s) => children(s)}
      </Stage>
    </Crop>
  );
}

function Brand({ children }: { children?: ReactNode }) {
  return (
    <header className="fx-brand" style={{ background: shop.colour }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={shop.logo} alt="" width={36} height={36} />
      <span>
        <strong>{shop.nameEn}</strong>
        {children}
      </span>
    </header>
  );
}

function Shots({ on = 0 }: { on?: number }) {
  return (
    <ul className="fx-shots">
      {order.lines.map((line, index) => (
        <li key={line.name} data-on={index === on || undefined}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={line.thumb} alt="" width={160} height={120} />
          <span>{line.name}</span>
          <b>{line.price}</b>
        </li>
      ))}
    </ul>
  );
}

export function ScanScene({ qr }: { qr: string }) {
  return (
    <FauxStage
      width={320}
      height={560}
      initial={{ open: false }}
      poster={{ open: false }}
      script={async (a) => {
        await a.wait(900);
        await a.set({ open: true });
        await a.wait(1700);
        await a.snap({ open: false });
      }}
    >
      {(s) => (
        <Phone width={300} frame="pro" time="12:41" className="fx-phone">
          <div className="fx-screen">
            <Brand />
            <States
              value={s.open ? "open" : "scan"}
              states={{
                scan: (
                  <div className="fx-scan">
                    <div className="fx-qr" dangerouslySetInnerHTML={{ __html: qr }} />
                    <p>Scan to order</p>
                  </div>
                ),
                open: <Shots />,
              }}
            />
          </div>
        </Phone>
      )}
    </FauxStage>
  );
}

export function OrderScene() {
  return (
    <FauxStage
      width={320}
      height={560}
      initial={{ item: 0 }}
      poster={{ item: 0 }}
      script={async (a) => {
        await a.wait(900);
        await a.set({ item: 1 });
        await a.wait(900);
        await a.set({ item: 2 });
        await a.wait(900);
        await a.snap({ item: 0 });
      }}
    >
      {(s) => (
        <Phone width={300} frame="pro" time="12:41" className="fx-phone">
          <div className="fx-screen">
            <Brand>
              <em>Collection</em>
            </Brand>
            <Shots on={s.item} />
          </div>
        </Phone>
      )}
    </FauxStage>
  );
}

export function PayScene() {
  return (
    <FauxStage
      width={320}
      height={560}
      initial={{ pay: "idle" as const }}
      poster={{ pay: "paid" as const }}
      script={async (a) => {
        await a.wait(800);
        await a.set({ pay: "paid" });
        await a.wait(1500);
        await a.snap({ pay: "idle" });
      }}
    >
      {(s) => (
        <Phone width={300} frame="pro" time="12:41" className="fx-phone">
          <div className="fx-screen">
            <Brand />
            <div className="fx-pay">
              <p>
                <span>1 × {order.lines[0].name}</span>
                <span>{order.lines[0].price}</span>
              </p>
              <p className="fx-total">
                <span>Total</span>
                <span>{order.lines[0].price}</span>
              </p>
              <div className="fx-button" data-paid={s.pay === "paid" || undefined} style={s.pay === "idle" ? { background: shop.colour } : undefined}>
                <States value={s.pay} states={{ idle: `Pay ${order.lines[0].price}`, paid: "Paid" }} />
              </div>
              <p className="fx-fine">{"Card payment to the shop's Stripe account."}</p>
            </div>
          </div>
        </Phone>
      )}
    </FauxStage>
  );
}

export function BoardScene() {
  return (
    <FauxStage
      wide
      width={420}
      height={280}
      initial={{ open: false }}
      poster={{ open: true }}
      script={async (a) => {
        await a.wait(500);
        await a.set({ open: true });
        await a.wait(2000);
        await a.snap({ open: false });
      }}
    >
      {(s) => (
        <Window url="online.dan.partners/shop/orders" className="fx-window">
          <div className="fx-board">
            <h4>Orders</h4>
            <div className="fx-cols">
              <section data-tone="new">
                <h5>New</h5>
                <Collapse open={s.open}>
                  <article>
                    <strong>Collection</strong>
                    <Badge className="fx-paid">Paid by card</Badge>
                    <p>1 × {order.lines[0].name}</p>
                    <b>{order.lines[0].price}</b>
                  </article>
                </Collapse>
              </section>
              <section>
                <h5>Preparing</h5>
                <p className="fx-none">None</p>
              </section>
              <section>
                <h5>Ready</h5>
                <p className="fx-none">None</p>
              </section>
            </div>
          </div>
        </Window>
      )}
    </FauxStage>
  );
}

export function CaseScene({ kind }: { kind: "queue" | "table" | "page" }) {
  if (kind === "page") {
    return (
      <FauxStage
        width={320}
        height={520}
        initial={{ mode: 0 }}
        poster={{ mode: 0 }}
        script={async (a) => {
          await a.wait(1200);
          await a.set({ mode: 1 });
          await a.wait(1400);
          await a.snap({ mode: 0 });
        }}
      >
        {(s) => (
          <Phone width={300} frame="pro" time="12:41" className="fx-phone">
            <div className="fx-screen">
              <Brand />
              <div className="fx-mode">
                <Segmented items={["Collection", "Delivery"]} value={s.mode} />
              </div>
              <Shots />
            </div>
          </Phone>
        )}
      </FauxStage>
    );
  }

  if (kind === "table") {
    return (
      <FauxStage
        width={320}
        height={520}
        initial={{ seated: false }}
        poster={{ seated: true }}
        script={async (a) => {
          await a.wait(1000);
          await a.set({ seated: true });
          await a.wait(1600);
          await a.snap({ seated: false });
        }}
      >
        {(s) => (
          <Phone width={300} frame="pro" time="12:41" className="fx-phone">
            <div className="fx-screen">
              <Brand>
                <em>{s.seated ? "Table 4" : "Scan the table"}</em>
              </Brand>
              {s.seated ? <Shots /> : <p className="fx-table">Table 4</p>}
            </div>
          </Phone>
        )}
      </FauxStage>
    );
  }

  return (
    <FauxStage
      width={320}
      height={520}
      initial={{ pay: "idle" as const }}
      poster={{ pay: "paid" as const }}
      script={async (a) => {
        await a.wait(900);
        await a.set({ pay: "paid" });
        await a.wait(1500);
        await a.snap({ pay: "idle" });
      }}
    >
      {(s) => (
        <Phone width={300} frame="pro" time="12:41" className="fx-phone">
          <div className="fx-screen">
            <Brand>
              <em>Collection</em>
            </Brand>
            <Shots on={0} />
            <div className="fx-button fx-button--slim" data-paid={s.pay === "paid" || undefined} style={s.pay === "idle" ? { background: shop.colour } : undefined}>
              {s.pay === "paid" ? "Paid" : `Pay ${order.lines[0].price}`}
            </div>
          </div>
        </Phone>
      )}
    </FauxStage>
  );
}
