import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { L } from "@/components/l";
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
          <SectionHead eyebrow={<L en="Contact" zh="聯絡" />} title={<L en="Contact us" zh="聯絡我們" />}>
            <p className="m-0">
              <L
                en="Tell us about your shop. We read every message, and we reply in Cantonese, Mandarin or English. If you would rather look first, the live demo shops need no call."
                zh="請告訴我們你的店舖。我們會閱讀每則訊息，並以粵語、普通話或英語回覆。如想先自行查看，示範店舖無需通話。"
              />
            </p>
          </SectionHead>
          <ContactForm />
        </div>
      </section>
    </SiteShell>
  );
}
