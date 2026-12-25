import { L } from "@/components/l";
import { ShopItem } from "@/components/shop-item";
import { SectionHead, deepSection, wrap } from "@/components/site-frame";
import type { ItemName } from "@/lib/items";
import "./use-cases.css";

/* DRAFT Chinese, as on the home page: formal written Chinese, to be checked before launch. */

const cases: { key: string; thing: ItemName; titleEn: string; titleZh: string; bodyEn: string; bodyZh: string }[] = [
  {
    key: "queue",
    thing: "bag",
    titleEn: "Let customers order ahead.",
    titleZh: "讓顧客預先下單。",
    bodyEn:
      "Customers order and pay on your page before they arrive, then collect when the order is ready. Nobody has to write it down at the counter.",
    bodyZh: "顧客到店前已在你的網頁下單及付款，準備好後到店領取，職員無需在櫃檯抄寫訂單。",
  },
  {
    key: "table",
    thing: "cloche",
    titleEn: "Let guests order from their table.",
    titleZh: "讓客人在餐桌點餐。",
    bodyEn:
      "Each table has its own card. Guests order when they are ready, then pay on the phone or at the counter, as you set. Your staff can look after the room instead of taking orders.",
    bodyZh: "每張餐桌各有一張卡。客人準備好便以手機點餐，並按你的設定用手機付款或到櫃檯付款。職員可專心招呼客人，無需逐桌抄寫訂單。",
  },
];

export function UseCases() {
  return (
    <section id="uses" className={deepSection}>
      <div className={wrap}>
        <SectionHead
          title={<L en="Customers place the order themselves" zh="由顧客自行下單" />}
        >
          <p className="m-0">
            <L
              en="Your staff can spend their time on the food, and on the people in front of them. Payments online go through Stripe, straight to your own Stripe account."
              zh="職員可把時間留給食物和眼前的顧客。網上付款則經 Stripe 直接存入你自己的 Stripe 帳戶。"
            />
          </p>
        </SectionHead>
        <ul className="m-0 mt-12 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2">
          {cases.map((item, i) => (
            <li key={item.key} className="card use reveal m-0" style={{ ["--d" as string]: i }}>
              <div>
                <h3 className="m-0 text-2xl font-semibold leading-tight tracking-[-0.02em]">
                  <L en={item.titleEn} zh={item.titleZh} />
                </h3>
                <p className="mb-0 mt-3 text-base leading-relaxed text-ink-soft">
                  <L en={item.bodyEn} zh={item.bodyZh} />
                </p>
              </div>
              <ShopItem name={item.thing} sizes="11rem" lazy />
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
