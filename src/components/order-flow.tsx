import { ArrowRight, CreditCard, LayoutDashboard, QrCode, UtensilsCrossed, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { L } from "@/components/l";
import { SectionHead, section, wrap } from "@/components/site-frame";

/* DRAFT Chinese, as on the home page: formal written Chinese, to be checked before launch. */

const dashboardName = "online.dan.partners | 網上單拍檔";

const steps: { key: string; icon: LucideIcon; title: ReactNode; body: ReactNode }[] = [
  {
    key: "scan",
    icon: QrCode,
    title: <L en="Scan or open the page" zh="掃描或開啟網頁" />,
    body: (
      <L
        en="The customer scans the shop's QR code, or opens the shop's own page at an address such as order.dan.partners/yourshop. It opens in the phone's browser, and there is no account to create."
        zh="顧客掃描店舖的二維碼，或開啟店舖自己的網頁，網址例如 order.dan.partners/yourshop。網頁在手機瀏覽器開啟，無需開立帳戶。"
      />
    ),
  },
  {
    key: "order",
    icon: UtensilsCrossed,
    title: <L en="Order from the menu" zh="從餐牌下單" />,
    body: (
      <L
        en="They choose from the shop's menu, with a photograph of each item, its options and its allergens."
        zh="顧客從店舖的餐牌選擇食品，每項均附照片、選項及致敏原資料。"
      />
    ),
  },
  {
    key: "pay",
    icon: CreditCard,
    title: <L en="Pay on the same page" zh="在同一頁面付款" />,
    body: (
      <L
        en="On a collection order, they pay on the same page, in a way the shop offers. Card payments go through Stripe Connect to the shop's own Stripe account, and Dan does not hold the money."
        zh="自取訂單以店舖提供的方式，在同一頁面付款。銀行卡付款經 Stripe Connect 記入店舖自己的 Stripe 帳戶，Dan 不代管款項。"
      />
    ),
  },
  {
    key: "board",
    icon: LayoutDashboard,
    title: <L en="Sent to the shop's tablet or phone" zh="送到店舖的平板電腦或手機" />,
    body: (
      <L
        en="The customer's order is sent to the shop's tablet or phone, and that is where Dan's job ends."
        zh="客人的訂單送到店舖的平板電腦或手機，Dan 的工作即告完成。"
      />
    ),
  },
];

/**
 * The four steps. `summary` (the home page, DAN-151) shows each step's title
 * only and links to /how-it-works, which shows them in full.
 */
export function OrderFlow({ summary = false }: { summary?: boolean }) {
  return (
    <section id="how" className={`border-y border-line bg-paper-deep ${section}`}>
      <div className={wrap}>
        <SectionHead eyebrow={<L en="How it works" zh="運作方式" />} title={<L en="From the phone to the shop" zh="由手機到店舖" />}>
          {summary ? (
            <p className="m-0">
              <L
                en="A shop can take collection orders, table orders, or both at once."
                zh="店舖可接受自取訂單、堂食訂單，或同時接受兩者。"
              />
            </p>
          ) : null}
        </SectionHead>

        <ol
          className={`m-0 grid list-none p-0 sm:grid-cols-2 lg:grid-cols-4 ${summary ? "mt-10 grid-cols-2 gap-x-6 gap-y-8 sm:gap-x-10" : "mt-12 grid-cols-1 gap-x-10 gap-y-10"}`}
        >
          {steps.map((step, i) => (
            <li key={step.key} className="reveal m-0 border-t border-line-strong pt-6" style={{ ["--d" as string]: i }}>
              <div className="flex items-center gap-4">
                <span aria-hidden className="tile">
                  <step.icon strokeWidth={1.75} />
                </span>
                <span className="text-sm font-semibold tabular-nums text-ink-soft">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="m-0 mt-5 text-xl font-semibold leading-tight tracking-[-0.015em]">{step.title}</h3>
              {summary ? null : <p className="mb-0 mt-2 text-base leading-relaxed text-ink-soft">{step.body}</p>}
            </li>
          ))}
        </ol>

        {summary ? (
          <div className="reveal mt-12">
            <Link className="btn btn-line" href="/how-it-works">
              <L en="How it works in full" zh="了解完整運作方式" />
              <ArrowRight aria-hidden strokeWidth={2} />
            </Link>
          </div>
        ) : (
          <p className="reveal mb-0 mt-12 max-w-3xl text-[0.9375rem] leading-relaxed text-ink-soft">
            <L
              en={`You open the orders board at ${dashboardName}. The shop needs its internet connection. Dan does not keep taking orders when that connection, or the Dan cloud, is unavailable.`}
              zh={`訂單板網址為 ${dashboardName}。店舖需要自己的網絡連接。網絡或 Dan 雲端未能使用時，Dan 不能繼續接收新訂單。`}
            />
          </p>
        )}
      </div>
    </section>
  );
}
