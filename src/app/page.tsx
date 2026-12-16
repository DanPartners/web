import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { FeatureCard } from "@/components/feature-page";
import { FeeBreakdown } from "@/components/fee-breakdown";
import { HeroDemo } from "@/components/hero-demo";
import { HeroCtas, HeroShopProvider } from "@/components/hero-shop";
import { L } from "@/components/l";
import { setupPoints } from "@/components/menu-setup";
import { OrderFlow } from "@/components/order-flow";
import { ShopPicker } from "@/components/shop-picker/shop-picker";
import { SectionHead, SiteShell, section, wrap } from "@/components/site-frame";
import { demos } from "@/lib/demos";
import { featureBySlug, type Feature } from "@/lib/features";
import { getPricing } from "@/lib/get-pricing";
import { pricingCopy } from "@/lib/pricing";
import { qrSvg } from "@/lib/qr";
import { homeHighlights, movedHomeAnchors } from "@/lib/site-pages";
import { businesses } from "@/lib/your-business";
import { site } from "@/site";

/*
 * The home page sums Dan up (DAN-151). Each part links to the page with the
 * detail: How it works, Features and Pricing.
 *
 * DRAFT: all Traditional Chinese (zh) copy on this page was written without a
 * native check. It is formal written Chinese, to be checked by a Cantonese
 * speaker before launch.
 */

/** Sends an old link such as /#eat-in on to where that part is now, before the page draws. */
const forwardScript = `try{var t=${JSON.stringify(movedHomeAnchors)}[location.hash.slice(1)];if(t)location.replace(t)}catch(e){}`;

const highlights = homeHighlights.map((slug) => featureBySlug(slug)).filter((item): item is Feature => Boolean(item));

export const revalidate = 3600;

