import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { privacyChanged, privacyParts } from "@/lib/privacy-notice";

/*
 * /privacy (DAN-196, DAN-285): how Dan uses the information of everyone it
 * holds any about. The words are in src/lib/privacy-notice.ts.
 */

export const metadata: Metadata = {
  title: "How we use your information | Dan",
  description: "What Dan does with your information when you order from a shop, try a demo, own a shop or ask to join, how long we keep it, and how to have it removed.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow={{ en: "Privacy", zh: "私隱" }}
      title={{ en: "How we use your information", zh: "我們如何使用你的資料" }}
      lead={{
        en: "For everyone who orders from a shop on Dan, tries a demo, owns a shop, asks to join or writes to us.",
        zh: "適用於向使用 Dan 的店舖下單、試用示範店舖、擁有店舖、申請加入或聯絡我們的人士。",
      }}
      parts={privacyParts}
      changed={privacyChanged}
    />
  );
}
