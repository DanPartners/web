import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { FeatureTile } from "@/components/feature-icon";
import { FeatureShot } from "@/components/feature-shot";
import { IntentLink } from "@/components/intent-link";
import { L } from "@/components/l";
import { SectionHead, SiteShell, section, wrap } from "@/components/site-frame";
import { demos } from "@/lib/demos";
import { featureBySlug, featureGroups, type Feature, type FeatureDemo } from "@/lib/features";
import { site } from "@/site";

const pearlParty = demos.find((shop) => shop.id === "pearl-party");

const demoLinks: Record<FeatureDemo, { href: string; en: string; zh: string }> = {
  order: { href: site.orderDemoUrl, en: "Order at the demo shop", zh: "在示範店舖下單" },
  pearl: { href: pearlParty?.href ?? site.orderDemoUrl, en: "Open the Pearl Party demo", zh: "開啟 Pearl Party 示範" },
  dashboard: { href: site.demoUrl, en: "View the demo", zh: "查看示範" },
};

export function ProBadge() {
  return (
    <span className="plan-badge">
      <L en="Dan Pro" zh="Dan Pro" />
    </span>
  );
}

function Actions({ demo }: { demo?: FeatureDemo }) {
  const link = demo ? demoLinks[demo] : undefined;
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {link ? (
        <a className="btn btn-seal" href={link.href} target="_blank" rel="noopener noreferrer">
          <L en={link.en} zh={link.zh} />
          <ArrowRight aria-hidden strokeWidth={2} />
        </a>
      ) : null}
      <Link className={link ? "btn btn-line" : "btn btn-seal"} href="/contact">
        <L en="Get in touch" zh="與我們聯絡" />
      </Link>
    </div>
  );
}

/**
 * A linked card for a feature, on /features and under "More features".
 * `compact` (the home page, DAN-151) puts the icon beside the words.
 */
export function FeatureCard({
  feature,
  headingLevel = 3,
  compact = false,
}: {
  feature: Feature;
  headingLevel?: 2 | 3;
  compact?: boolean;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  if (compact) {
    return (
      <IntentLink
        href={`/features/${feature.slug}`}
        className="card group flex h-full items-start gap-4 p-5 no-underline transition-colors hover:border-line-strong"
      >
        <FeatureTile slug={feature.slug} small />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <Heading className="m-0 text-lg font-semibold leading-snug tracking-[-0.01em]">
              <L en={feature.nameEn} zh={feature.nameZh} />
            </Heading>
            {feature.group === "pro" ? <ProBadge /> : null}
          </div>
          <p className="mb-0 mt-1.5 text-[0.9375rem] leading-relaxed text-ink-soft">
            <L en={feature.lineEn} zh={feature.lineZh} />
          </p>
        </div>
        <ArrowRight aria-hidden strokeWidth={2} className="mt-1 size-4 shrink-0 text-seal transition-transform group-hover:translate-x-0.5" />
      </IntentLink>
    );
  }
  return (
    <IntentLink
      href={`/features/${feature.slug}`}
      className="card group flex h-full flex-col p-6 no-underline transition-colors hover:border-line-strong"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <FeatureTile slug={feature.slug} />
        {feature.group === "pro" ? <ProBadge /> : null}
      </div>
      <Heading className="m-0 mt-5 text-xl font-semibold leading-tight tracking-[-0.015em]">
        <L en={feature.nameEn} zh={feature.nameZh} />
      </Heading>
      <p className="mb-0 mt-2.5 text-[0.9375rem] leading-relaxed text-ink-soft">
        <L en={feature.lineEn} zh={feature.lineZh} />
      </p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.9375rem] font-semibold text-seal">
        <L en="Read more" zh="了解更多" />
        <ArrowRight aria-hidden strokeWidth={2} className="size-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </IntentLink>
  );
}

/**
 * One template for every feature page (DAN-148). What a feature does comes
 * from src/lib/features.ts; this only lays it out.
 */
