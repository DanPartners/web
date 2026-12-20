import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { DanMcp } from "@/components/dan-mcp";
import { FeatureTile } from "@/components/feature-icon";
import { FeatureCard, ProBadge } from "@/components/feature-page";
import { L } from "@/components/l";
import { SectionHead, SiteShell, section, wrap } from "@/components/site-frame";
import { comingWithPro, featureGroups, featuresIn } from "@/lib/features";
import { shareImage } from "@/lib/share-image";
import { site } from "@/site";

/*
 * /features (DAN-148): everything Dan does today, each with a page of its
 * own, then what is decided for Dan Pro but not built. DRAFT zh, as elsewhere.
 */

const title = "Features | Dan";
const description =
  "Everything Dan does today for small UK food businesses: ordering pages, table ordering, the orders board, kitchen printing, Dan Pro and more.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, siteName: "Dan", locale: "en_GB", type: "website", images: [shareImage] },
  twitter: { card: "summary_large_image", images: [shareImage] },
};

const backgrounds = ["", "border-t border-line bg-card", "border-y border-line bg-paper-deep"];

export default function FeaturesPage() {
  return (
    <SiteShell page="features">
      <section id="top" className="overflow-x-clip">
        <div className={`${wrap} py-16 lg:py-24`}>
          <div className="max-w-3xl">
            <p className="eyebrow m-0">
              <L en="Features" zh="功能" />
            </p>
            <h1 className="display m-0 mt-4">
              <L en="What the shop gets on a normal service" zh="店舖在日常營業中得到甚麼" />
            </h1>
            <p className="lead mb-0 mt-5">
              <L
                en="Customers order and pay on their phones. The paid order reaches the board, and kitchen tickets can print in English, Chinese, or both. These are the features built and working now, each with a page of its own. Features marked Dan Pro are part of Dan Pro, a paid plan with more, which is on the way."
                zh="顧客以手機下單及付款。已付款的訂單送到訂單板，廚房單據可列印英文、中文或兩者。以下是現已推出並可使用的功能，每項均有專頁介紹。標示 Dan Pro 的功能，屬於即將推出、功能更多的 Dan Pro 付費計劃。"
              />
            </p>
            <nav aria-label="On this page" className="mt-7 flex flex-wrap gap-2">
              {featureGroups.map((group) => (
                <a key={group.key} className="btn btn-ink btn-sm" href={`#${group.key}`}>
                  <L en={group.nameEn} zh={group.nameZh} />
                </a>
              ))}
              <a className="btn btn-ink btn-sm" href="#mcp">
                <L en="Dan MCP" zh="Dan MCP" />
              </a>
              <a className="btn btn-ink btn-sm" href="#coming">
                <L en="Coming soon" zh="即將推出" />
              </a>
            </nav>
          </div>
        </div>
      </section>

      {featureGroups.map((group, i) => (
        <section
          key={group.key}
          id={group.key}
          className={`scroll-mt-16 ${backgrounds[i] ?? ""} ${section}`}
          aria-labelledby={`${group.key}-title`}
        >
          <div className={wrap}>
            <SectionHead
              eyebrow={<L en={group.nameEn} zh={group.nameZh} />}
              title={
                <span id={`${group.key}-title`}>
                  <L en={group.titleEn} zh={group.titleZh} />
                </span>
              }
            >
              <p className="m-0">
                <L en={group.lineEn} zh={group.lineZh} />
              </p>
            </SectionHead>
            <ul className="m-0 mt-12 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2 lg:grid-cols-3">
              {featuresIn(group.key).map((feature) => (
                <li key={feature.slug} className="m-0">
                  <FeatureCard feature={feature} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      {/* Dan MCP, which was on the home page before DAN-151. */}
      <DanMcp />

      <section id="coming" className={`scroll-mt-16 border-t border-line ${section}`} aria-labelledby="coming-title">
        <div className={wrap}>
          <SectionHead
            eyebrow={<L en="Coming with Dan Pro" zh="即將隨 Dan Pro 推出" />}
            title={
              <span id="coming-title">
                <L en="Coming soon" zh="即將推出" />
              </span>
            }
          >
            <p className="m-0">
              <L
                en="Decided for Dan Pro, and not built yet. Each gets a page here once it is ready."
                zh="已確定納入 Dan Pro，但尚未推出。推出後，每項都會在此設有專頁。"
              />
            </p>
          </SectionHead>
          <ul className="m-0 mt-12 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {comingWithPro.map((item) => (
              <li key={item.key} className="card m-0 p-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <FeatureTile coming={item.key} small />
                  <div className="flex flex-wrap gap-1.5">
                    <span className="plan-badge plan-badge--soon">
                      <L en="Coming soon" zh="即將推出" />
                    </span>
                    <ProBadge />
                  </div>
                </div>
                <h3 className="m-0 mt-4 text-lg font-semibold leading-snug tracking-[-0.01em]">
                  <L en={item.nameEn} zh={item.nameZh} />
                </h3>
                <p className="mb-0 mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
                  <L en={item.lineEn} zh={item.lineZh} />
                </p>
              </li>
            ))}
          </ul>

          <div className="reveal mt-14 flex flex-wrap gap-3">
            <a className="btn btn-seal" href={site.demoUrl} target="_blank" rel="noopener noreferrer">
              <L en="View the demo" zh="查看示範" />
              <ArrowRight aria-hidden strokeWidth={2} />
            </a>
            <Link className="btn btn-ink" href="/contact">
              <L en="Get in touch" zh="與我們聯絡" />
            </Link>
          </div>
          <p className="mb-0 mt-5 text-[0.9375rem]">
            <Link className="link" href="/pricing">
              <L en="See pricing" zh="查看價錢" />
            </Link>
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
