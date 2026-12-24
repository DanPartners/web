import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { L } from "@/components/l";
import { SendMenu } from "@/components/send-menu";
import { SectionHead, SiteShell, section, wrap } from "@/components/site-frame";

export const metadata: Metadata = {
  title: "Contact us | Dan",
  description: "Tell Dan about your shop. Messages go to hello@dan.partners.",
};

export default function ContactPage() {
  return (
    <SiteShell page="contact">
      <section className={section}>
        <div className={wrap}>
          <SectionHead main eyebrow={<L en="Contact" zh="聯絡" />} title={<L en="Contact us" zh="聯絡我們" />}>
            <p className="m-0">
              <L
                en="Tell us about your shop. We read every message, and we reply in Cantonese, Mandarin or English. If you would rather look first, the live demo shops need no call."
                zh="請告訴我們你的店舖。我們會閱讀每則訊息，並以粵語、普通話或英語回覆。如想先自行查看，示範店舖無需通話。"
              />
            </p>
            <SendMenu className="m-0" />
          </SectionHead>
          {/* Sent from the page itself, so it works where no email app opens (DAN-196). */}
          <div className="card mt-8 flex max-w-xl flex-wrap items-center justify-between gap-4 p-5 sm:p-7">
            <p className="m-0 font-semibold">
              <L en="Want Dan for your shop? Ask for an invite." zh="想在店舖使用 Dan？歡迎索取邀請。" />
            </p>
            <Link className="btn btn-ink btn-sm" href="/join">
              <L en="Get started" zh="開始使用" />
            </Link>
          </div>
          <ContactForm />
        </div>
      </section>
    </SiteShell>
  );
}
