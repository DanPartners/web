import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { L } from "@/components/l";
import { PageTop } from "@/components/page-top";
import { SendMenu } from "@/components/send-menu";
import { ShopItem } from "@/components/shop-item";
import { SiteShell, wrap } from "@/components/site-frame";

export const metadata: Metadata = {
  title: "Contact us | Dan",
  description: "Tell Dan about your shop. Messages go to hello@dan.partners.",
};

export default function ContactPage() {
  return (
    <SiteShell page="contact">
      <PageTop
        bay="seal"
        nameEn="Contact us"
        nameZh="聯絡我們"
        title={<L en="Tell us about your shop." zh={"歡迎介紹\u200b你的店舖。"} />}
        items={
          <div className="trade-items">
            <ShopItem name="bell" sizes="(min-width: 64rem) 21rem, 56vw" />
          </div>
        }
      >
        <p className="lead mb-0 mt-5">
          <L
            en="We read every message, and reply in Cantonese, Mandarin or English. You can also try a demo shop first, without speaking to us."
            zh="我們會閱讀每則訊息，並以粵語、普通話或英語回覆。你亦可先試用示範店舖，無需先與我們通話。"
          />
        </p>
        <SendMenu className="lead mb-0 mt-3" />
      </PageTop>

      <section className="pb-20 lg:pb-28">
        <div className={`${wrap} grid items-start gap-5 pt-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-10 lg:pt-14`}>
          {/* Sent from the page itself, so it works where no email app opens (DAN-196). */}
          <div className="card flex flex-wrap items-center justify-between gap-4 p-5 sm:p-7 lg:col-start-2">
            <p className="m-0 font-semibold">
              <L en="Want Dan for your shop? Ask for an invite." zh="想在店舖使用 Dan？歡迎索取邀請。" />
            </p>
            <Link className="btn btn-ink btn-sm" href="/join">
              <L en="Get started" zh="開始使用" />
            </Link>
          </div>
          <div className="lg:col-start-1 lg:row-start-1">
            <ContactForm />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
