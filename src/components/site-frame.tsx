import Link from "next/link";
import { VisitChoice } from "@/components/count-visits";
import { DashboardLink } from "@/components/dashboard-link";
import { HeaderNav, type HeaderEntry } from "@/components/header-nav";
import { BusinessPanel, FeaturesPanel } from "@/components/header-panels";
import { L } from "@/components/l";
import { LangSwitch } from "@/components/lang-switch";
import { DanMark } from "@/components/mark";
import { PageStage } from "@/components/page-motion";
import { SiteHead } from "@/components/site-head";
import { SiteMenu } from "@/components/site-menu";
import { headerNav, type SitePage } from "@/lib/site-pages";
import { visitWords } from "@/lib/visits";
import { site } from "@/site";

/** 1160px of content. From 1020px the side padding matches the hero demo's gutter. */
export const wrap = "mx-auto w-full max-w-[77.5rem] px-5 sm:px-6 min-[63.75rem]:px-10";
export const section = "py-20 lg:py-28";
/** A page's parts take turns on two tones of paper, with no line between them. White is only ever a card. */
export const deepSection = `bg-paper-deep ${section}`;

function href(home: boolean, hash: string) {
  return home ? `#${hash}` : `/#${hash}`;
}

/** `main` is for a page that opens with it: the title is then the page's one main heading. */
export function SectionHead({ main = false, title, children }: { main?: boolean; title: React.ReactNode; children?: React.ReactNode }) {
  const Title = main ? "h1" : "h2";
  return (
    <div className="reveal max-w-3xl">
      <Title className="title m-0">{title}</Title>
      {children ? <div className="lead mt-5 grid gap-3">{children}</div> : null}
    </div>
  );
}

/** The same five links for the header on a computer. Two of them open a panel. */
function headerEntries(home: boolean, page?: SitePage): HeaderEntry[] {
  return headerNav.map((item) => {
    const key = "page" in item ? item.page : item.hash;
    return {
      key,
      en: item.en,
      zh: item.zh,
      href: "page" in item ? `/${item.page}` : href(home, item.hash),
      current: key === page,
      panel: key === "features" ? <FeaturesPanel /> : key === "business" ? <BusinessPanel /> : undefined,
    };
  });
}

/** The five links, in the header's menu on a phone or a tablet. */
function NavLinks({ home, page }: { home: boolean; page?: SitePage }) {
  return headerNav.map((item) => (
    <Link
      key={item.en}
      className="nav-link"
      href={"page" in item ? `/${item.page}` : href(home, item.hash)}
      aria-current={"page" in item && page === item.page ? "page" : undefined}
      transitionTypes={home ? ["deeper"] : undefined}
    >
      <L en={item.en} zh={item.zh} />
    </Link>
  ));
}

/** For people who have Dan already, so it is quiet: Get started is for everyone else (DAN-222). */
function LogIn({ className = "" }: { className?: string }) {
  return (
    <DashboardLink className={`nav-link ${className}`} href={site.loginUrl}>
      <L en="Sign in" zh="登入" />
    </DashboardLink>
  );
}

/**
 * Where Dan is today, on every page (DAN-285): nobody should think that shops
 * use Dan already. It opens every page. The home page, whose demo fills the
 * first screen, has it beside its headline on a computer and under the demo on
 * anything smaller. Take it off on the day the first shop opens.
 */
export function TrialLine({ className = "" }: { className?: string }) {
  return (
    <p className={`m-0 ${className}`} data-testid="trial-line">
      <L en="Dan is opening by invitation. No shop uses it yet. " zh="Dan 現時以邀請方式開放，暫未有店舖使用。" />
      <a className="link" href={site.orderDemoUrl} target="_blank" rel="noopener noreferrer">
        <L en="You can try a demo shop now." zh="你可先試用示範店舖。" />
      </a>
    </p>
  );
}

