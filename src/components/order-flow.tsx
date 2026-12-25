import type { ReactNode } from "react";
import { L } from "@/components/l";
import { SectionHead, section, wrap } from "@/components/site-frame";

/* DRAFT Chinese, as on the home page: formal written Chinese, to be checked before launch. */

const dashboardName = "online.dan.partners | 網上單拍檔";

const steps: { key: string; title: ReactNode; body: ReactNode }[] = [
  {
    key: "scan",
    title: <L en="Scan or open the page" zh="掃描或開啟網頁" />,
    body: (
      <L
        en="The customer scans your QR code, or opens your page, such as order.dan.partners/yourshop. It opens in the phone's browser, with no app and no account."
        zh="顧客掃描你的二維碼，或開啟你的點餐網頁，例如 order.dan.partners/yourshop。網頁在手機瀏覽器開啟，無需應用程式，亦無需開立帳戶。"
      />
    ),
  },
  {
    key: "order",
    title: <L en="Order from the menu" zh="從餐牌下單" />,
    body: (
      <L
        en="They choose from your menu. Each item shows its options, the allergens you have listed, and its picture if you have added one."
        zh="顧客從你的餐牌選擇。每個項目均列出選項及你填寫的致敏原；已加入圖片的項目，會附上圖片。"
      />
    ),
  },
  {
    key: "pay",
    title: <L en="Pay in 3 short steps" zh="分 3 個簡短步驟付款" />,
    body: (
      <L
        en="They check the order, choose one of the ways to pay you offer, then pay. Card payments go through Stripe to your own Stripe account. Dan does not hold the money."
        zh="顧客依次核對訂單、選擇你提供的付款方式，然後付款。銀行卡付款經 Stripe 存入你自己的 Stripe 帳戶，Dan 不代管款項。"
      />
    ),
  },
  {
    key: "board",
    title: <L en="The order reaches your shop" zh="訂單送到店舖" />,
    body: (
      <L
        en="It arrives on your tablet or phone, and your team takes it from there."
        zh="訂單送到你的平板電腦或手機，其後由你的團隊接手。"
      />
    ),
  },
];

/** The four steps in full, on /how-it-works. The home page names them under its demo (src/lib/shop-picker.ts). */
export function OrderFlow() {
  return (
    <section id="how" className={section}>
      <div className={wrap}>
        <SectionHead title={<L en="The order, step by step" zh="訂單的每一步" />} />

        <ol className="m-0 mt-12 grid list-none grid-cols-1 gap-x-10 gap-y-10 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.key} className="reveal m-0 border-t border-edge pt-6" style={{ ["--d" as string]: i }}>
              <span aria-hidden className="block text-[2.5rem] font-semibold leading-none tracking-[-0.04em] text-seal">
                {i + 1}
              </span>
              <h3 className="m-0 mt-4 text-xl font-semibold leading-tight tracking-[-0.015em]">{step.title}</h3>
              <p className="mb-0 mt-2 text-base leading-relaxed text-ink-soft">{step.body}</p>
            </li>
          ))}
        </ol>

        <p className="reveal mb-0 mt-12 max-w-3xl text-[0.9375rem] leading-relaxed text-ink-soft">
          <L
            en={`Your orders board is at ${dashboardName}, and it needs the internet. If no dashboard is open for 5 minutes, Dan closes the shop to new orders. Orders can still arrive in those 5 minutes.`}
            zh={`你的訂單板網址為 ${dashboardName}，使用時需要網絡連接。如連續 5 分鐘沒有開啟管理介面，Dan 會暫停店舖接收新訂單。在這 5 分鐘內仍可能收到訂單。`}
          />
        </p>
      </div>
    </section>
  );
}
