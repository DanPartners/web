import {
  Bell,
  Languages,
  Monitor,
  Printer,
  QrCode,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { L } from "@/components/l";
import { SectionHead, deepSection, wrap } from "@/components/site-frame";
import type { FeatureSlug } from "@/lib/features";

/* DRAFT Chinese, as on the home page: formal written Chinese, to be checked before launch. */

/** `pro`: on Dan Pro only (the wiki's Plans-and-Tiers), shown with a Dan Pro badge. */
const cards: {
  key: string;
  icon: LucideIcon;
  titleEn: string;
  titleZh: string;
  bodyEn: string;
  bodyZh: string;
  pro?: boolean;
  /** Its page under /features (DAN-148). */
  slug: FeatureSlug;
}[] = [
  {
    key: "tickets",
    slug: "kitchen-printing",
    icon: Printer,
    titleEn: "Bilingual kitchen tickets",
    titleZh: "中英雙語廚房單",
    bodyEn:
      "Kitchen tickets can print in English, Chinese or both. Tickets print automatically and can be routed by station, such as kitchen or drinks.",
    bodyZh: "廚房單據可列印英文、中文或兩者。單據可自動列印，並可按工作站分發，例如廚房或飲品區。",
  },
  {
    key: "kds",
    slug: "kitchen-screens",
    icon: Monitor,
    titleEn: "Kitchen screen by station",
    titleZh: "按工作站顯示的廚房畫面",
    bodyEn:
      "Each station's screen shows its own items from every accepted order. A ticket turns red once it has waited longer than you set, and the order is ready when every station is done.",
    bodyZh: "每個工作站的畫面只顯示該站負責的項目。單據等候超過你設定的時間便會轉為紅色；各工作站完成後，訂單即標示為可取。",
    pro: true,
  },
  {
    key: "table-qr",
    slug: "table-ordering",
    icon: QrCode,
    titleEn: "Table QR with secure sessions",
    titleZh: "餐桌二維碼及安全時段",
    bodyEn:
      "Each table's QR opens a session for that seating. Guests order together on their phones, with one shared basket and bill. A new key stops old links and screenshots, and phones at the table must scan the card again. The printed card, and a photo of it, keep working. Closing the table ends its shared basket.",
    bodyZh:
      "每張餐桌的二維碼會為該次入座開啟時段。客人可各自以手機一同下單，共用一個購物籃及賬單。更換密鑰後，舊連結及截圖即告失效，桌上的手機須重新掃描餐桌卡。印好的卡及其照片仍可使用。結束該桌後，共用購物籃亦會關閉。",
  },
  {
    key: "new-orders",
    slug: "ways-to-pay",
    icon: ShieldCheck,
    titleEn: "New orders",
    titleZh: "新單",
    bodyEn:
      "A card order is paid when the customer orders, and arrives on the board in New, marked Paid. If the shop cannot take it, Reject asks Stripe to refund the customer in full. The refund can take a few days to reach the card. If it fails, the shop must make it in Stripe.",
    bodyZh:
      "以銀行卡付款的訂單在顧客下單時已經付款，並會出現在訂單板的「新單」，標示為「已付款」。若店舖無法接單，可按「拒絕」，Dan 會要求 Stripe 向顧客全數退款。退款或需數天才會退回銀行卡。如退款失敗，店舖須自行在 Stripe 退款。",
  },
  {
    key: "call",
    slug: "table-calls",
    icon: Bell,
    titleEn: "Call staff from the phone",
    titleZh: "以手機召喚職員",
    bodyEn:
      "Guests at a table can call staff from their phone for water, cutlery, napkins, someone to come over or the bill. Staff see the call on the floor plan, with a sound.",
    bodyZh: "餐桌上的客人可用手機召喚職員，要求清水、餐具、餐巾、職員到場或結賬。職員會在枱位圖上看到召喚，並聽到提示聲。",
    pro: true,
  },
  {
    key: "translate",
    slug: "menu-languages",
    icon: Languages,
    titleEn: "Menu in the customer's language",
    titleZh: "以顧客的語言顯示餐牌",
    bodyEn:
      "Guests can read the menu's names in up to ten more languages, such as Simplified Chinese, Japanese and Spanish. Dan translates them when you send us your menu, and you check and publish them. Your English and Chinese names stay as they are.",
    bodyZh: "客人可以另外最多十種語言閱讀餐牌名稱，例如簡體中文、日文及西班牙文。你把餐牌交給我們時，Dan 會代為翻譯，由你核對後發布。店舖原有的英文及中文名稱維持不變。",
    pro: true,
  },
];

/**
 * Compact selling points for eat-in rooms and busy counters.
 */
export function EatIn() {
  return (
    <section id="eat-in" className={deepSection} aria-labelledby="eat-in-title">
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

        <ul className="m-0 mt-10 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, i) => (
            <li
              key={card.key}
              className="card reveal m-0 flex h-full flex-col p-4 sm:p-5"
              style={{ ["--d" as string]: i % 3 }}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <span aria-hidden className="tile tile--sm">
                  <card.icon strokeWidth={1.75} />
                </span>
                {card.pro ? (
                  <span className="plan-badge">
                    <L en="Dan Pro" zh="Dan Pro" />
                  </span>
                ) : null}
              </div>
              <h3 className="m-0 mt-3 text-base font-semibold leading-snug tracking-[-0.01em]">
                <Link className="feature-title-link" href={`/features/${card.slug}`}>
                  <L en={card.titleEn} zh={card.titleZh} />
                </Link>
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
