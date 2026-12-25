import type { Metadata } from "next";
import { EatIn } from "@/components/eat-in";
import { L } from "@/components/l";
import { MenuSetup } from "@/components/menu-setup";
import { OrderFlow } from "@/components/order-flow";
import { SiteShell, wrap } from "@/components/site-frame";
import { UseCases } from "@/components/use-cases";
import { WorksWith } from "@/components/works-with";
import { shareImage } from "@/lib/share-image";

/*
 * /how-it-works (DAN-151): the detail the home page sums up. The use cases,
 * the steps in full, eat-in and counters, what Dan works with, and getting
 * started. The parts are the ones the home page used to show, unchanged.
 * DRAFT zh, as elsewhere.
 */

const title = "How it works | Dan";
const description =
  "How Dan works for small UK food businesses: customers order and pay on their phones, the order reaches the shop's tablet or phone, and the till stays.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, siteName: "Dan", locale: "en_GB", type: "website", images: [shareImage] },
  twitter: { card: "summary_large_image", images: [shareImage] },
};

const parts = [
  { hash: "uses", en: "Use cases", zh: "使用方式" },
  { hash: "how", en: "The steps", zh: "步驟" },
  { hash: "eat-in", en: "Eat-in and counters", zh: "堂食及櫃檯" },
  { hash: "works-with", en: "Works with", zh: "配合使用" },
  { hash: "setup", en: "Getting started", zh: "開始使用" },
];

export default function HowItWorksPage() {
  return (
    <SiteShell page="how-it-works">
      <section id="top" className="overflow-x-clip">
        <div className={`${wrap} py-16 lg:py-24`}>
          <div className="max-w-3xl">
            <p className="eyebrow m-0">
              <L en="How it works" zh="運作方式" />
            </p>
            <h1 className="display m-0 mt-4">
              <L en="Paid orders reach the shop. Your till can stay." zh="已付款的訂單送到店舖。收銀機可以保留。" />
            </h1>
            <p className="lead mb-0 mt-5">
              <L
                en="Customers order and pay on their phones, for collection or at the table. Dan brings the order to the shop. Making it, handing it over and looking after the customer are the shop's own work. Try a live demo shop first if you want to see it before you talk to us."
                zh="顧客以手機下單及付款，可自取或於餐桌點餐。Dan 將訂單送達店舖。準備、交付及照顧顧客，均由店舖負責。如想先了解，可先試用示範店舖，無需先與我們通話。"
              />
            </p>
            <nav aria-label="On this page" className="mt-7 flex flex-wrap gap-2">
              {parts.map((part) => (
                <a key={part.hash} className="btn btn-line btn-sm" href={`#${part.hash}`}>
                  <L en={part.en} zh={part.zh} />
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      <UseCases />
      <OrderFlow />
      <EatIn />
      <WorksWith />
      <MenuSetup />
    </SiteShell>
  );
}