export function FeaturePage({ feature }: { feature: Feature }) {
  const group = featureGroups.find((item) => item.key === feature.group);
  const related = feature.related.map((slug) => featureBySlug(slug)).filter((item): item is Feature => Boolean(item));
  const phone = feature.shot?.kind === "phone";
  const pro = feature.group === "pro";

  return (
    <SiteShell page="features">
      <section id="top" className="overflow-x-clip">
        <div className={`${wrap} py-16 lg:py-24`}>
          <nav aria-label="Breadcrumb" className="mb-8 text-[0.9375rem] font-medium text-ink-soft">
            <Link className="link" href="/features">
              <L en="Features" zh="功能" />
            </Link>
            <span aria-hidden className="mx-2">
              /
            </span>
            {group ? <L en={group.nameEn} zh={group.nameZh} /> : null}
          </nav>
          <div
            className={
              phone ? "grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:gap-16" : "grid gap-12"
            }
          >
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <FeatureTile slug={feature.slug} />
                <p className="m-0 text-lg font-semibold tracking-[-0.01em]">
                  <L en={feature.nameEn} zh={feature.nameZh} />
                </p>
                {pro ? <ProBadge /> : null}
              </div>
              <h1 className="display m-0 mt-6">
                <L en={feature.headlineEn} zh={feature.headlineZh} />
              </h1>
              <p className="lead mb-0 mt-5">
                <L en={feature.introEn} zh={feature.introZh} />
              </p>
              <Actions demo={feature.demo} />
            </div>
            {feature.shot ? <FeatureShot shot={feature.shot} priority /> : null}
          </div>
        </div>
      </section>

      <section className={`border-t border-line bg-card ${section}`}>
        <div className={wrap}>
          <div className="grid gap-16 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
            <div className="reveal">
              <SectionHead eyebrow={<L en="How it works" zh="運作方式" />} title={<L en="What it does" zh="功能內容" />} />
              <ol className="m-0 mt-10 grid list-none gap-4 p-0">
                {feature.points.map((point, i) => (
                  <li key={point.en} className="m-0 flex gap-4 border-t border-line pt-4 text-base leading-relaxed">
                    <span
                      aria-hidden
                      className="grid size-7 flex-none place-items-center rounded-full bg-seal-soft text-[0.8125rem] font-semibold text-seal"
                    >
                      {i + 1}
                    </span>
                    <span>
                      <L en={point.en} zh={point.zh} />
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="reveal grid content-start gap-10">
              <div>
                <h2 className="m-0 text-xl font-semibold tracking-[-0.015em]">
                  <L en="Good to know" zh="注意事項" />
                </h2>
                <ul className="m-0 mt-5 grid list-none gap-4 p-0 text-base leading-relaxed text-ink-soft">
                  {feature.notes.map((note) => (
                    <li key={note.en} className="m-0 border-t border-line pt-4">
                      <L en={note.en} zh={note.zh} />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-paper-deep p-6">
                <h2 className="m-0 flex flex-wrap items-center gap-2 text-lg font-semibold tracking-[-0.01em]">
                  <L en="Which plan" zh="適用計劃" />
                  {pro ? <ProBadge /> : null}
                </h2>
                <p className="mb-0 mt-3 text-base leading-relaxed text-ink-soft">
                  {feature.planEn && feature.planZh ? (
                    <L en={feature.planEn} zh={feature.planZh} />
                  ) : pro ? (
                    <L
                      en="Part of Dan Pro, a paid plan with more, which is on the way. Talk to us to find out more."
                      zh="屬於即將推出的 Dan Pro 付費計劃。如欲了解更多，歡迎與我們聯絡。"
                    />
                  ) : (
                    <L en="On every plan, including Dan Basic, the free plan." zh="所有計劃均有提供，包括免費的 Dan Basic。" />
                  )}
                </p>
                <p className="mb-0 mt-3 text-[0.9375rem]">
                  <Link className="link" href="/pricing">
                    <L en="See pricing" zh="查看價錢" />
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={section}>
        <div className={wrap}>
          <SectionHead eyebrow={<L en="Features" zh="功能" />} title={<L en="More features" zh="更多功能" />} />
          <ul className="m-0 mt-10 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug} className="m-0">
                <FeatureCard feature={item} />
              </li>
            ))}
          </ul>
          <div className="reveal mt-12">
            <Actions demo={feature.demo} />
            <p className="mb-0 mt-5 text-[0.9375rem]">
              <Link className="link inline-flex items-center gap-1.5" href="/features">
                <ArrowLeft aria-hidden strokeWidth={2} className="size-4" />
                <L en="All features" zh="所有功能" />
              </Link>
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
