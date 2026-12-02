import { Cloud, Smartphone, Store } from "lucide-react";
import { L } from "./l";

function Wire() {
  return (
    <li aria-hidden className="m-0 flex list-none items-center px-0 py-1 md:px-1 md:py-0">
      <div className="wire">
        <i className="dot dot-a" />
        <i className="dot dot-b" />
      </div>
    </li>
  );
}

function Node({ title, body, children }: { title: React.ReactNode; body: React.ReactNode; children: React.ReactNode }) {
  return (
    <li className="card m-0 h-full list-none p-6">
      <span aria-hidden className="tile">
        {children}
      </span>
      <h3 className="m-0 mt-5 text-xl font-semibold leading-tight tracking-[-0.015em]">{title}</h3>
      <p className="mb-0 mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">{body}</p>
    </li>
  );
}

/** Customer, Dan, then the shop. A dot runs each way along each link. */
export function Diagram() {
  return (
    <ol className="m-0 grid list-none grid-cols-1 items-stretch p-0 md:grid-cols-[1fr_minmax(3rem,5rem)_1fr_minmax(3rem,5rem)_1fr]">
      <Node
        title={<L en="Your customer" zh="你的顧客" />}
        body={
          <L
            en="They order and pay on their phone, on the shop's page or from a QR code. They do not create an account."
            zh="顧客以手機在店舖網頁或經二維碼下單及付款，無需開立帳戶。"
          />
        }
      >
        <Smartphone strokeWidth={1.75} />
      </Node>
      <Wire />
      <Node
        title={<L en="Dan" zh="Dan" />}
        body={
          <L
            en="Dan runs the ordering page and the card payment, through Stripe Connect on the shop's own account. Dan does not hold the money."
            zh="Dan 提供下單網頁，並經 Stripe Connect 在店舖自己的帳戶收取信用卡付款。Dan 不代管款項。"
          />
        }
      >
        <Cloud strokeWidth={1.75} />
      </Node>
      <Wire />
      <Node
        title={<L en="The shop" zh="店舖" />}
        body={
          <L
            en="The order arrives on the orders board. That is where Dan's work ends. A shop that keeps a till can key the order into it."
            zh="訂單送達訂單板，Dan 的工作即告完成。保留收銀機的店舖可把訂單輸入該收銀機。"
          />
        }
      >
        <Store strokeWidth={1.75} />
      </Node>
    </ol>
  );
}
