import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { DashboardLink } from "@/components/dashboard-link";
import { L } from "@/components/l";
import { SectionHead, SiteShell, deepSection, section, wrap } from "@/components/site-frame";
import { getPricing } from "@/lib/get-pricing";
import { pricingCopy } from "@/lib/pricing";
import { businesses, type BusinessCopy } from "@/lib/your-business";

function Actions({ demo }: { demo: string }) {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <DashboardLink className="btn btn-seal" href={demo}>
        <L en="View the demo" zh="查看示範" />
        <ArrowRight aria-hidden strokeWidth={2} />
      </DashboardLink>
      <Link className="btn btn-ink" href="/contact">
        <L en="Get in touch" zh="與我們聯絡" />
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
      <section id="top" className="overflow-x-clip">
        <div className={`${wrap} py-16 lg:py-24`}>
          <div className="max-w-3xl">
            <p className="eyebrow m-0">
              <L en={business.nameEn} zh={business.nameZh} />
            </p>
            <h1 className="display m-0 mt-4">
              <L en={business.headlineEn} zh={business.headlineZh} />
            </h1>
            <p className="lead mb-0 mt-5">
              <L en={business.subEn} zh={business.subZh} />
            </p>
            <Actions demo={business.demoUrl} />
          </div>
        </div>
      </section>

      <section className={deepSection}>
        <div className={wrap}>
          <SectionHead
            eyebrow={<L en="How this shop uses Dan" zh="這類店舖如何使用 Dan" />}
            title={<L en="What is included" zh="包括的內容" />}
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
                eyebrow={<L en="Ordering and payment" zh="下單及付款" />}
                title={<L en="How an order is paid, and how it reaches the shop" zh="訂單如何付款，以及如何送達店舖" />}
              >
                <p className="m-0">
                  <L en={business.paymentEn} zh={business.paymentZh} />
                </p>
                <p className="m-0">
                  <L
                    en="Dan brings the order to the shop. Making it, handing it over and looking after the customer are the shop's own work."
                    zh="Dan 將訂單送達店舖。準備、交付及照顧顧客，均由店舖負責。"
                  />
                </p>
              </SectionHead>
            </div>
            <div className="reveal">
              <h2 className="m-0 text-xl font-semibold tracking-[-0.015em]">
                <L en="Plain limits" zh="明確的界限" />
              </h2>
              <ul className="m-0 mt-5 grid list-none gap-4 p-0 text-base leading-relaxed text-ink-soft">
                <li className="m-0 border-t border-line pt-4">
                  <L
                    en="Customers do not create an account. They give a name and phone number only when the order needs them."
                    zh="顧客無需開立帳戶。只有訂單需要時，顧客才須提供姓名及電話。"
                  />
                </li>
                <li className="m-0 border-t border-line pt-4">
                  <L
                    en="Dan does not replace your till. The shop can keep its existing till system."
                    zh="Dan 不會取代你的收銀機，店舖可保留現有的收銀系統。"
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
            eyebrow={<L en="Pricing" zh="價錢" />}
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
          <SectionHead eyebrow={<L en="Your business" zh="你的業務" />} title={<L en="Other kinds of shop" zh="其他店舖" />} />
          <ul className="m-0 mt-10 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2">
            {others.map((item) => (
              <li key={item.slug} className="m-0">
                <Link href={`/${item.slug}`} className="card block h-full p-6 no-underline">
                  <h2 className="m-0 text-xl font-semibold tracking-[-0.015em]">
                    <L en={item.nameEn} zh={item.nameZh} />
                  </h2>
                  <p className="mb-0 mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
                    <L en={item.lineEn} zh={item.lineZh} />
                  </p>
                </Link>
              </li>
            ))}
          </ul>
          <div className="reveal mt-12">
            <Actions demo={business.demoUrl} />
            <p className="mb-0 mt-4 text-[0.9375rem]">
              <Link className="link" href="/#business">
                <L en="Back to Your business" zh="返回「你的業務」" />
              </Link>
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
