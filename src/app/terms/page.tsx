import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { termsChanged, termsParts } from "@/lib/website-terms";

/*
 * /terms (DAN-285): the terms for reading this website, with what it keeps on
 * a visitor's device. The words are in src/lib/website-terms.ts. An owner
 * accepts the terms for shops in the dashboard: they are not on this page.
 */

export const metadata: Metadata = {
  title: "Website terms and cookies | Dan",
  description: "The terms for using dan.partners, what this site keeps on your device, and how to stop your visits being counted.",
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow={{ en: "Website terms", zh: "網站條款" }}
      title={{ en: "Website terms and cookies", zh: "網站條款及 cookies" }}
      lead={{
        en: "For anyone who reads this website. If you own a shop on Dan, the terms for shops are in your dashboard.",
        zh: "適用於瀏覽本網站的人士。如你是使用 Dan 的店主，店舖條款載於你的管理介面。",
      }}
      parts={termsParts}
      changed={termsChanged}
    />
  );
}
