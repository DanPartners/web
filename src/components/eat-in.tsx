import {
  Bell,
  Languages,
  Monitor,
  Printer,
  QrCode,
  ShieldCheck,
  Split,
  type LucideIcon,
} from "lucide-react";
import { L } from "@/components/l";
import { SectionHead, section, wrap } from "@/components/site-frame";

/* DRAFT Chinese, as on the home page: formal written Chinese, to be checked before launch. */

const cards: { key: string; icon: LucideIcon; titleEn: string; titleZh: string; bodyEn: string; bodyZh: string }[] = [
  {
    key: "tickets",
    icon: Printer,
    titleEn: "Bilingual kitchen tickets",
    titleZh: "中英雙語廚房單",
    bodyEn:
      "Every kitchen ticket shows English and Chinese. Tickets print automatically and can be routed by station, such as kitchen or drinks.",
    bodyZh: "每張廚房單同時顯示英文及中文。單據可自動列印，並可按工作站分發，例如廚房或飲品區。",
  },
  {
    key: "kds",
    icon: Monitor,
    titleEn: "Kitchen screen by station",
    titleZh: "按工作站顯示的廚房畫面",
    bodyEn: "Each station has its own screen. The colour changes as an order waits, so delays stand out.",
    bodyZh: "每個工作站各有畫面。訂單等候愈久，顏色會改變，延誤一目了然。",
  },
  {
    key: "table-qr",
    icon: QrCode,
    titleEn: "Table QR with secure sessions",
    titleZh: "餐桌二維碼及安全時段",
    bodyEn:
      "Each table's QR opens a session for that seating. Guests order together on their phones, with one shared basket and bill. When the shop resets the QR, old photos of it stop working.",
    bodyZh:
      "每張餐桌的二維碼會為該次入座開啟時段。客人可各自以手機一同下單，共用一個購物籃及賬單。店舖重設二維碼後，舊有照片即失效。",
  },
  {
    key: "approval",
    icon: ShieldCheck,
    titleEn: "Order approval",
    titleZh: "訂單審批",
    bodyEn:
      "Send orders straight to the kitchen, check them first, or only check orders above an amount you set.",
    bodyZh: "可將訂單直接送往廚房、先經職員核對，或僅審批超過你設定金額的訂單。",
  },
  {
    key: "call",
    icon: Bell,
    titleEn: "Call staff from the phone",
    titleZh: "以手機召喚職員",
    bodyEn: "Guests can call staff and ask for the bill from their phone, without waiting to catch someone's eye.",
    bodyZh: "客人可在手機召喚職員及要求結賬，無需等候職員經過。",
  },
  {
    key: "split",
    icon: Split,
    titleEn: "Split the bill",
    titleZh: "分賬",
    bodyEn: "Split the bill by item or by amount, at the table, before paying.",
    bodyZh: "可按項目或按金額分賬，於餐桌結賬前完成。",
  },
  {
    key: "translate",
    icon: Languages,
    titleEn: "Menu in the customer's language",
    titleZh: "以顧客的語言顯示餐牌",
    bodyEn:
      "Visitors can see an auto-translated menu. The shop keeps its own English and Chinese names on the items.",
    bodyZh: "訪客可查看自動翻譯的餐牌。店舖仍保留項目本身的英文及中文名稱。",
  },
];

/**
 * Compact selling points for eat-in rooms and busy counters.
 */
export function EatIn() {
  return (
    <section id="eat-in" className={`border-t border-line ${section}`} aria-labelledby="eat-in-title">
      <div className={wrap}>
        <SectionHead
          eyebrow={<L en="Eat-in and counters" zh="堂食及櫃檯" />}
          title={
            <span id="eat-in-title">
              <L en="For eat-in and busy counters" zh="為堂食及繁忙櫃檯而設" />
            </span>
          }
        >
          <p className="m-0">
            <L
              en="Tools for the room and the pass: tickets, screens, table QR and the bill, without replacing the till you already use."
              zh="為廳面及出餐口而設：廚房單、畫面、餐桌二維碼及結賬，並不會取代你現有的收銀機。"
            />
          </p>
        </SectionHead>

        <ul className="m-0 mt-10 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {cards.map((card, i) => (
            <li
              key={card.key}
              className="card reveal m-0 flex h-full flex-col p-4 sm:p-5"
              style={{ ["--d" as string]: i % 4 }}
            >
              <span aria-hidden className="tile tile--sm">
                <card.icon strokeWidth={1.75} />
              </span>
              <h3 className="m-0 mt-3 text-base font-semibold leading-snug tracking-[-0.01em]">
                <L en={card.titleEn} zh={card.titleZh} />
              </h3>
              <p className="mb-0 mt-1.5 text-[0.875rem] leading-relaxed text-ink-soft">
                <L en={card.bodyEn} zh={card.bodyZh} />
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
