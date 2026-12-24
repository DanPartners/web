import type { Metadata } from "next";
import Link from "next/link";
import { L } from "@/components/l";
import { SiteShell, section, wrap } from "@/components/site-frame";
import { site } from "@/site";

/*
 * A wrong address, in the site's own frame and with a 404 (DAN-232). Some who land here are
 * customers looking for their shop, so it says where a shop's link comes from.
 */

export const metadata: Metadata = { title: "There is no page here | Dan" };

export default function NotFound() {
  return (
    <SiteShell>
      <section className={section}>
        <div className={`${wrap} min-h-[50dvh]`}>
          <div className="max-w-3xl">
            <h1 className="title m-0">
              <L en="There is no page here." zh="這裡沒有頁面。" />
            </h1>
            <p className="lead mb-0 mt-5">
              <L en="If you want to order from a shop, ask the shop for its link." zh="如想向店舖點餐，請向店舖索取點餐連結。" />
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className="btn btn-seal" href="/">
                <L en="Go to the home page" zh="返回主頁" />
              </Link>
              <Link className="btn btn-line" href="/pricing">
                <L en="Pricing" zh="價錢" />
              </Link>
              <a className="btn btn-line" href={site.orderDemoUrl} target="_blank" rel="noopener noreferrer">
                <L en="Try the live demo" zh="試用示範店舖" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
