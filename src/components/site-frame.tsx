import Link from "next/link";
import { L } from "@/components/l";
import { LangSwitch } from "@/components/lang-switch";
import { DanMark } from "@/components/mark";
import { site } from "@/site";

/** 1160px of content. From 1020px the side padding matches the hero demo's gutter. */
export const wrap = "mx-auto w-full max-w-[77.5rem] px-5 sm:px-6 min-[63.75rem]:px-10";
export const section = "py-20 lg:py-28";

/** The header's links: sections of the home page, and the Features page (DAN-148). */
const nav = [
  { hash: "uses", en: "Use cases", zh: "使用方式" },
  { hash: "how", en: "How it works", zh: "運作方式" },
  { page: "features", en: "Features", zh: "功能" },
  { hash: "eat-in", en: "Eat-in", zh: "堂食" },
  { hash: "mcp", en: "Dan MCP", zh: "Dan MCP" },
  { hash: "business", en: "Your business", zh: "你的業務" },
  { hash: "pricing", en: "Pricing", zh: "價錢" },
  { hash: "contact", en: "Contact", zh: "聯絡" },
] as const;

function href(home: boolean, hash: string) {
  return home ? `#${hash}` : `/#${hash}`;
}

export function SectionHead({
  eyebrow,
  title,
  children,
}: {
  eyebrow: React.ReactNode;
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="reveal max-w-3xl">
      <p className="eyebrow m-0">{eyebrow}</p>
      <h2 className="title m-0 mt-4">{title}</h2>
      {children ? <div className="lead mt-5 grid gap-3">{children}</div> : null}
    </div>
  );
}

/** `page` marks the header's link to the page being shown. */
export function SiteShell({
  home = false,
  page,
  children,
}: {
  home?: boolean;
  page?: "features";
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

      <header className="site-head">
        <div className={`${wrap} flex h-16 items-center justify-between gap-3`}>
          <Link href={home ? "#top" : "/"} className="flex shrink-0 items-center gap-2.5 no-underline" aria-label="Dan">
            <DanMark size={34} />
            <span className="wordmark text-[1.625rem] leading-none">Dan</span>
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
            {nav.map((item) =>
              "page" in item ? (
                <Link
                  key={item.page}
                  className="nav-link"
                  href={`/${item.page}`}
                  aria-current={page === item.page ? "page" : undefined}
                >
                  <L en={item.en} zh={item.zh} />
                </Link>
              ) : (
                <Link key={item.hash} className="nav-link" href={href(home, item.hash)}>
                  <L en={item.en} zh={item.zh} />
                </Link>
              ),
            )}
          </nav>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <LangSwitch />
            <a className="btn btn-seal btn-sm" href={site.loginUrl} target="_blank" rel="noopener noreferrer">
              <L en="Log in" zh="登入" />
            </a>
          </div>
        </div>
      </header>

      <main id="main">{children}</main>

      <footer className="bg-paper">
        <div className={`${wrap} py-12`}>
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
            <Link href={home ? "#top" : "/"} className="flex items-center gap-2.5 no-underline" aria-label="Dan">
              <DanMark size={30} />
              <span className="wordmark text-2xl leading-none">Dan</span>
            </Link>
            <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.9375rem] font-medium">
              <Link className="link" href={href(home, "how")}>
                <L en="How it works" zh="運作方式" />
              </Link>
              <Link className="link" href="/features">
                <L en="Features" zh="功能" />
              </Link>
              <Link className="link" href={href(home, "mcp")}>
                <L en="Dan MCP" zh="Dan MCP" />
              </Link>
              <Link className="link" href={href(home, "business")}>
                <L en="Your business" zh="你的業務" />
              </Link>
              <Link className="link" href={href(home, "pricing")}>
                <L en="Pricing" zh="價錢" />
              </Link>
              <Link className="link" href="/contact">
                <L en="Contact" zh="聯絡" />
              </Link>
              <a className="link" href={site.demoUrl} target="_blank" rel="noopener noreferrer">
                <L en="Demo" zh="示範" />
              </a>
              <a className="link" href={site.loginUrl} target="_blank" rel="noopener noreferrer">
                <L en="Log in" zh="登入" />
              </a>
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
            <p className="mb-0 mt-2">
              <L
                en="This site uses no cookies. Visits are counted anonymously with Vercel Web Analytics."
                zh="本網站不使用 cookies。瀏覽次數以 Vercel Web Analytics 匿名統計。"
              />
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
