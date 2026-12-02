import { CreditCard, LayoutDashboard, QrCode, UtensilsCrossed, type LucideIcon } from "lucide-react";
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
        en="The customer scans the shop's QR code, or opens the shop's own page at an address such as yourshop.dan.partners. It opens in the phone's browser, and there is no account to create."
        zh="顧客掃描店舖的二維碼，或開啟店舖自己的網頁，網址例如 yourshop.dan.partners。網頁在手機瀏覽器開啟，無需開立帳戶。"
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
        zh="自取訂單以店舖提供的方式，在同一頁面付款。信用卡付款經 Stripe Connect 記入店舖自己的 Stripe 帳戶，Dan 不代管款項。"
      />
    ),
  },
  {
    key: "board",
    icon: LayoutDashboard,
    title: <L en="It reaches the orders board" zh="訂單送達訂單板" />,
    body: (
      <L
        en="The order arrives on the orders board, and that is where Dan's work ends. The board opens in a browser, so there is nothing to install. Dan does not replace the till: a shop that keeps its own can key the order in."
        zh="訂單送達訂單板，Dan 的工作即告完成。訂單板在瀏覽器中開啟，無需安裝任何設備。Dan 不會取代收銀機：保留現有收銀機的店舖可把訂單輸入該收銀機。"
      />
    ),
  },
];

export function OrderFlow() {
  return (
    <section id="how" className={`border-y border-line bg-paper-deep ${section}`}>
      <div className={wrap}>
        <SectionHead eyebrow={<L en="How it works" zh="運作方式" />} title={<L en="From the phone to the shop" zh="由手機到店舖" />} />

        <ol className="m-0 mt-12 grid list-none grid-cols-1 gap-x-10 gap-y-10 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.key} className="reveal m-0 border-t border-line-strong pt-6" style={{ ["--d" as string]: i }}>
              <div className="flex items-center gap-4">
                <span aria-hidden className="tile">
                  <step.icon strokeWidth={1.75} />
                </span>
                <span className="text-sm font-semibold tabular-nums text-ink-soft">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="m-0 mt-5 text-xl font-semibold leading-tight tracking-[-0.015em]">{step.title}</h3>
              <p className="mb-0 mt-2 text-base leading-relaxed text-ink-soft">{step.body}</p>
            </li>
          ))}
        </ol>

        <p className="reveal mb-0 mt-12 max-w-3xl text-[0.9375rem] leading-relaxed text-ink-soft">
          <L
            en={`You open the orders board at ${dashboardName}. The shop needs its internet connection. Dan does not keep taking orders when that connection, or the Dan cloud, is unavailable.`}
            zh={`訂單板網址為 ${dashboardName}。店舖需要自己的網絡連接。網絡或 Dan 雲端未能使用時，Dan 不能繼續接收新訂單。`}
          />
        </p>
      </div>
    </section>
  );
}
