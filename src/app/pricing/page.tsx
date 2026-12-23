import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/faq";
import { FeeBreakdown } from "@/components/fee-breakdown";
import { L } from "@/components/l";
import { PlanTable } from "@/components/plan-table";
import { SiteShell, wrap } from "@/components/site-frame";
import { getPricing } from "@/lib/get-pricing";
import { pricingCopy } from "@/lib/pricing";
import { shareImage } from "@/lib/share-image";
import { site } from "@/site";

/*
 * /pricing (DAN-151): the full fee breakdown, which the home page sums up,
 * then Dan Basic beside Dan Pro (DAN-223).
 * Prices come from Stripe, as on the home page. Dan Pro's price is undecided:
 * name features, never a price. DRAFT zh, as elsewhere.
 */

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const copy = pricingCopy(await getPricing());
  const title = "Pricing | Dan";
  const description = copy.metaPricingEn;
  return {
    title,
    description,
    openGraph: { title, description, siteName: "Dan", locale: "en_GB", type: "website", images: [shareImage] },
    twitter: { card: "summary_large_image", images: [shareImage] },
  };
}

export default async function PricingPage() {
  const pricing = await getPricing();
  const copy = pricingCopy(pricing);
  return (
    <SiteShell page="pricing">
      <section id="top" className="overflow-x-clip">
        <div className={`${wrap} pt-16 lg:pt-24`}>
          <div className="max-w-3xl">
            <p className="eyebrow m-0">
              <L en="Pricing" zh="價錢" />
            </p>
            <h1 id="top-title" className="display m-0 mt-4">
              <L en={copy.pricingTitleEn} zh={copy.pricingTitleZh} />
            </h1>
            <p className="lead mb-0 mt-5">
              <L en={copy.pricingLeadEn} zh={copy.pricingLeadZh} />
            </p>
            <p className="lead mb-0 mt-3">
              <L en={copy.pricingValueEn} zh={copy.pricingValueZh} />
            </p>
          </div>
        </div>
      </section>

      <section id="pricing" className="pb-20 lg:pb-28" aria-labelledby="top-title">
        <div className={wrap}>
          <FeeBreakdown pricing={pricing} />

          <div id="plans" className="mt-16 lg:mt-20">
            <h2 id="plans-title" className="title reveal m-0">
              <L en="Dan Basic and Dan Pro" zh="Dan Basic 與 Dan Pro" />
            </h2>
            <p className="lead reveal mb-0 mt-4 max-w-3xl">
              <L
                en="Every shop starts on Dan Basic, which is free. Dan Pro is a paid plan that adds more, and it is on the way."
                zh="每間店舖均由免費的 Dan Basic 開始。Dan Pro 是功能更多的付費計劃，即將推出。"
              />
            </p>
            <div className="mt-8">
              <PlanTable basicPrice={copy.freePrice} />
            </div>
          </div>

          {/* Dan Pro's price is undecided: name features, never a price. */}
          <p className="reveal m-0 mt-5 max-w-3xl text-[0.9375rem] leading-relaxed text-ink-soft" data-testid="pro-note">
            <L
              en="Loyalty and stamp cards are coming with Dan Pro. To find out more, "
              zh="會員計劃及印花卡即將隨 Dan Pro 推出。如欲了解更多，"
            />
            <Link className="link" href="/contact">
              <L en="talk to us" zh="歡迎與我們聯絡" />
            </Link>
            <L en="." zh="。" />
          </p>

          <p className="reveal m-0 mt-8 max-w-3xl text-[0.9375rem] leading-relaxed text-ink-soft">
            <L en={copy.fitNoteEn} zh={copy.fitNoteZh} />
          </p>

          <div className="reveal mt-10 flex flex-wrap gap-3">
            <a className="btn btn-seal" href={site.orderDemoUrl} target="_blank" rel="noopener noreferrer">
              <L en="Try the live demo" zh="試用示範店舖" />
              <ArrowRight aria-hidden strokeWidth={2} />
            </a>
            <Link className="btn btn-ink" href="/contact">
              <L en="Get in touch" zh="與我們聯絡" />
            </Link>
          </div>
          <p className="mb-0 mt-4 text-sm leading-relaxed text-ink-soft">
            <L
              en={`${copy.heroNoteEn} No call or sales pitch required to try a demo shop.`}
              zh={`${copy.heroNoteZh}試用示範店舖無需通話，亦無需聽取銷售介紹。`}
            />
          </p>
          <p className="mb-0 mt-5 text-[0.9375rem]">
            <Link className="link" href="/features">
              <L en="See all features" zh="查看所有功能" />
            </Link>
          </p>
        </div>
      </section>

      <Faq />
    </SiteShell>
  );
}
