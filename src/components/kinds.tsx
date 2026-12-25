import { L, Other } from "@/components/l";
import { ShopItem } from "@/components/shop-item";
import { TradeLink } from "@/components/trade-items";
import type { BusinessCopy } from "@/lib/your-business";
import "./bay.css";
import "./kinds.css";

/**
 * One bay for each kind of shop, side by side across the page: the thing of
 * that trade, the name on a tag, and its own page behind it (DAN-287). On a
 * page change the thing travels from its bay to the top of that page, or back.
 */
export function Kinds({ list }: { list: readonly BusinessCopy[] }) {
  return (
    <ul className="kinds">
      {list.map((business) => (
        <li key={business.slug} data-lead={business.lead || undefined}>
          <TradeLink slug={business.slug} className={`bay-${business.bay}`} items={<TradeItems business={business} sizes={business.lead ? "(min-width: 64rem) 16rem, 45vw" : "(min-width: 64rem) 14rem, 38vw"} lazy />}>
            <span className="kinds__tag">
              <b>
                <L en={business.nameEn} zh={business.nameZh} />
              </b>
              <Other en={business.nameEn} zh={business.nameZh} />
              {business.lead ? (
                <span className="kinds__lead">
                  <L en="First to open" zh="率先開放" />
                </span>
              ) : null}
            </span>
          </TradeLink>
        </li>
      ))}
    </ul>
  );
}

/** The thing of a trade. Takeaways, the first to open, have a second: the moped of the shop's own driver. */
export function TradeItems({ business, sizes, lazy = false }: { business: BusinessCopy; sizes: string; lazy?: boolean }) {
  return (
    <>
      <ShopItem name={business.item} sizes={sizes} lazy={lazy} />
      {business.lead ? <ShopItem name="moped" sizes={sizes} lazy={lazy} /> : null}
    </>
  );
}
