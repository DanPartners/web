import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { IntentLink } from "@/components/intent-link";
import { L, Other } from "@/components/l";
import { ShopItem } from "@/components/shop-item";
import { featureBySlug, featureGroups } from "@/lib/features";
import { businesses } from "@/lib/your-business";
import "./kinds.css";
import "./header-panels.css";

/** Under Features: the three groups of the Features page, with the first four of each. */
export function FeaturesPanel() {
  return (
    <div className="panel-features">
      {featureGroups.map((group) => (
        <div key={group.key} data-reveal>
          <Link className="panel-features__group" href={`/features#${group.key}`} transitionTypes={["deeper"]}>
            <L en={group.nameEn} zh={group.nameZh} />
          </Link>
          <ul>
            {[group.lead, ...group.rest]
              .slice(0, 4)
              .map((slug) => featureBySlug(slug))
              .map((feature) =>
                feature ? (
                  <li key={feature.slug}>
                    <IntentLink href={`/features/${feature.slug}`}>
                      <L en={feature.nameEn} zh={feature.nameZh} />
                    </IntentLink>
                  </li>
                ) : null,
              )}
          </ul>
        </div>
      ))}
      <Link className="panel-features__all" href="/features" transitionTypes={["deeper"]} data-reveal>
        <L en="See all features" zh="查看所有功能" />
        <ArrowRight aria-hidden strokeWidth={2} />
      </Link>
    </div>
  );
}

/** Under Your business: a small bay for each kind of shop, with the thing of that trade. */
export function BusinessPanel() {
  return (
    <ul className="panel-trades">
      {businesses.map((business) => (
        <li key={business.slug} data-reveal>
          <IntentLink href={`/${business.slug}`}>
            <span className={`panel-trades__bay bay-${business.bay}`}>
              <ShopItem name={business.item} sizes="5rem" />
            </span>
            <b>
              <L en={business.nameEn} zh={business.nameZh} />
            </b>
            <Other en={business.nameEn} zh={business.nameZh} />
          </IntentLink>
        </li>
      ))}
    </ul>
  );
}