/** `page` marks the header's link to the page being shown. */
export function SiteShell({
  home = false,
  page,
  children,
}: {
  home?: boolean;
  page?: SitePage;
  children: React.ReactNode;
}) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2"
      >
        <L en="Skip to content" zh="跳至內容" />
      </a>

      <SiteHead>
        <div className={`${wrap} flex h-16 items-center justify-between gap-3`}>
          <Link href={home ? "#top" : "/"} className="flex shrink-0 items-center gap-2.5 no-underline" aria-label="Dan" transitionTypes={["up"]}>
            <DanMark size={34} />
            {/* The narrowest phones have room for the seal alone. */}
            <span className="wordmark text-[1.625rem] leading-none max-[22.4rem]:hidden">Dan</span>
          </Link>
          <HeaderNav entries={headerEntries(home, page)} deeper={home} />
          <div className="flex shrink-0 items-center gap-1 sm:gap-3">
            <LangSwitch />
            <LogIn className="max-sm:hidden" />
            <Link className="btn btn-seal btn-sm max-sm:px-3" href="/join" aria-current={page === "join" ? "page" : undefined} data-testid="get-started" transitionTypes={home ? ["deeper"] : undefined}>
              <L en="Get started" zh="開始使用" />
            </Link>
            <SiteMenu>
              <NavLinks home={home} page={page} />
              <LogIn className="sm:hidden" />
            </SiteMenu>
          </div>
        </div>
      </SiteHead>

      <PageStage>
        <main id="main">
          {home ? null : (
            <div className="border-b border-line bg-paper-deep">
              <TrialLine className={`${wrap} py-2.5 text-[0.9375rem] leading-snug`} />
            </div>
          )}
          {children}
        </main>
      </PageStage>

      <footer className="bg-paper">
        <div className={`${wrap} py-12`}>
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
            <Link href={home ? "#top" : "/"} className="flex items-center gap-2.5 no-underline" aria-label="Dan" transitionTypes={["up"]}>
              <DanMark size={30} />
              <span className="wordmark text-2xl leading-none">Dan</span>
            </Link>
            <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.9375rem] font-medium">
              <Link className="link" href="/how-it-works">
                <L en="How it works" zh="運作方式" />
              </Link>
              <Link className="link" href="/features">
                <L en="Features" zh="功能" />
              </Link>
              <Link className="link" href="/features#mcp">
                <L en="Dan MCP" zh="Dan MCP" />
              </Link>
              <Link className="link" href="/pricing">
                <L en="Pricing" zh="價錢" />
              </Link>
              <Link className="link" href={href(home, "business")}>
                <L en="Your business" zh="你的業務" />
              </Link>
              <Link className="link" href="/join">
                <L en="Get started" zh="開始使用" />
              </Link>
              <Link className="link" href="/contact">
                <L en="Contact" zh="聯絡" />
              </Link>
              <DashboardLink className="link" href={site.demoUrl}>
                <L en="Demo dashboard" zh="示範管理介面" />
              </DashboardLink>
              <DashboardLink className="link" href={site.loginUrl}>
                <L en="Sign in" zh="登入" />
              </DashboardLink>
              <Link className="link" href="/privacy">
                <L en="Privacy" zh="私隱" />
              </Link>
              <Link className="link" href="/terms">
                <L en="Website terms and cookies" zh="網站條款及 cookies" />
              </Link>
            </nav>
          </div>
          <div className="mt-8 border-t border-line pt-6 text-[0.9375rem] leading-relaxed text-ink-soft">
            <p className="m-0 max-w-3xl">
              {/* DRAFT Chinese, as elsewhere: to be checked by a Cantonese speaker. */}
              <span data-l="en" lang="en">
                Developed by{" "}
                <a className="link" href={site.slashieUrl} target="_blank" rel="noopener noreferrer">
                  Slashie Ltd
                </a>
                . Dan Partners is a trading name of Slashie Ltd, registered in England and Wales, company no. 17276315. Registered office: 66 Paul Street, London, EC2A 4NA.
              </span>
              <span data-l="zh" lang="zh-Hant">
                由{" "}
                <a className="link" href={site.slashieUrl} target="_blank" rel="noopener noreferrer">
                  Slashie Ltd
                </a>{" "}
                開發。Dan Partners 是 Slashie Ltd 的商號，於英格蘭及威爾斯註冊，公司編號 17276315。註冊辦事處：66 Paul Street, London, EC2A 4NA。
              </span>
            </p>
            <p className="mb-0 mt-2 max-w-3xl">
              <L en={visitWords.en} zh={visitWords.zh} /> <VisitChoice />
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
