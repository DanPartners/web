import {
  ArrowRight,
  ArrowUpRight,
  Bike,
  Check,
  CreditCard,
  Globe,
  Languages,
  LayoutDashboard,
  QrCode,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { CounterDemo } from "@/components/counter-demo/counter-demo";
import { Diagram } from "@/components/diagram";
import { DemoQr } from "@/components/demo-qr";
import { L } from "@/components/l";
import { SectionHead, SiteShell, section, wrap } from "@/components/site-frame";
import { getPricing } from "@/lib/get-pricing";
import { pricingCopy } from "@/lib/pricing";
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

const channels: { key: string; icon: LucideIcon; title: React.ReactNode; body: React.ReactNode }[] = [
  {
    key: "page",
    icon: Globe,
    title: <L en="Your ordering page" zh="你的下單網頁" />,
    body: (
      <L
        en="Customers order on the shop's own page, at an address such as yourshop.dan.partners. Collection is the usual way. Delivery by the shop's own driver can be turned on."
        zh="顧客在店舖自己的網頁下單，網址例如 yourshop.dan.partners。自取是通常的方式。由店舖自己的司機外送，可另行開啟。"
      />
    ),
  },
  {
    key: "qr",
    icon: QrCode,
    title: <L en="QR ordering" zh="二維碼下單" />,
    body: (
      <L
        en="For collection, the shop has a skip-the-queue QR card. For table service, each table has its own QR code. A shop chooses one of these."
        zh="自取時，店舖有一張無須排隊的二維碼卡片。堂食時，每張餐桌各有二維碼。店舖只選擇其中一種。"
      />
    ),
  },
  {
    key: "pay",
    icon: CreditCard,
    title: <L en="Card payments" zh="信用卡付款" />,
    body: (
      <L
        en="Card payments through Dan use Stripe Connect on the shop's own Stripe account. The shop can also take payment in person or by bank transfer. Dan does not hold the money."
        zh="經 Dan 的信用卡付款使用 Stripe Connect，記入店舖自己的 Stripe 帳戶。店舖亦可收取到店付款或銀行轉帳。Dan 不代管款項。"
      />
    ),
  },
  {
    key: "board",
    icon: LayoutDashboard,
    title: <L en="The orders board" zh="訂單板" />,
    body: (
      <L
        en="The order arrives on the orders board. That is where Dan's job ends. A shop that keeps its own till can key the order in. Dan does not replace that till."
        zh="訂單送達訂單板，Dan 的工作即告完成。保留現有收銀機的店舖可把訂單輸入該收銀機。Dan 不會取代該收銀機。"
      />
    ),
  },
];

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
          en="The menu can be in English, Chinese or both. It records the UK's 14 allergens, and an item can be marked sold out. Customers confirm the allergens before they order."
          zh="餐牌可以英文、中文或兩者並列。餐牌記錄英國法定的 14 種致敏原，項目可標示為售罄。顧客下單前須確認致敏原。"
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
      <>
        <p className="m-0">
          <L
            en="You choose what is offered: card through Dan, payment in person, and bank transfer. Card payments settle to the shop."
            zh="你選擇開放的方式：經 Dan 的信用卡、到店付款，以及銀行轉帳。信用卡付款結算至店舖。"
          />
        </p>
        <p className="m-0">
          <L
            en="For a bank transfer, the customer sees the shop's account details and a reference. You confirm receipt before the order is treated as paid."
            zh="銀行轉帳時，顧客會看到店舖的帳戶資料及付款參考。你確認收款後，訂單方視為已付。"
          />
        </p>
      </>
    ),
  },
  {
    key: "delivery",
    icon: Bike,
    title: <L en="Collection and delivery" zh="自取及外送" />,
    body: (
      <p className="m-0">
        <L
          en="A shop chooses collection or table service. Delivery by the shop's own driver is a separate switch, with a fee and a minimum you set. Dan does not book a courier."
          zh="店舖選擇自取或堂食。由店舖自己的司機外送是另一項開關，費用及最低消費由你設定。Dan 不代訂速遞。"
        />
      </p>
    ),
  },
  {
    key: "languages",
    icon: Languages,
    title: <L en="Two languages" zh="雙語" />,
    body: (
      <p className="m-0">
        <L
          en="Menus are prepared in Chinese and English. The ordering page uses the colour and logo you set. The team works in Cantonese, Mandarin and English."
          zh="餐牌以中文及英文編製。下單網頁使用你設定的顏色及標誌。團隊以粵語、普通話及英語溝通。"
        />
      </p>
    ),
  },
];

const worksWith: { name: string; statusEn: string; statusZh: string; live: boolean }[] = [
  { name: "Stripe", statusEn: "Live", statusZh: "現已提供", live: true },
  { name: "Square", statusEn: "Coming soon", statusZh: "即將推出", live: false },
  { name: "SumUp POS", statusEn: "Coming soon", statusZh: "即將推出", live: false },
];

