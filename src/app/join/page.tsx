import type { Metadata } from "next";
import { JoinForm } from "@/components/join-form";
import { L } from "@/components/l";
import { ShopItem } from "@/components/shop-item";
import { SectionHead, SiteShell, section, wrap } from "@/components/site-frame";
import { shareImage } from "@/lib/share-image";

/*
 * /join (DAN-196): where Get started goes, and where a shop asks for an
 * invite. It was on online.dan.partners before. DRAFT zh, as elsewhere.
 */

const title = "Get started with Dan";
const description = "Leave your email and Dan will send you an invite. Online orders and payments for small UK businesses. Set-up is free for now.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, siteName: "Dan", locale: "en_GB", type: "website", images: [shareImage] },
  twitter: { card: "summary_large_image", images: [shareImage] },
};

const next = [
  { en: "We email you an invite.", zh: "我們以電郵送上邀請。" },
  {
    en: "You send us your menu. We build it online and make pictures of your items with AI.",
    zh: "你把餐牌交給我們。我們會建立網上餐牌，並以 AI 為你的項目製作圖片。",
  },
  { en: "You check everything, then open your shop.", zh: "你核對一切後，即可開店接單。" },
];

export default function JoinPage() {
  return (
    <SiteShell page="join">
      <section className={section}>
        <div className={`${wrap} grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:grid-rows-[auto_1fr]`}>
          <SectionHead main title={<L en="Get started with Dan" zh="開始使用 Dan" />}>
            <p className="m-0">
              <L
                en="Leave your email and we will send you an invite. If you like, tell us about your shop too."
                zh="留下電郵地址，我們會向你送上邀請。如願意，亦可介紹你的店舖。"
              />
            </p>
          </SectionHead>
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <JoinForm />
          </div>
          <div className="mt-4 lg:mt-2">
            <h2 className="m-0 text-lg font-semibold tracking-[-0.01em]">
              <L en="What happens next" zh="接下來" />
            </h2>
            <ol className="m-0 mt-4 grid list-none gap-4 p-0">
              {next.map((step, i) => (
                <li key={step.en} className="flex items-start gap-3.5">
                  <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-seal-soft text-sm font-semibold text-seal-deep">
                    {i + 1}
                  </span>
                  <span className="pt-0.5 leading-relaxed">
                    <L en={step.en} zh={step.zh} />
                  </span>
                </li>
              ))}
            </ol>
            <p className="mb-0 mt-5 text-[0.9375rem] text-ink-soft">
              <L en="Set-up is free for now." zh="設定服務現時免費。" />
            </p>
            {/* Your shop, open: only where there is room beside the form. A phone does not load it. */}
            <div className="mt-14 h-80 pl-6 max-lg:hidden">
              <ShopItem name="stall" sizes="18rem" lazy />
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