export default async function Home() {
  const pricing = await getPricing();
  const copy = pricingCopy(pricing);
  const qrs = await Promise.all(demos.map((shop) => qrSvg(shop.href)));
  const waHref = site.whatsapp.trim();
  const mailHref = site.email.trim() ? `mailto:${site.email.trim()}` : "";
  return (
    <SiteShell home>
      <script dangerouslySetInnerHTML={{ __html: forwardScript }} />
      {/* Hero */}
      <section id="top" className="overflow-x-clip">
        <HeroShopProvider>
          <div className={`hero-head ${wrap} pt-10`}>
            <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-16">
              <div>
                <p className="entry hero-in m-0">
                  <span className="entry__word" lang="zh-Hant">
                    單
                  </span>
                  <span className="entry__say">
                    daan<sup>1</sup>
                  </span>
                  <span className="entry__class">
                    <L en="noun" zh="名詞" />
                  </span>
                  <span>
                    <L en="an order slip; the bill" zh="訂單；賬單" />
                  </span>
                </p>
                <h1 className="display hero-in m-0 mt-5" style={{ ["--d" as string]: 1 }}>
                  <L en="Online orders and payments for small UK businesses." zh="為英國小型企業處理網上訂單及付款。" />
                </h1>
              </div>
              <div className="hero-in lg:pt-1" style={{ ["--d" as string]: 2 }}>
                <p className="lead m-0">
                  <L
                    en="Customers order and pay on their phones, for collection or at the table. We are starting with "
                    zh="顧客以手機下單及付款，可自取或於餐桌點餐。我們先由"
                  />
                  <Link className="link" href="/takeaways">
                    <L en="takeaways" zh="外賣店" />
                  </Link>
                  <L en="." zh="開始。" />
                </p>
                <HeroCtas qrs={qrs} />
                <p className="mb-0 mt-4 text-sm leading-relaxed text-ink-soft">
                  <L en={copy.heroNoteEn} zh={copy.heroNoteZh} />{" "}
                  <Link className="link whitespace-nowrap" href="/pricing">
                    <L en="See pricing" zh="查看價錢" />
                  </Link>
                </p>
              </div>
            </div>

            <figure className="hero-demo m-0 mt-8 min-[63.75rem]:mt-3" aria-labelledby="demo-cap">
              <figcaption id="demo-cap" className="sr-only">
                <L
                  en="An animated illustration of Dan in use. It switches between demo shops. A customer scans the shop's QR code, adds a dish on the shop's ordering page, opens the bill and pays by card. The paid bill joins the shop's order slips and the order appears on the shop's orders board. Staff accept it and mark it ready, and the customer's phone shows that the order is ready to collect."
                  zh="Dan 使用情況的動畫示意。畫面會在示範店舖之間轉換。顧客掃描店舖的二維碼，在店舖的下單網頁加入食品、打開賬單並以銀行卡付款。已付的賬單加入店舖的訂單單據，訂單亦出現在店舖的訂單板上。職員接單並標示為可取，顧客的手機隨即顯示訂單可以領取。"
                />
              </figcaption>
              <HeroDemo qrs={qrs} />
            </figure>
          </div>
        </HeroShopProvider>
      </section>

      <ShopPicker />

      <OrderFlow summary />

      {/* Features: six of them, each opening its own page. */}
      <section id="features" className={section}>
        <div className={wrap}>
          <SectionHead eyebrow={<L en="What is included" zh="功能" />} title={<L en="What the shop works with each day" zh="店舖每天使用的功能" />} />
          <ul className="m-0 mt-10 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
            {highlights.map((feature, i) => (
              <li key={feature.slug} className="reveal m-0" style={{ ["--d" as string]: i % 3 }}>
                <FeatureCard feature={feature} compact />
              </li>
            ))}
          </ul>
          <div className="reveal mt-10">
            <Link className="btn btn-line" href="/features">
              <L en="See all features" zh="查看所有功能" />
              <ArrowRight aria-hidden strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing: the three figures. The Pricing page has the worked examples. */}
      <section id="pricing" className={`border-t border-line bg-card ${section}`}>
        <div className={wrap}>
          <SectionHead eyebrow={<L en="Pricing" zh="價錢" />} title={<L en={copy.pricingTitleEn} zh={copy.pricingTitleZh} />}>
            <p className="m-0">
              <L en={copy.pricingLeadEn} zh={copy.pricingLeadZh} />
            </p>
          </SectionHead>

          <FeeBreakdown pricing={pricing} summary />

          <div className="reveal mt-8">
            <Link className="btn btn-line" href="/pricing">
              <L en="See full pricing" zh="查看完整價錢" />
              <ArrowRight aria-hidden strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>

      {/* Your business: one link per kind of shop. */}
      <section id="business" className={`border-t border-line ${section}`}>
        <div className={wrap}>
          <SectionHead
            eyebrow={<L en="Your business" zh="你的業務" />}
            title={<L en="See how Dan fits the shop" zh="看看 Dan 如何配合店舖" />}
          >
            <p className="m-0">
              <L
                en="Dan is for small food businesses. Takeaways are where we start. Each page describes only what Dan does for that shop."
                zh="Dan 為小型食品店而設。我們先由外賣店開始。每個頁面只說明 Dan 為該類店舖所做的事。"
              />
            </p>
          </SectionHead>
          <ul className="reveal m-0 mt-10 flex list-none flex-wrap gap-3 p-0">
            {businesses.map((business) => (
              <li key={business.slug} className="m-0">
                <Link href={`/${business.slug}`} className={`btn ${business.lead ? "btn-seal" : "btn-line"}`}>
                  <L en={business.nameEn} zh={business.nameZh} />
                  {business.lead ? (
                    <span className="text-sm font-medium opacity-80">
                      <L en="Where we start" zh="我們由此開始" />
                    </span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact, with what Dan does to get a shop started. */}
      <section id="contact" className={`on-ink bg-ink text-paper ${section}`}>
        <div className={`${wrap} reveal grid items-start gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16`}>
          <div>
            <p className="eyebrow m-0">
              <L en="Contact" zh="聯絡" />
            </p>
            <h2 className="title m-0 mt-4">
              <L en="Talk to us about your shop" zh="與我們談談你的店舖" />
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-paper/80">
              <L
                en="Small food businesses are welcome to get in touch. We are starting with takeaways. We work in Cantonese, Mandarin and English."
                zh="歡迎小型食品店與我們聯絡。我們先由外賣店開始。我們以粵語、普通話及英語溝通。"
              />
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {waHref && (
                <a className="btn btn-paper" href={waHref} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              )}
              {mailHref && (
                <a className="btn btn-paper" href={mailHref}>
                  <L en="Email us" zh="電郵給我們" />
                </a>
              )}
              <Link className="btn btn-paper" href="/contact">
                <L en="Contact us" zh="聯絡我們" />
              </Link>
              <a className="btn border-paper/30 text-paper hover:border-paper hover:bg-paper/10" href={site.demoUrl} target="_blank" rel="noopener noreferrer">
                <L en="View the demo" zh="查看示範" />
              </a>
            </div>
          </div>
          <div>
            <p className="eyebrow m-0">
              <L en="Getting started" zh="開始使用" />
            </p>
            <h3 className="m-0 mt-4 text-2xl font-semibold leading-tight tracking-[-0.02em]">
              <L en="Send us your menu. We'll do the rest." zh="請把餐牌交給我們。其餘由我們完成。" />
            </h3>
            <ul className="m-0 mt-6 grid list-none gap-3 p-0">
              {setupPoints.map((point) => (
                <li key={point.en} className="flex items-start gap-3">
                  <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-paper/10 text-paper">
                    <Check className="h-4 w-4" strokeWidth={2.25} />
                  </span>
                  <p className="m-0 pt-1 text-base font-medium leading-snug text-paper/90">
                    <L en={point.en} zh={point.zh} />
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
