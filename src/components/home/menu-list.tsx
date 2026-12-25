import { ArrowRight, Scissors } from "lucide-react";
import Link from "next/link";
import { IntentLink } from "@/components/intent-link";
import { L, Other } from "@/components/l";
import { ShopItem } from "@/components/shop-item";
import { wrap } from "@/components/site-frame";
import { featureBySlug, featureGroups, type Feature } from "@/lib/features";
import { formatGbp, pricingCopy, type PublicPricing } from "@/lib/pricing";

/** Every feature, in the three groups of the Features page, numbered through as a takeaway numbers its menu. */
const panels = (() => {
  let number = 0;
  return featureGroups.map((group) => ({
    ...group,
    rows: [group.lead, ...group.rest]
      .map((slug) => featureBySlug(slug))
      .filter((feature): feature is Feature => Boolean(feature))
      .map((feature) => ({ feature, number: ++number })),
  }));
})();

/**
 * What Dan does, as a folded takeaway menu (DAN-287): a number, the name in both
 * languages, dots, and what it costs. Each line opens its own page. The launch
 * offer is the coupon at its foot, and goes when the offer does (pricing.ts).
 *
 * With a mouse the pointer is a red pencil, and the line it is on has its number
 * ringed, as on the menu that a household keeps by the phone. So has a line that
 * the keyboard is on, or that a finger presses.
 */
export function MenuList({ pricing }: { pricing: PublicPricing }) {
  const free = formatGbp(pricing.freeMonthlyPence);
  const copy = pricingCopy(pricing);
  return (
    <section id="features" className="carte">
      <div className={wrap}>
        <div className="carte__head">
          <h2 className="big">
            <L en="Dan's menu." zh="Dan 的餐牌" />
          </h2>
          <div>
            <p>
              <L
                en={`Everything marked ${free} is in Dan Basic. Dan Pro is a paid plan that adds more, and it is on the way.`}
                zh={`標示 ${free} 的功能均包括在 Dan Basic 內。Dan Pro 是功能更多的付費計劃，即將推出。`}
              />
            </p>
            <Link className="btn btn-ink" href="/features" transitionTypes={["deeper"]}>
              <L en="See all features" zh="查看所有功能" />
              <ArrowRight aria-hidden strokeWidth={2} />
            </Link>
          </div>
        </div>
        <div className="leaflet">
          <div className="leaflet__panels">
            {panels.map((panel) => (
              <div key={panel.key} className="leaflet__panel">
                <h3>
                  <L en={panel.nameEn} zh={panel.nameZh} /> <Other en={panel.nameEn} zh={panel.nameZh} />
                </h3>
                <ol start={panel.rows[0].number}>
                  {panel.rows.map(({ feature, number }) => (
                    <li key={feature.slug}>
                      <IntentLink href={`/features/${feature.slug}`}>
                        <span className="leaflet__no">
                          {number}
                          <svg aria-hidden viewBox="0 0 44 36">
                            <path pathLength={1} d="M31 5.5C22 1.5 7 4 3.6 14.5 0 26 12 33.5 24 32.4 36 31.3 42.6 23 40 14 37.4 5.6 26 1.6 14.5 5.2" />
                          </svg>
                        </span>
                        <span className="leaflet__name">
                          <L en={feature.nameEn} zh={feature.nameZh} />
                          <Other en={feature.nameEn} zh={feature.nameZh} />
                        </span>
                        <span className="leaflet__price">{feature.plan === "pro" ? "Dan Pro" : free}</span>
                      </IntentLink>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          {copy.feePromoLineEn ? (
            <div className="coupon">
              <Scissors aria-hidden strokeWidth={1.75} />
              <p className="coupon__line">
                <L en={copy.feePromoLineEn} zh={copy.feePromoLineZh} />
              </p>
              <p className="coupon__terms">
                <L en={copy.feePromoTermsEn} zh={copy.feePromoTermsZh} />
              </p>
            </div>
          ) : null}
          <ShopItem name="order-pad" className="leaflet__pad" sizes="(min-width: 64rem) 21rem, 60vw" lazy />
        </div>
      </div>
    </section>
  );
}
