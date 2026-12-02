import { Bike, QrCode, ShoppingBag, type LucideIcon } from "lucide-react";
import { L } from "@/components/l";
import { SectionHead, section, wrap } from "@/components/site-frame";

/* DRAFT Chinese, as on the home page: formal written Chinese, to be checked before launch. */

const cases: { key: string; icon: LucideIcon; titleEn: string; titleZh: string; bodyEn: string; bodyZh: string }[] = [
  {
    key: "queue",
    icon: ShoppingBag,
    titleEn: "Skip the queue",
    titleZh: "無須排隊",
    bodyEn: "Customers order ahead on the shop's page and collect when it is ready. They do not wait at the counter to place the order.",
    bodyZh: "顧客可在店舖網頁預先下單，食品準備好後到店領取，無需在櫃檯等候下單。",
  },
  {
    key: "table",
    icon: QrCode,
    titleEn: "Order at the table",
    titleZh: "堂食點餐",
    bodyEn: "Each table has its own QR code. Customers scan it and order on their phones. They pay afterwards, in person or by card, as the shop sets. The order reaches the same orders board.",
    bodyZh: "每張餐桌各有二維碼。顧客掃描後以手機下單，並按店舖的設定於餐後到店付款或以信用卡付款。訂單送達同一塊訂單板。",
  },
  {
    key: "page",
    icon: Bike,
    titleEn: "The shop's own page",
    titleZh: "店舖自己的網頁",
    bodyEn:
      "Customers order for collection from the shop's page, at an address such as yourshop.dan.partners. Delivery by the shop's own driver can be turned on, with a fee and a minimum the shop sets. Dan does not book a courier.",
    bodyZh: "顧客經店舖自己的網頁下單自取，網址例如 yourshop.dan.partners。由店舖自己的司機外送可另行開啟，費用及最低消費由店舖設定。Dan 不代訂速遞。",
  },
];

export function UseCases() {
  return (
    <section id="uses" className={`border-t border-line bg-card ${section}`}>
      <div className={wrap}>
        <SectionHead eyebrow={<L en="Use cases" zh="使用方式" />} title={<L en="Ways a shop can take the order" zh="店舖接收訂單的方式" />}>
          <p className="m-0">
            <L
              en="A shop chooses collection or table service, not both. Delivery by the shop's own driver is a separate switch."
              zh="一間店舖須選擇自取或堂食，不能兩者並用。由店舖自己的司機外送是另一項開關。"
            />
          </p>
        </SectionHead>
        <ul className="m-0 mt-12 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-3">
          {cases.map((item, i) => (
            <li key={item.key} className="card reveal m-0 flex h-full flex-col p-6 sm:p-7" style={{ ["--d" as string]: i }}>
              <span aria-hidden className="tile">
                <item.icon strokeWidth={1.75} />
              </span>
              <h3 className="m-0 mt-5 text-xl font-semibold leading-tight tracking-[-0.015em]">
                <L en={item.titleEn} zh={item.titleZh} />
              </h3>
              <p className="mb-0 mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
                <L en={item.bodyEn} zh={item.bodyZh} />
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