const dashboardName = "online.dan.partners | 網上單拍檔";

export const revalidate = 3600;

export default async function Home() {
  const copy = pricingCopy(await getPricing());
  const waHref = site.whatsapp.trim();
  const mailHref = site.email.trim() ? `mailto:${site.email.trim()}` : "";
  const hasContact = Boolean(waHref || mailHref);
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
                  <L en="View the demonstration" zh="查看示範" />
                  <ArrowRight aria-hidden strokeWidth={2} />
                </a>
                <a className="btn btn-line" href="#contact">
                  <L en="Get in touch" zh="與我們聯絡" />
                </a>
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
                en="An animated illustration of Dan in use. A customer pays for an order on their phone. The order appears on the shop's orders board, already paid by card."
                zh="Dan 使用情況的動畫示意。顧客在手機上為訂單付款。訂單隨即出現在店舖的訂單板上，並已以信用卡付款。"
              />
            </figcaption>
            <div aria-hidden>
              <CounterDemo />
            </div>
          </figure>
        </div>
      </section>

      {/* Product */}
      <section id="product" className={`border-t border-line bg-card ${section}`}>
        <div className={wrap}>
          <SectionHead
            eyebrow={<L en="The product" zh="產品" />}
            title={<L en="The shop's own ordering page" zh="店舖自己的下單網頁" />}
          >
            <p className="m-0">
              <L
                en="Dan takes the order and the payment. The order then reaches the shop's orders board. You choose collection or table service. Delivery by your own driver is a separate switch."
                zh="Dan 接收訂單及付款，訂單其後送達店舖的訂單板。你選擇自取或堂食。由你的司機外送是另一項開關。"
              />
            </p>
          </SectionHead>

          <ul className="m-0 mt-12 grid list-none grid-cols-1 gap-x-10 gap-y-10 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map((c, i) => (
              <li key={c.key} className="reveal m-0 border-t border-line-strong pt-6" style={{ ["--d" as string]: i }}>
                <Icon of={c.icon} />
                <h3 className="m-0 mt-5 text-xl font-semibold leading-tight tracking-[-0.015em]">{c.title}</h3>
                <p className="mb-0 mt-2 text-base leading-relaxed text-ink-soft">{c.body}</p>
              </li>
            ))}
          </ul>

          <div className="reveal mt-14 flex items-start gap-4 rounded-2xl bg-paper p-6 sm:items-center sm:p-7">
            <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-paper">
              <Check className="h-5 w-5" strokeWidth={2.25} />
            </span>
            <p className="m-0 text-lg font-medium leading-snug">
              <L
                en="There is nothing to install in the shop. Dan does not replace the till. The orders board opens in a browser, and the till you already have can stay."
                zh="店舖無需安裝任何設備。Dan 不會取代收銀機。訂單板在瀏覽器中開啟，你現有的收銀機可以保留。"
              />
            </p>
          </div>
        </div>
      </section>

      {/* Your business */}
      <section id="business" className={section}>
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

      {/* Features */}
      <section id="features" className={`border-t border-line bg-card ${section}`}>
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

          <div className="reveal mt-20 max-w-3xl lg:mt-28">
            <p className="eyebrow m-0">
              <L en="After the order" zh="訂單送出之後" />
            </p>
            <h3 className="title m-0 mt-4">
              <L en="The customer can follow it" zh="顧客可以追蹤訂單" />
            </h3>
            <p className="lead mb-0 mt-5">
              <L
                en="The order has a private link. While that page is open, it shows when the order is ready, with the number to give at the counter. Dan does not send a text. If the page was closed, the menu on that phone shows the open order until it is collected, cancelled or rejected."
                zh="每張訂單有一個專用連結。該頁面開啟時，會顯示訂單何時可取，以及在櫃檯出示的編號。Dan 不會發送短訊。若頁面已關閉，該手機上的餐牌會顯示尚未完成的訂單，直至訂單已取、取消或被拒絕。"
              />
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className={`border-y border-line bg-paper-deep ${section}`}>
        <div className={wrap}>
          <SectionHead
            eyebrow={<L en="How it works" zh="運作方式" />}
            title={<L en="From the phone to the shop" zh="由手機到店舖" />}
          >
            <p className="m-0">
              <L
                en="The customer orders and pays on their phone. The order reaches the orders board. That is where Dan's work ends."
                zh="顧客以手機下單及付款。訂單送達訂單板。Dan 的工作即告完成。"
              />
            </p>
          </SectionHead>
          <div className="reveal mt-12">
            <Diagram />
          </div>
          <p className="reveal mb-0 mt-8 max-w-3xl text-base leading-relaxed text-ink-soft">
            <L
              en={`You open the orders board in a browser at ${dashboardName}. The shop needs its internet connection. Dan does not keep taking orders when that connection, or the Dan cloud, is unavailable.`}
              zh={`請在瀏覽器開啟訂單板：${dashboardName}。店舖需要自己的網絡連接。網絡或 Dan 雲端未能使用時，Dan 不能繼續接收新訂單。`}
            />
          </p>
        </div>
      </section>

      {/* Works with */}
      <section id="works-with" className={section} aria-labelledby="works-with-title">
        <div className={wrap}>
          <SectionHead
            eyebrow={<L en="Works with" zh="配合使用" />}
            title={
              <span id="works-with-title">
                <L en="Payments and tills" zh="付款及收銀機" />
              </span>
            }
          >
            <p className="m-0">
              <L
                en="Card payments through Dan use Stripe today. The shop connects its own Stripe account. Other till providers are named here only with their present status."
                zh="目前經 Dan 的信用卡付款使用 Stripe。店舖連接自己的 Stripe 帳戶。其他收銀機供應商只按其目前狀況列明。"
              />
            </p>
          </SectionHead>
          <ul className="m-0 mt-10 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-3">
            {worksWith.map((item) => (
              <li key={item.name} className="card reveal m-0 flex items-center justify-between gap-4 p-6">
                <h3 className="m-0 text-xl font-semibold tracking-[-0.015em]">{item.name}</h3>
                <span
                  className={
                    item.live
                      ? "shrink-0 rounded-full bg-seal-soft px-3 py-1 text-sm font-semibold text-seal"
                      : "shrink-0 rounded-full border border-line-strong px-3 py-1 text-sm font-semibold text-ink-soft"
                  }
                >
                  <L en={item.statusEn} zh={item.statusZh} />
                </span>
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
              <a className="btn btn-seal" href="#contact">
                <L en="Get in touch" zh="與我們聯絡" />
              </a>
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

      {/* Demo */}
      <section id="demo" className={section}>
        <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2 lg:gap-16`}>
          <div className="reveal">
            <p className="eyebrow m-0">
              <L en="Demonstration" zh="示範" />
            </p>
            <h2 className="title m-0 mt-4">
              <L en="Try the demonstration" zh="試用示範" />
            </h2>
            <p className="lead mb-0 mt-5">
              <L
                en="The demonstration opens on the orders board, so you can see an order as it reaches the shop."
                zh="示範會打開訂單板，以便查看訂單送達店舖時的情況。"
              />
            </p>
            <div className="mt-7">
              <a className="btn btn-seal" href={site.demoUrl} target="_blank" rel="noopener noreferrer">
                <L en="View the demonstration" zh="查看示範" />
                <ArrowUpRight aria-hidden strokeWidth={2} />
              </a>
            </div>
          </div>
          <div className="reveal flex flex-col gap-6 rounded-2xl bg-paper p-6 sm:flex-row sm:items-center sm:p-8" data-testid="order-demo" style={{ ["--d" as string]: 1 }}>
            <DemoQr url={site.orderDemoUrl} label="QR code for the demonstration shop's ordering page" />
            <div>
              <h3 className="m-0 text-xl font-semibold leading-tight tracking-[-0.015em]">
                <L en="Order as a customer" zh="以顧客身分下單" />
              </h3>
              <p className="mb-0 mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
                <L
                  en="Scan with your phone to order at the demonstration shop. It is a collection order. Nothing is charged, and no order is sent to a real shop."
                  zh="請用手機掃描，在示範店舖下單。此為自取訂單。不會扣款，亦不會把訂單送到真實店舖。"
                />
              </p>
              <p className="mb-0 mt-3 text-[0.9375rem]">
                <a className="link" href={site.orderDemoUrl} target="_blank" rel="noopener noreferrer">
                  <L en="Or open order.dan.partners/demo" zh="或開啟 order.dan.partners/demo" />
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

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
              {!hasContact && (
                <a className="btn btn-paper" href={site.slashieUrl} target="_blank" rel="noopener noreferrer">
                  <L en="Contact Slashie Ltd" zh="聯絡 Slashie Ltd" />
                  <ArrowUpRight aria-hidden strokeWidth={2} />
                </a>
              )}
              <a className="btn border-paper/30 text-paper hover:border-paper hover:bg-paper/10" href={site.demoUrl} target="_blank" rel="noopener noreferrer">
                <L en="View the demonstration" zh="查看示範" />
              </a>
            </div>
            {!hasContact && (
              <p className="mb-0 mt-5 text-[0.9375rem] text-paper/70">
                <L
                  en="Dan Partners is a trading name of Slashie Ltd. Enquiries about Dan can be made through Slashie Ltd."
                  zh="Dan Partners 是 Slashie Ltd 的商號。有關 Dan 的查詢，可透過 Slashie Ltd 提出。"
                />
              </p>
            )}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
