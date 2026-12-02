import { ArrowRight, Bike, Check, CreditCard, LayoutDashboard, Smartphone, UtensilsCrossed, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { HeroDemo } from "@/components/hero-demo";
import { L } from "@/components/l";
import { MenuSetup } from "@/components/menu-setup";
import { OrderFlow } from "@/components/order-flow";
import { SectionHead, SiteShell, section, wrap } from "@/components/site-frame";
import { UseCases } from "@/components/use-cases";
import { WorksWith } from "@/components/works-with";
import { demos } from "@/lib/demos";
import { getPricing } from "@/lib/get-pricing";
import { pricingCopy } from "@/lib/pricing";
import { qrSvg } from "@/lib/qr";
import { businesses } from "@/lib/your-business";
import { site } from "@/site";

/*
 * DRAFT: all Traditional Chinese (zh) copy on this page was written without a
 * native check. It is formal written Chinese, to be checked by a Cantonese
 * speaker before launch.
 */

function Icon({ of: Glyph }: { of: LucideIcon }) {
  return (
    <span aria-hidden className="tile">
      <Glyph strokeWidth={1.75} />
    </span>
  );
}

const features: { key: string; icon: LucideIcon; title: React.ReactNode; body: React.ReactNode }[] = [
  {
    key: "board",
    icon: LayoutDashboard,
    title: <L en="Orders board" zh="訂單板" />,
    body: (
      <p className="m-0">
        <L
          en="Two layouts. One is New, Preparing, Ready and Served. The other, for a shop that keys orders into its own till, is New, Imported, Ready and Collected. You pick one."
          zh="共有兩種排列。一種為新單、準備中、可取及已奉上。另一種供把訂單輸入現有收銀機的店舖使用，為新單、已輸入、可取及已取。你選擇其中一種。"
        />
      </p>
    ),
  },
  {
    key: "menu",
    icon: UtensilsCrossed,
    title: <L en="Menu and allergens" zh="餐牌及致敏原" />,
    body: (
      <p className="m-0">
        <L
          en="The menu can be in English, Chinese or both, on a page in your colour and with your logo. It records the UK's 14 allergens, and an item can be marked sold out. Customers confirm the allergens before they order."
          zh="餐牌可以英文、中文或兩者並列，網頁採用你的顏色及標誌。餐牌記錄英國法定的 14 種致敏原，項目可標示為售罄。顧客下單前須確認致敏原。"
        />
      </p>
    ),
  },
  {
    key: "extras",
    icon: Check,
    title: <L en="Options, extras and discounts" zh="選項、附加項目及折扣" />,
    body: (
      <p className="m-0">
        <L
          en="An item can have choices, such as a size. An extra can be added to an item. A charge or a discount can apply to the whole bill. There is no code for the customer to type."
          zh="項目可設選項，例如大小。附加項目可加到個別食品。整張賬單可設附加費或折扣。顧客無需輸入優惠碼。"
        />
      </p>
    ),
  },
  {
    key: "pay",
    icon: CreditCard,
    title: <L en="Ways to pay" zh="付款方式" />,
    body: (
      <p className="m-0">
        <L
          en="You choose what is offered: card through Dan, payment in person, and bank transfer. For a bank transfer, the customer sees the shop's account details and a reference, and you confirm receipt before the order is treated as paid."
          zh="你選擇開放的方式：經 Dan 的信用卡、到店付款，以及銀行轉帳。銀行轉帳時，顧客會看到店舖的帳戶資料及付款參考；你確認收款後，訂單方視為已付。"
        />
      </p>
    ),
  },
  {
    key: "delivery",
    icon: Bike,
    title: <L en="Delivery by your own driver" zh="由你的司機外送" />,
    body: (
      <p className="m-0">
        <L
          en="Delivery is a separate switch you can turn on, with a fee and a minimum you set. Your own driver takes the order out. Dan does not book a courier."
          zh="外送是另一項可開啟的功能，費用及最低消費由你設定，並由你自己的司機送遞。Dan 不代訂速遞。"
        />
      </p>
    ),
  },
  {
    key: "after",
    icon: Smartphone,
    title: <L en="The customer can follow the order" zh="顧客可以追蹤訂單" />,
    body: (
      <p className="m-0">
        <L
          en="Each order has a private link. While it is open, it shows when the order is ready, with the number to give at the counter. Dan does not send a text. If the page was closed, the menu on that phone shows the open order until it is collected, cancelled or rejected."
          zh="每張訂單有一個專用連結。頁面開啟時，會顯示訂單何時可取，以及在櫃檯出示的編號。Dan 不會發送短訊。若頁面已關閉，該手機上的餐牌會顯示尚未完成的訂單，直至訂單已取、取消或被拒絕。"
        />
      </p>
    ),
  },
];

export const revalidate = 3600;

export default async function Home() {
  const copy = pricingCopy(await getPricing());
  const qrs = await Promise.all(demos.map((shop) => qrSvg(shop.href)));
  const waHref = site.whatsapp.trim();
  const mailHref = site.email.trim() ? `mailto:${site.email.trim()}` : "";
  return (
    <SiteShell home>
      {/* Hero */}
      <section id="top" className="overflow-x-clip">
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
                  en="Customers order and pay on their phones, for collection or at the table. The order reaches the shop, and that is where Dan's work ends. We are starting with "
                  zh="顧客以手機下單及付款，可自取或於餐桌點餐。訂單送達店舖，Dan 的工作即告完成。我們先由"
                />
                <Link className="link" href="/takeaways">
                  <L en="takeaways" zh="外賣店" />
                </Link>
                <L en="." zh="開始。" />
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a className="btn btn-seal" href={site.demoUrl} target="_blank" rel="noopener noreferrer">
                  <L en="View the demo" zh="查看示範" />
                  <ArrowRight aria-hidden strokeWidth={2} />
                </a>
                <Link className="btn btn-line" href="/contact">
                  <L en="Get in touch" zh="與我們聯絡" />
                </Link>
              </div>
              <p className="mb-0 mt-4 text-sm leading-relaxed text-ink-soft">
                <L en={copy.heroNoteEn} zh={copy.heroNoteZh} />{" "}
                <a className="link whitespace-nowrap" href="#pricing">
                  <L en="See pricing" zh="查看價錢" />
                </a>
              </p>
            </div>
          </div>

          <figure className="hero-demo m-0 mt-8 min-[63.75rem]:mt-3" aria-labelledby="demo-cap">
            <figcaption id="demo-cap" className="sr-only">
              <L
                en="An animated illustration of Dan in use. It switches between demo shops. A customer adds a dish on the shop's ordering page, opens the bill and pays by card. The paid bill leaves the phone and joins the shop's order slips. On a wide screen the order also appears on the shop's orders board."
                zh="Dan 使用情況的動畫示意。畫面會在示範店舖之間轉換。顧客在店舖的下單網頁加入食品、打開賬單並以信用卡付款。已付的賬單離開手機，加入店舖的訂單單據。在闊螢幕上，訂單亦會出現在店舖的訂單板上。"
              />
            </figcaption>
            <HeroDemo qrs={qrs} />
          </figure>
        </div>
      </section>

      <UseCases />
      <OrderFlow />

      {/* Features */}
      <section id="features" className={section}>
        <div className={wrap}>
          <SectionHead eyebrow={<L en="What is included" zh="功能" />} title={<L en="What the shop works with each day" zh="店舖每天使用的功能" />} />
          <ul className="m-0 mt-12 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <li key={f.key} className="card reveal m-0 p-6 sm:p-7" style={{ ["--d" as string]: i % 3 }}>
                <Icon of={f.icon} />
                <h3 className="m-0 mt-5 text-xl font-semibold leading-tight tracking-[-0.015em]">{f.title}</h3>
                <div className="mt-2.5 grid gap-3 text-[0.9375rem] leading-relaxed text-ink-soft">{f.body}</div>
              </li>
            ))}
          </ul>

        </div>
      </section>

      <WorksWith />

      {/* Your business */}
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
          <ul className="m-0 mt-12 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {businesses.map((business, i) => (
              <li key={business.slug} className="m-0">
                <Link
                  href={`/${business.slug}`}
                  className="card reveal flex h-full flex-col p-6 no-underline transition-colors hover:border-line-strong"
                  style={{ ["--d" as string]: i }}
                >
                  {business.lead ? (
                    <p className="m-0 text-sm font-semibold text-seal">
                      <L en="Where we start" zh="我們由此開始" />
                    </p>
                  ) : null}
                  <h3 className={`m-0 text-xl font-semibold leading-tight tracking-[-0.015em] ${business.lead ? "mt-3" : ""}`}>
                    <L en={business.nameEn} zh={business.nameZh} />
                  </h3>
                  <p className="mb-0 mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
                    <L en={business.lineEn} zh={business.lineZh} />
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className={`border-t border-line bg-card ${section}`}>
        <div className={wrap}>
          <SectionHead eyebrow={<L en="Pricing" zh="價錢" />} title={<L en={copy.pricingTitleEn} zh={copy.pricingTitleZh} />}>
            <p className="m-0">
              <L en={copy.pricingLeadEn} zh={copy.pricingLeadZh} />
            </p>
          </SectionHead>

          <div className="card reveal mt-12 flex flex-col gap-8 p-7 sm:p-9 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h3 className="m-0 text-lg font-semibold">
                <L en="Free" zh="免費" />
              </h3>
              <p className="m-0 mt-6 flex items-baseline gap-2.5">
                <span className="text-6xl font-semibold leading-none tracking-[-0.04em] sm:text-7xl">{copy.freePrice}</span>
                <span className="text-lg font-medium text-ink-soft">
                  <L en="a month" zh="每月" />
                </span>
              </p>
              <p className="m-0 mt-3 text-[0.9375rem] font-medium text-ink-soft">
                <L en="No VAT charged." zh="不收取增值稅。" />
              </p>
            </div>
            <p className="m-0 max-w-md text-base leading-relaxed">
              <L en={copy.freeBodyEn} zh={copy.freeBodyZh} />
            </p>
            <div className="lg:shrink-0">
              <Link className="btn btn-seal" href="/contact">
                <L en="Get in touch" zh="與我們聯絡" />
              </Link>
            </div>
          </div>

          <div id="fee" className="card reveal mt-5 grid gap-8 p-7 sm:p-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-14">
            <div>
              <h3 className="m-0 text-lg font-semibold">
                <L en="Dan's fee" zh="Dan 的費用" />
              </h3>
              <p aria-hidden className="m-0 mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-6xl font-semibold leading-none tracking-[-0.04em] sm:text-7xl">{copy.figurePrimary}</span>
                {copy.figureSecondaryEn ? (
                  <span className="text-2xl font-semibold tracking-[-0.02em]">
                    <L en={copy.figureSecondaryEn} zh={copy.figureSecondaryZh} />
                  </span>
                ) : null}
              </p>
              <p className="m-0 mt-3 text-[0.9375rem] font-medium text-ink-soft">
                <L en={copy.figureCapEn} zh={copy.figureCapZh} />
              </p>
            </div>
            <div className="grid content-start gap-4 text-base leading-relaxed lg:border-l lg:border-line lg:pl-14">
              <p className="m-0">
                <L en={copy.feeBodyEn} zh={copy.feeBodyZh} />
              </p>
              {copy.feePromoEn ? (
                <p className="m-0 flex flex-col gap-2 rounded-xl bg-seal-soft p-4 sm:flex-row sm:items-baseline sm:gap-3">
                  <span className="shrink-0 text-[0.9375rem] font-semibold text-seal">
                    <L en="Launch offer" zh="推出優惠" />
                  </span>
                  <span className="font-medium">
                    <L en={copy.feePromoEn} zh={copy.feePromoZh} />
                  </span>
                </p>
              ) : null}
              <p className="m-0 text-[0.9375rem] text-ink-soft">
                <L en={copy.feeSettlementEn} zh={copy.feeSettlementZh} />
              </p>
            </div>
          </div>
        </div>
      </section>

      <MenuSetup />

      {/* Contact */}
      <section id="contact" className={`on-ink bg-ink text-paper ${section}`}>
        <div className={`${wrap} reveal`}>
          <div className="max-w-3xl">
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
        </div>
      </section>
    </SiteShell>
  );
}
