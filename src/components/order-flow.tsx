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
        en="They choose from the shop's menu, with a picture of each item where the shop has added one, its options, and the allergens the shop has listed."
        zh="顧客從店舖的餐牌選擇項目。餐牌列出選項及店舖所列的致敏原；店舖已加入圖片的項目，會附上圖片。"
      />
    ),
  },
  {
    key: "pay",
    icon: CreditCard,
    title: <L en="Pay in three short steps" zh="分三個簡短步驟付款" />,
    body: (
      <L
        en="They check the order, choose a way to pay that the shop offers, then pay. Card payments go through Stripe Connect to the shop's own Stripe account, and Dan does not hold the money."
        zh="顧客依次核對訂單、選擇店舖提供的付款方式，然後付款。銀行卡付款經 Stripe Connect 記入店舖自己的 Stripe 帳戶，Dan 不代管款項。"
      />
    ),
  },
  {
    key: "board",
    icon: LayoutDashboard,
    title: <L en="Sent to the shop's tablet or phone" zh="送到店舖的平板電腦或手機" />,
    body: (
      <L
        en="The customer's order is sent to the shop's tablet or phone. Making it, handing it over and looking after the customer are the shop's own work."
        zh="客人的訂單送到店舖的平板電腦或手機。準備、交付及照顧顧客，均由店舖負責。"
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
    <section id="how" className={section}>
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
            <li key={step.key} className="reveal m-0 border-t border-edge pt-6" style={{ ["--d" as string]: i }}>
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
            <Link className="btn btn-ink" href="/how-it-works">
              <L en="How it works in full" zh="了解完整運作方式" />
              <ArrowRight aria-hidden strokeWidth={2} />
            </Link>
          </div>
        ) : (
          <p className="reveal mb-0 mt-12 max-w-3xl text-[0.9375rem] leading-relaxed text-ink-soft">
            <L
              en={`You open the orders board at ${dashboardName}. The shop needs its internet connection. If no dashboard is connected for 5 minutes, Dan closes the shop to new orders. Orders can still arrive in those 5 minutes.`}
              zh={`訂單板網址為 ${dashboardName}。店舖需要自己的網絡連接。如連續 5 分鐘沒有管理介面連線，Dan 會暫停店舖接收新訂單。在這 5 分鐘內仍可能收到訂單。`}
            />
          </p>
        )}
      </div>
    </section>
  );
}
