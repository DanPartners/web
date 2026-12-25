import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { DashboardLink } from "@/components/dashboard-link";
import { DanMcp } from "@/components/dan-mcp";
import { FeatureGroupList } from "@/components/feature-list";
import { L } from "@/components/l";
import { PageTop } from "@/components/page-top";
import { ShopItem } from "@/components/shop-item";
import { SiteShell, wrap } from "@/components/site-frame";
import { comingWithPro, featureGroups } from "@/lib/features";
import { shareImage } from "@/lib/share-image";
import { site } from "@/site";

/*
 * /features (DAN-148): everything Dan does today, by the job it does for the
 * shop (DAN-223). Each job opens with one real picture and lists the rest in a
 * line each. Every feature has a page of its own. DRAFT zh, as elsewhere.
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

/** This page is a list to run down, so its parts stand a little closer than elsewhere on the site. */
const part = "py-12 lg:py-20";
const deepPart = `bg-paper-deep ${part}`;

/** "a, b and c", as each language writes a list. */
const comingEn = `${comingWithPro.slice(0, -1).map((item) => item.nameEn).join(", ")} and ${comingWithPro.at(-1)?.nameEn}`;
const comingZh = `${comingWithPro.slice(0, -1).map((item) => item.nameZh).join("、")}及${comingWithPro.at(-1)?.nameZh}`;

export default function FeaturesPage() {
  return (
    <SiteShell page="features">
      <PageTop
        bay="paper"
        nameEn="Features"
        nameZh="功能"
        title={<L en="What your shop gets with Dan" zh={"Dan 為店舖\u200b提供的功能"} />}
        items={
          <div className="trade-items">
            <ShopItem name="order-pad" sizes="(min-width: 64rem) 21rem, 56vw" />
          </div>
        }
      >
        <p className="lead mb-0 mt-5">
          <L
            en="Everything here is built, and you can try much of it in a demo shop. Dan opens by invitation. What is marked Dan Pro is part of a paid plan that is not on sale yet."
            zh="以下功能均已完成開發，其中不少可在示範店舖試用。Dan 現時以邀請方式開放。標示 Dan Pro 的功能屬於付費計劃，暫未發售。"
          />
        </p>
        <nav aria-label="On this page" className="mt-7 flex flex-wrap gap-2">
          {featureGroups.map((group) => (
            <a key={group.key} className="btn btn-line btn-sm" href={`#${group.key}`}>
              <L en={group.nameEn} zh={group.nameZh} />
            </a>
          ))}
        </nav>
      </PageTop>

      {featureGroups.map((group, i) => (
        <section key={group.key} id={group.key} className={i % 2 ? deepPart : part} aria-labelledby={`${group.key}-title`}>
          <div className={wrap}>
            <div className="reveal">
              <h2 id={`${group.key}-title`} className="title m-0">
                <L en={group.titleEn} zh={group.titleZh} />
              </h2>
            </div>
            <FeatureGroupList group={group} />
          </div>
        </section>
      ))}

      {/* Dan MCP, which was on the home page before DAN-151. */}
      <DanMcp className={part} />

      <section id="coming" className={deepPart}>
        <div className={wrap}>
          <p className="reveal m-0 flex max-w-3xl flex-wrap items-center gap-x-3 gap-y-2 text-base leading-relaxed">
            <span className="plan-badge plan-badge--soon">
              <L en="Coming soon" zh="即將推出" />
            </span>
            <span>
              <L en={`With Dan Pro: ${comingEn}.`} zh={`隨 Dan Pro 推出：${comingZh}。`} />
            </span>
          </p>
          <div className="reveal mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <DashboardLink className="btn btn-seal" href={site.demoUrl}>
              <L en="Open the demo dashboard" zh="開啟示範管理介面" />
              <ArrowRight aria-hidden strokeWidth={2} />
            </DashboardLink>
            <Link className="link font-medium" href="/pricing#plans">
              <L en="Compare the plans" zh="比較各計劃" />
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
