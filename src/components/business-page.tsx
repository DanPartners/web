import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { DashboardLink } from "@/components/dashboard-link";
import { Kinds, TradeItems } from "@/components/kinds";
import { L } from "@/components/l";
import { PageTop } from "@/components/page-top";
import { SectionHead, SiteShell, deepSection, section, wrap } from "@/components/site-frame";
import { TradeStage } from "@/components/trade-items";
import { getPricing } from "@/lib/get-pricing";
import { pricingCopy } from "@/lib/pricing";
import { businesses, type BusinessCopy } from "@/lib/your-business";

function Actions({ demo }: { demo: string }) {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <DashboardLink className="btn btn-seal" href={demo}>
        <L en="Open the demo dashboard" zh="開啟示範管理介面" />
        <ArrowRight aria-hidden strokeWidth={2} />
      </DashboardLink>
      <Link className="btn btn-ink" href="/contact">
        <L en="Contact us" zh="聯絡我們" />
      </Link>
    </div>
  );
}

/**
 * One template for every business type. Prices come from the pricing helper.
 */
export async function BusinessPage({ business }: { business: BusinessCopy }) {
  const copy = pricingCopy(await getPricing());
  const others = businesses.filter((item) => item.slug !== business.slug);

  return (
    <SiteShell>
      <PageTop
        bay={business.bay}
        nameEn={business.nameEn}
        nameZh={business.nameZh}
        title={<L en={business.headlineEn} zh={business.headlineZh} />}
        items={
          <TradeStage slug={business.slug}>
            <TradeItems business={business} sizes="(min-width: 64rem) 20rem, 48vw" />
          </TradeStage>
        }
      >
        <p className="lead mb-0 mt-5">
          <L en={business.subEn} zh={business.subZh} />
        </p>
        <Actions demo={business.demoUrl} />
      </PageTop>

      <section className={deepSection}>
        <div className={wrap}>
          <SectionHead
            title={<L en="What you get" zh="你會得到甚麼" />}
          />
          <ul className="m-0 mt-12 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2">
            {business.benefits.map((benefit, i) => (
              <li key={benefit.en} className="card reveal m-0 p-6 sm:p-7" style={{ ["--d" as string]: i % 2 }}>
                <h3 className="m-0 wrap-anywhere text-xl font-semibold leading-snug tracking-[-0.015em]">
                  <L en={benefit.en} zh={benefit.zh} />
                </h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={section}>
        <div className={wrap}>
          <div className="grid gap-16 lg:grid-cols-2">
            <div className="reveal max-w-3xl">
              <SectionHead
                title={<L en="How an order is paid, and reaches you" zh="訂單如何付款，以及如何送到店舖" />}
              >
                <p className="m-0">
                  <L en={business.paymentEn} zh={business.paymentZh} />
                </p>
                <p className="m-0">
                  <L
                    en="Dan brings the order to your shop, and your team takes it from there."
                    zh="Dan 把訂單送到店舖，其後由你的團隊接手。"
                  />
                </p>
              </SectionHead>
            </div>
            <div className="reveal">
              <h2 className="m-0 text-xl font-semibold tracking-[-0.015em]">
                <L en="Good to know" zh="使用前須知" />
              </h2>
              <ul className="m-0 mt-5 grid list-none gap-4 p-0 text-base leading-relaxed text-ink-soft">
                <li className="m-0 border-t border-line pt-4">
                  <L
                    en="Customers do not create an account. They give a name and phone number only when the order needs them."
                    zh="顧客無需開立帳戶。只有訂單需要時，顧客才須提供姓名及電話。"
                  />
                </li>
                <li className="m-0 border-t border-line pt-4">
                  <L en={business.limitEn} zh={business.limitZh} />
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className={deepSection} aria-labelledby="type-pricing">
        <div className={wrap}>
          <SectionHead
            title={
              <span id="type-pricing">
                <L en={copy.pricingTitleEn} zh={copy.pricingTitleZh} />
              </span>
            }
          >
            <p className="m-0">
              <L en={copy.pricingLeadEn} zh={copy.pricingLeadZh} />
            </p>
          </SectionHead>
          <div className="card reveal mt-10 grid gap-8 p-7 sm:p-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:items-end lg:gap-14">
            <div>
              <h3 className="m-0 text-lg font-semibold">
                <L en="Dan Basic" zh="Dan Basic" />
              </h3>
              <p className="m-0 mt-4 flex items-baseline gap-2.5">
                <span className="text-6xl font-semibold leading-none tracking-[-0.04em]">{copy.freePrice}</span>
                <span className="text-lg font-medium text-ink-soft">
                  <L en="a month" zh="每月" />
                </span>
              </p>
              <p aria-hidden className="m-0 mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-3xl font-semibold tracking-[-0.03em]">{copy.figurePrimary}</span>
                {copy.figureSecondaryEn ? (
                  <span className="text-xl font-semibold">
                    <L en={copy.figureSecondaryEn} zh={copy.figureSecondaryZh} />
                  </span>
                ) : null}
              </p>
              <p className="m-0 mt-2 text-[0.9375rem] font-medium text-ink-soft">
                <L en={copy.figureCapEn} zh={copy.figureCapZh} />
              </p>
            </div>
            <div className="grid gap-4 text-base leading-relaxed">
              <p className="m-0">
                <L en={copy.freeBodyEn} zh={copy.freeBodyZh} />
              </p>
              <p className="m-0">
                <L en={copy.feeSettlementEn} zh={copy.feeSettlementZh} />
              </p>
              {copy.feePromoEn ? (
                <p className="m-0 flex flex-col gap-2 rounded-tile bg-seal-soft p-4 sm:flex-row sm:items-baseline sm:gap-3">
                  <span className="shrink-0 text-[0.9375rem] font-semibold text-seal-deep">
                    <L en="Launch offer" zh="推廣優惠" />
                  </span>
                  <span className="font-medium">
                    <L en={copy.feePromoEn} zh={copy.feePromoZh} />
                  </span>
                </p>
              ) : null}
              <p className="m-0 text-[0.9375rem]">
                <Link className="link" href="/pricing">
                  <L en="See pricing" zh="查看價錢" />
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={section}>
        <div className={wrap}>
          <h2 className="title m-0">
            <L en="Other kinds of shop" zh="其他店舖" />
          </h2>
        </div>
        <Kinds list={others} />
        <div className={wrap}>
          <div className="mt-12">
            <Actions demo={business.demoUrl} />
            <p className="mb-0 mt-4 text-[0.9375rem]">
              <Link className="link" href="/#business" transitionTypes={["up"]}>
                <L en="Back to Your business" zh="返回「你的業務」" />
              </Link>
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
