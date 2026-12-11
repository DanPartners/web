import {
  BarChart3,
  Bike,
  Check,
  CreditCard,
  HeartHandshake,
  LayoutDashboard,
  Package,
  Smartphone,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { DanMcp } from "@/components/dan-mcp";
import { EatIn } from "@/components/eat-in";
import { FeeBreakdown } from "@/components/fee-breakdown";
import { HeroDemo } from "@/components/hero-demo";
import { HeroCtas, HeroShopProvider } from "@/components/hero-shop";
import { L } from "@/components/l";
import { MenuSetup } from "@/components/menu-setup";
import { OrderFlow } from "@/components/order-flow";
import { SectionHead, SiteShell, section, wrap } from "@/components/site-frame";
import { UseCases } from "@/components/use-cases";
import { WorksWith } from "@/components/works-with";
import { demos } from "@/lib/demos";
import type { FeatureSlug } from "@/lib/features";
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

type FeatureBadge = "pro" | "soon";

const features: {
  key: string;
  icon: LucideIcon;
  title: React.ReactNode;
  body: React.ReactNode;
  badges?: FeatureBadge[];
  /** Its page under /features (DAN-148). */
  slug?: FeatureSlug;
}[] = [
  {
    key: "board",
    slug: "orders-board",
    icon: LayoutDashboard,
    title: <L en="Orders board" zh="訂單板" />,
    body: (
      <p className="m-0">
        <L
          en="The shop opens its orders in the browser on any phone or tablet. There is no software or app to install. Every shop has the same board: New, Preparing, Ready and Served. New is split in two: To pay, for an order to pay at the counter, and Paid."
          zh="店舖收到的訂單可在任何手機或平板電腦的瀏覽器中開啟，無需安裝軟件或應用程式。每間店舖使用同一個訂單板：新單、準備中、可取及已奉上。新單分為兩部分：未付款（到櫃檯付款的訂單）及已付款。"
        />
      </p>
    ),
  },
  {
    key: "menu",
    slug: "menu-and-allergens",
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
    slug: "menu-and-allergens",
    icon: Check,
    title: <L en="Options, extras and discounts" zh="選項、附加項目及折扣" />,
    body: (
      <p className="m-0">
        <L
          en="An item can have choices, such as a size. An extra can be added to an item. A charge or a discount can apply to the whole bill. On Dan Pro, the shop can also make promo codes for customers to type at checkout."
          zh="項目可設選項，例如大小。附加項目可加到個別食品。整張賬單可設附加費或折扣。使用 Dan Pro 的店舖亦可設立優惠碼，供顧客結賬時輸入。"
        />
      </p>
    ),
  },
  {
    key: "pay",
    slug: "ways-to-pay",
    icon: CreditCard,
    title: <L en="Ways to pay" zh="付款方式" />,
    body: (
      <p className="m-0">
        <L
          en="You choose what is offered: card through Dan, paying at the counter, and bank transfer. An order to pay at the counter is paid first, and the shop starts it once it is paid. Delivery is paid online. For a bank transfer, the customer sees the shop's account details and a reference, and you confirm receipt before the order is treated as paid."
          zh="你選擇開放的方式：經 Dan 的銀行卡、到櫃檯付款，以及銀行轉帳。到櫃檯付款須先付款，店舖收款後才開始準備訂單。外送須於網上付款。銀行轉帳時，顧客會看到店舖的帳戶資料及付款參考；你確認收款後，訂單方視為已付。"
        />
      </p>
    ),
  },
  {
    key: "delivery",
    slug: "delivery",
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
    slug: "order-tracking",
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
  {
    key: "sales",
    slug: "sales",
    icon: BarChart3,
    title: <L en="Sales" zh="銷售" />,
    body: (
      <p className="m-0">
        <L
          en="On the Sales page, for today and this week, the shop can see takings, the number of orders, the average bill, the split between collection, delivery and eat in, the best sellers, and what has been paid in person versus what is still to pay. More detailed sales analytics, plus reports and exports, are coming soon with Dan Pro."
          zh="在銷售頁面，店舖可查看今日及本週的營業額、訂單數量、平均消費、自取、外送與堂食的比例、熱賣項目，以及已到店付款與尚待付款的金額。更詳細的銷售分析，以及報告與匯出功能，即將隨 Dan Pro 推出。"
        />
      </p>
    ),
  },
  {
    key: "stock",
    slug: "stock-counts",
    icon: Package,
    title: <L en="Stock counts" zh="存貨數量" />,
    badges: ["pro"],
    body: (
      <p className="m-0">
        <L
          en="Set how many you have. The item goes off the menu automatically when they are sold."
          zh="設定你有多少份。售完後，該項會自動從餐牌下架。"
        />
      </p>
    ),
  },
  {
    key: "loyalty",
    icon: HeartHandshake,
    title: <L en="Loyalty and stamp cards" zh="會員計劃及印花卡" />,
    badges: ["soon", "pro"],
    body: (
      <p className="m-0">
        <L
          en="For your regular customers, to bring them back."
          zh="為熟客而設，吸引他們再次光臨。"
        />
      </p>
    ),
  },
];

export const revalidate = 3600;

export default async function Home() {
  const pricing = await getPricing();
  const copy = pricingCopy(pricing);
  const qrs = await Promise.all(demos.map((shop) => qrSvg(shop.href)));
  const waHref = site.whatsapp.trim();
  const mailHref = site.email.trim() ? `mailto:${site.email.trim()}` : "";
  return (
    <SiteShell home>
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
                  <a className="link whitespace-nowrap" href="#pricing">
                    <L en="See pricing" zh="查看價錢" />
                  </a>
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

      <UseCases />
      <OrderFlow />

      {/* Features */}
      <section id="features" className={section}>
        <div className={wrap}>
          <SectionHead eyebrow={<L en="What is included" zh="功能" />} title={<L en="What the shop works with each day" zh="店舖每天使用的功能" />} />
          <ul className="m-0 mt-12 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <li key={f.key} className="card reveal m-0 p-6 sm:p-7" style={{ ["--d" as string]: i % 3 }}>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <Icon of={f.icon} />
                  {f.badges?.length ? (
                    <div className="flex flex-wrap gap-1.5">
                      {f.badges.includes("soon") ? (
                        <span className="plan-badge plan-badge--soon">
                          <L en="Coming soon" zh="即將推出" />
                        </span>
                      ) : null}
                      {f.badges.includes("pro") ? (
                        <span className="plan-badge">
                          <L en="Dan Pro" zh="Dan Pro" />
                        </span>
                      ) : null}
                    </div>
                  ) : null}
                </div>
                <h3 className="m-0 mt-5 text-xl font-semibold leading-tight tracking-[-0.015em]">
                  {f.slug ? (
                    <Link className="feature-title-link" href={`/features/${f.slug}`}>
                      {f.title}
                    </Link>
                  ) : (
                    f.title
                  )}
                </h3>
                <div className="mt-2.5 grid gap-3 text-[0.9375rem] leading-relaxed text-ink-soft">{f.body}</div>
              </li>
            ))}
          </ul>

          <div className="reveal mt-10">
            <Link className="btn btn-line" href="/features">
              <L en="See all features" zh="查看所有功能" />
            </Link>
          </div>
        </div>
      </section>

      <EatIn />

      <DanMcp />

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

          <FeeBreakdown pricing={pricing} />

          {/* Dan Pro's price is undecided: name features, never a price. */}
          <p className="reveal m-0 mt-8 max-w-3xl text-[0.9375rem] leading-relaxed text-ink-soft" data-testid="pro-note">
            <L
              en="Dan Pro, a paid plan with more, is on the way. It includes an AI assistant and Dan MCP, stock counts, promo codes, kitchen screens, calls from tables, menu languages, and your own web address, such as yourshop.dan.partners or your own domain. Loyalty and stamp cards are coming with Dan Pro. To find out more, "
              zh="Dan Pro 付費計劃即將推出，功能更多，包括 AI 助手及 Dan MCP、存貨數量、優惠碼、廚房畫面、餐桌召喚、餐牌語言，以及店舖專屬網址（例如 yourshop.dan.partners 或你自己的域名）。會員計劃及印花卡亦即將隨 Dan Pro 推出。如欲了解更多，"
            />
            <Link className="link" href="/contact">
              <L en="talk to us" zh="歡迎與我們聯絡" />
            </Link>
            <L en="." zh="。" />
          </p>

          <div className="reveal mt-6">
            <Link className="btn btn-seal" href="/contact">
              <L en="Get in touch" zh="與我們聯絡" />
            </Link>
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
