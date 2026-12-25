import { Clock, QrCode, type LucideIcon } from "lucide-react";
import { L } from "@/components/l";
import { SectionHead, deepSection, wrap } from "@/components/site-frame";

/* DRAFT Chinese, as on the home page: formal written Chinese, to be checked before launch. */

const cases: { key: string; icon: LucideIcon; titleEn: string; titleZh: string; bodyEn: string; bodyZh: string }[] = [
  {
    key: "queue",
    icon: Clock,
    titleEn: "Let your customers skip the queue and order ahead.",
    titleZh: "讓顧客無須排隊，預先下單。",
    bodyEn:
      "Customers order and pay on your page before they arrive, then collect when the order is ready. Your team spends less time taking orders at the counter and more time on the food.",
    bodyZh: "顧客到店前已在你的網頁下單及付款，準備好後到店領取。你的團隊少花時間在櫃檯接單，多些時間專注食物。",
  },
  {
    key: "table",
    icon: QrCode,
    titleEn: "Let your customers order from the QR code on their table, without waiting.",
    titleZh: "讓顧客掃描餐桌上的二維碼點餐，無須等候。",
    bodyEn:
      "Each table has its own QR code. Customers order on their phones when they are ready, and pay by card on the phone or at the counter, as you set. Your staff can look after the room instead of taking orders.",
    bodyZh: "每張餐桌各有二維碼。顧客準備好便以手機點餐，並按你的設定以手機用銀行卡付款，或到櫃檯付款。員工可專心招呼客人，無需逐桌落單。",
  },
];

export function UseCases() {
  return (
    <section id="uses" className={deepSection}>
      <div className={wrap}>
        <SectionHead
          eyebrow={<L en="Use cases" zh="使用方式" />}
          title={<L en="Dan saves you time, so you can run your business" zh="Dan 為你節省時間，讓你專心經營" />}
        >
          <p className="m-0">
            <L
              en="Dan takes the order, so the shop can spend its time on the food and the customers in front of it. Payments online go through Stripe, straight to the shop's own Stripe account."
              zh="Dan 處理點餐，讓店舖把時間留給食物和眼前的顧客。網上付款則經 Stripe 直接存入店舖自己的 Stripe 帳戶。"
            />
          </p>
        </SectionHead>
        <ul className="m-0 mt-12 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2">
          {cases.map((item, i) => (
            <li key={item.key} className="card reveal m-0 flex h-full flex-col p-7 sm:p-9" style={{ ["--d" as string]: i }}>
              <span aria-hidden className="tile">
                <item.icon strokeWidth={1.75} />
              </span>
              <h3 className="m-0 mt-6 text-2xl font-semibold leading-tight tracking-[-0.02em]">
                <L en={item.titleEn} zh={item.titleZh} />
              </h3>
              <p className="mb-0 mt-3 text-base leading-relaxed text-ink-soft">
                <L en={item.bodyEn} zh={item.bodyZh} />
              </p>
            </li>
          ))}
        </ul>
        <p className="reveal mb-0 mt-6 text-[0.9375rem] leading-relaxed text-ink-soft">
          <L
            en="A shop can take collection orders, table orders, or both at once."
            zh="店舖可接受自取訂單、堂食訂單，或同時接受兩者。"
          />
        </p>
      </div>
    </section>
  );
}
