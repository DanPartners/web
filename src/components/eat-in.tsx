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
    titleEn: "Kitchen printing",
    titleZh: "廚房列印",
    bodyEn:
      "Tickets print by themselves, in English, Chinese or both. Each printer can take the whole order, or only the categories you choose, such as drinks.",
    bodyZh: "單據自動列印，可選英文、中文或兩者。每部打印機可列印整張訂單，或只列印你選擇的類別，例如飲品。",
  },
  {
    key: "kds",
    slug: "kitchen-screens",
    icon: Monitor,
    titleEn: "Kitchen screens",
    titleZh: "廚房螢幕",
    bodyEn:
      "Each station's screen shows its own items from every order you accept. A ticket turns red once it has waited longer than you set. The order is ready when every station is done.",
    bodyZh: "每個工作站的螢幕只顯示該站負責的項目。單據等候超過你設定的時間，便會轉為紅色。各工作站完成後，訂單即標示為可取。",
    pro: true,
  },
  {
    key: "table-qr",
    slug: "table-ordering",
    icon: QrCode,
    titleEn: "Order at the table",
    titleZh: "餐桌點餐",
    bodyEn:
      "Guests scan the card on their table and order together, on one shared bill. Closing the table ends that bill. A new key stops old links and screenshots, and phones at the table must scan the card again. The printed card, and a photo of it, keep working.",
    bodyZh:
      "客人掃描餐桌上的卡，在同一張賬單上一起點餐。結束該桌後，賬單亦會關閉。更換密鑰後，舊連結及截圖即告失效，桌上的手機須重新掃描餐桌卡。印好的卡及其照片仍可使用。",
  },
  {
    key: "new-orders",
    slug: "ways-to-pay",
    icon: ShieldCheck,
    titleEn: "Orders you cannot take",
    titleZh: "無法接受的訂單",
    bodyEn:
      "An order paid by card arrives in New, marked Paid. If you cannot take it, choose Reject, and Dan asks Stripe to refund the customer in full. A refund can take a few days to reach the card. If it fails, you make it in Stripe.",
    bodyZh:
      "以銀行卡付款的訂單會出現在「新單」，並標示為「已付款」。如無法接單，可按「拒絕」，Dan 會要求 Stripe 向顧客全數退款。退款或需數天才會退回銀行卡。如退款失敗，你須自行在 Stripe 退款。",
  },
  {
    key: "call",
    slug: "table-calls",
    icon: Bell,
    titleEn: "Calls from tables",
    titleZh: "客人呼叫",
    bodyEn:
      "Guests at a table can call staff from their phone for water, cutlery, napkins, someone to come over or the bill. Staff see the call on the floor plan, with a sound.",
    bodyZh: "餐桌上的客人可用手機呼叫職員，要求清水、餐具、餐巾、職員到場或結賬。職員會在枱位圖上看到呼叫，並聽到提示聲。",
    pro: true,
  },
  {
    key: "translate",
    slug: "menu-languages",
    icon: Languages,
    titleEn: "Menu languages",
    titleZh: "餐牌語言",
    bodyEn:
      "Guests can read the menu's names in up to 10 more languages, such as Simplified Chinese, Japanese and Spanish. We translate them when you send us your menu, and you check and publish them. Your English and Chinese names stay as they are.",
    bodyZh: "客人可以另外最多 10 種語言閱讀餐牌名稱，例如簡體中文、日文及西班牙文。你把餐牌交給我們時，我們會代為翻譯，由你核對後發布。原有的英文及中文名稱維持不變。",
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
          title={
            <span id="eat-in-title">
              <L en="For eat-in and busy counters" zh="為堂食及繁忙櫃檯而設" />
            </span>
          }
        >
          <p className="m-0">
            <L
              en="For the room and the kitchen: QR cards, one shared bill, tickets and screens."
              zh="為廳面及廚房而設：二維碼卡、共用賬單、廚房單據及螢幕。"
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
                <Link className="feature-title-link" href={`/features/${card.slug}`} transitionTypes={["deeper"]}>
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
