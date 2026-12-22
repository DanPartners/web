import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/faq";
import { FeeBreakdown } from "@/components/fee-breakdown";
import { L } from "@/components/l";
import { SiteShell, wrap } from "@/components/site-frame";
import { getPricing } from "@/lib/get-pricing";
import { pricingCopy } from "@/lib/pricing";
import { shareImage } from "@/lib/share-image";
import { site } from "@/site";

/*
 * /pricing (DAN-151): the full fee breakdown, which the home page sums up.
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

          {/* Dan Pro's price is undecided: name features, never a price. */}
          <p className="reveal m-0 mt-8 max-w-3xl text-[0.9375rem] leading-relaxed text-ink-soft" data-testid="pro-note">
            <L
              en="Dan Pro, a paid plan with more, is on the way. It includes table bookings, menus by time of day, an AI assistant and Dan MCP, stock counts, promo codes, kitchen screens, calls from tables, menu languages, and your own web address, such as yourshop.dan.partners or your own domain. Loyalty and stamp cards are coming with Dan Pro. To find out more, "
              zh="Dan Pro 付費計劃即將推出，功能更多，包括訂座、時段餐牌、AI 助手及 Dan MCP、存貨數量、優惠碼、廚房畫面、餐桌召喚、餐牌語言，以及店舖專屬網址（例如 yourshop.dan.partners 或你自己的域名）。會員計劃及印花卡亦即將隨 Dan Pro 推出。如欲了解更多，"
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
