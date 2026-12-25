import { ArrowRight } from "lucide-react";
import { FeatureTile } from "@/components/feature-icon";
import { ProBadge } from "@/components/feature-page";
import { ShotPicture } from "@/components/feature-shot";
import { IntentLink } from "@/components/intent-link";
import { L } from "@/components/l";
import { featureBySlug, type Feature, type featureGroups } from "@/lib/features";
import "./feature-list.css";

/*
 * One group on /features (DAN-223): the job's first feature with its real
 * picture, then the rest in a line each, so that a page of 22 features can be
 * read in a minute on a phone.
 */

type Group = (typeof featureGroups)[number];

const arrow = "size-4 shrink-0 text-seal transition-transform group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5";

/** The group's first feature, with its picture cut at the card's foot. */
function Lead({ feature }: { feature: Feature }) {
  return (
    <IntentLink href={`/features/${feature.slug}`} className="card group feature-lead no-underline" data-testid={`lead-${feature.slug}`}>
      <div className="px-5 pt-5 sm:px-6 sm:pt-6">
        <div className="flex items-center gap-3">
          <FeatureTile slug={feature.slug} />
          <h3 className="m-0 min-w-0 flex-1 text-xl font-semibold leading-tight tracking-[-0.015em]">
            <L en={feature.nameEn} zh={feature.nameZh} />
          </h3>
          <ArrowRight aria-hidden strokeWidth={2} className={arrow} />
        </div>
        <p className="mb-0 mt-3 max-w-[34rem] text-[0.9375rem] leading-relaxed text-ink-soft">
          <L en={feature.lineEn} zh={feature.lineZh} />
        </p>
      </div>
      {feature.shot ? (
        <div className={`feature-lead__stage feature-lead__stage--${feature.shot.kind}`}>
          <ShotPicture shot={feature.shot} />
        </div>
      ) : null}
    </IntentLink>
  );
}

function Rows({ features }: { features: Feature[] }) {
  return (
    <ul className="m-0 list-none p-0">
      {features.map((feature) => (
        <li key={feature.slug} className="feature-row m-0">
          <IntentLink href={`/features/${feature.slug}`} className="feature-row__link group no-underline">
            <FeatureTile slug={feature.slug} small />
            <span className="min-w-0 flex-1">
              <span className="block font-semibold leading-snug tracking-[-0.01em]">
                <L en={feature.nameEn} zh={feature.nameZh} />
              </span>
              <span className="block text-[0.875rem] leading-snug text-ink-soft">
                <L en={feature.briefEn} zh={feature.briefZh} />
              </span>
            </span>
            <ArrowRight aria-hidden strokeWidth={2} className={arrow} />
          </IntentLink>
        </li>
      ))}
    </ul>
  );
}

export function FeatureGroupList({ group }: { group: Group }) {
  const lead = featureBySlug(group.lead);
  const rest = group.rest.map((slug) => featureBySlug(slug)).filter((feature): feature is Feature => Boolean(feature));
  const everyone = rest.filter((feature) => feature.plan === "basic");
  const pro = rest.filter((feature) => feature.plan === "pro");
  return (
    <div className="mt-7 grid gap-4 lg:mt-9 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-5">
      {lead ? <Lead feature={lead} /> : null}
      <div className="card px-2 py-2 sm:px-3">
        {everyone.length ? <Rows features={everyone} /> : null}
        {pro.length ? (
          <>
            <h3 className={`m-0 px-3 pb-1 ${everyone.length ? "border-t border-line pt-3.5" : "pt-2.5"}`}>
              <ProBadge />
            </h3>
            <Rows features={pro} />
          </>
        ) : null}
      </div>
    </div>
  );
}
