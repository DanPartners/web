import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { Faq } from "@/components/faq";
import { FeatureCard } from "@/components/feature-page";
import { FeeBreakdown } from "@/components/fee-breakdown";
import { L } from "@/components/l";
import { setupPoints } from "@/components/menu-setup";
import { SendMenu } from "@/components/send-menu";
import { OrderFlow } from "@/components/order-flow";
import { ShopPicker } from "@/components/shop-picker/shop-picker";
import { SectionHead, SiteShell, TrialLine, deepSection, section, wrap } from "@/components/site-frame";
import { featureBySlug, type Feature } from "@/lib/features";
import { getPricing } from "@/lib/get-pricing";
import { pricingCopy } from "@/lib/pricing";
import { qrSvg } from "@/lib/qr";
import { shopTypes, type ShopTypeId } from "@/lib/shop-picker";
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
  const qrs = Object.fromEntries(
    await Promise.all(shopTypes.map(async (type) => [type.id, await qrSvg(type.demos[0].href)] as const)),
  ) as Record<ShopTypeId, string>;
  const waHref = site.whatsapp.trim();
  const mailHref = site.email.trim() ? `mailto:${site.email.trim()}` : "";
  return (
    <SiteShell home>
      <script dangerouslySetInnerHTML={{ __html: forwardScript }} />
      {/* Hero: what Dan is in one line, then the demo of the kind of shop picked. */}
      <section id="top" className="overflow-x-clip">
        <div className={`hero-head ${wrap}`}>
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
          <h1 className="display hero-in m-0" style={{ ["--d" as string]: 1 }}>
            <span data-l="en" lang="en">
              Online orders and payments for small UK businesses
            </span>
            {/* Two halves that stay whole: a narrow screen breaks between them, never inside 處理. */}
            <span data-l="zh" lang="zh-Hant">
              <span className="inline-block">為英國小型企業處理</span>
              <span className="inline-block">網上訂單及付款</span>
            </span>
          </h1>
          {/* Dan's line (DAN-192): word for word in both languages, never reworded. */}
          <div className="hero-line hero-in" style={{ ["--d" as string]: 1 }}>
            <p className="lead m-0">
              <L en="One slip, from their phone to your shop." zh="一張單，由顧客手機直達店舖。" />
            </p>
            <TrialLine className="hidden text-[0.9375rem] leading-snug min-[63.75rem]:block" />
          </div>
          <ShopPicker
            qrs={qrs}
            lead={
              <p className="lead m-0 mt-5">
                <L
                  en="Paid collection or table orders land on your orders board. Menus and kitchen tickets can be in English, Chinese, or both. We are starting with "
                  zh="已付款的自取或堂食訂單會送到訂單板。餐牌及廚房單據可用英文、中文或兩者。我們先由"
                />
                <Link className="link" href="/takeaways">
                  <L en="takeaways" zh="外賣店" />
                </Link>
                <L en="." zh="開始。" />
              </p>
            }
          >
            <TrialLine className="mt-4 font-medium leading-relaxed min-[63.75rem]:hidden" />
            <ul className="hero-trust m-0 mt-4">
              <li>
                <L en="No call or sales pitch required. Nothing is charged." zh="無需通話，亦無需聽取銷售介紹。不會從銀行卡扣款。" />
              </li>
              <li>
                <L en={copy.heroNoteEn} zh={copy.heroNoteZh} />
              </li>
              <li>
                <L en="Runs beside your current till. No hardware swap on day one." zh="與現有收銀機並行。第一天無需更換硬件。" />
              </li>
            </ul>
            <p className="mb-0 mt-3 text-sm leading-relaxed text-ink-soft">
              <Link className="link whitespace-nowrap" href="/pricing">
                <L en="See pricing" zh="查看價錢" />
              </Link>
            </p>
          </ShopPicker>
        </div>
      </section>

      <OrderFlow summary />

      {/* Features: six of them, each opening its own page. */}
      <section id="features" className={deepSection}>
        <div className={wrap}>
          <SectionHead
            eyebrow={<L en="What is included" zh="功能" />}
            title={<L en="Paid orders on the board, tickets in the kitchen" zh="已付款訂單上板，廚房即有單據" />}
          >
            <p className="m-0">
              <L
                en="Your own ordering page, table QR, bilingual menus and kitchen tickets, and an orders board on any phone or tablet. Dan sits beside the till you already use."
                zh="店舖自己的下單網頁、餐桌二維碼、中英餐牌及廚房單據，以及任何手機或平板電腦上的訂單板。Dan 與你現有的收銀機並行使用。"
              />
            </p>
          </SectionHead>
          <ul className="m-0 mt-10 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
            {highlights.map((feature, i) => (
              <li key={feature.slug} className="reveal m-0" style={{ ["--d" as string]: i % 3 }}>
                <FeatureCard feature={feature} compact />
              </li>
            ))}
          </ul>
          <div className="reveal mt-10">
            <Link className="btn btn-ink" href="/features">
              <L en="See all features" zh="查看所有功能" />
              <ArrowRight aria-hidden strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing: the three figures. The Pricing page has the worked examples. */}
      <section id="pricing" className={section}>
        <div className={wrap}>
          <SectionHead eyebrow={<L en="Pricing" zh="價錢" />} title={<L en={copy.pricingTitleEn} zh={copy.pricingTitleZh} />}>
            <p className="m-0">
              <L en={copy.pricingLeadEn} zh={copy.pricingLeadZh} />
            </p>
            <p className="m-0">
              <L en={copy.pricingValueEn} zh={copy.pricingValueZh} />
            </p>
          </SectionHead>

          <FeeBreakdown pricing={pricing} summary />

          <p className="reveal mb-0 mt-6 max-w-3xl text-[0.9375rem] leading-relaxed text-ink-soft">
            <L en={copy.fitNoteEn} zh={copy.fitNoteZh} />
          </p>

          <div className="reveal mt-8 flex flex-wrap gap-3">
            <Link className="btn btn-seal" href="/pricing">
              <L en="See full pricing" zh="查看完整價錢" />
              <ArrowRight aria-hidden strokeWidth={2} />
            </Link>
            <a className="btn btn-ink" href={site.orderDemoUrl} target="_blank" rel="noopener noreferrer">
              <L en="Try the live demo" zh="試用示範店舖" />
            </a>
          </div>
          <p className="reveal mb-0 mt-3 text-sm leading-relaxed text-ink-soft">
            <L en="No call needed. Open a demo shop and order as a customer." zh="無需通話。開啟示範店舖，以顧客身分下單即可。" />
          </p>
        </div>
      </section>

      {/* Your business: one link per kind of shop. */}
      <section id="business" className={deepSection}>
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
                    <span className="text-sm font-medium">
                      <L en="Where we start" zh="我們由此開始" />
                    </span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Faq compact />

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
              <Link className="btn btn-seal" href="/join">
                <L en="Get started" zh="開始使用" />
              </Link>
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
              <a className="btn btn-paper" href={site.orderDemoUrl} target="_blank" rel="noopener noreferrer">
                <L en="Try the live demo" zh="試用示範店舖" />
              </a>
            </div>
            <p className="mb-0 mt-4 text-sm leading-relaxed text-paper/75">
              <L
                en="Prefer to look first? The demo shops are open now, with no call required."
                zh="想先自行查看？示範店舖現已開放，無需通話。"
              />
            </p>
          </div>
          <div>
            <p className="eyebrow m-0">
              <L en="Getting started" zh="開始使用" />
            </p>
            <h3 className="m-0 mt-4 text-2xl font-semibold leading-tight tracking-[-0.02em]">
              <L en="Send us your menu. We'll do the rest." zh="請把餐牌交給我們。其餘由我們完成。" />
            </h3>
            {/* On the dark band, where the usual underline, in ink, would not show. */}
            <SendMenu className="mb-0 mt-4 leading-relaxed text-paper/75 [&_a]:decoration-paper/50" />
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
