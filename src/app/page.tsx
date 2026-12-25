import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Bill } from "@/components/home/bill";
import { YourBusiness } from "@/components/home/kinds";
import { Kitchen } from "@/components/home/kitchen";
import { MenuList } from "@/components/home/menu-list";
import { MenuShow } from "@/components/home/menu-show";
import { Questions } from "@/components/home/questions";
import "@/components/home/home.css";
import { L } from "@/components/l";
import { SendMenu } from "@/components/send-menu";
import { ShopPicker } from "@/components/shop-picker/shop-picker";
import { SiteShell, TrialLine, wrap } from "@/components/site-frame";
import { getPricing } from "@/lib/get-pricing";
import { pricingCopy } from "@/lib/pricing";
import { qrSvg } from "@/lib/qr";
import { shopTypes, type ShopTypeId } from "@/lib/shop-picker";
import { movedHomeAnchors } from "@/lib/site-pages";
import { site } from "@/site";

/*
 * The home page sums Dan up (DAN-151). Each part links to the page with the
 * detail: How it works, Features and Pricing.
 *
 * It is made of what a shop has in its hands (DAN-287): an order slip, the
 * kitchen's ticket rail, the bill, a folded menu, food, and a QR card. So each
 * part has a form of its own, and none is a row of cards. The parts are in
 * src/components/home, their styles in home.css there.
 *
 * DRAFT: all Traditional Chinese (zh) copy on this page was written without a
 * native check. It is formal written Chinese, to be checked by a Cantonese
 * speaker before launch.
 */

/** Sends an old link such as /#eat-in on to where that part is now, before the page draws. */
const forwardScript = `try{var t=${JSON.stringify(movedHomeAnchors)}[location.hash.slice(1)];if(t)location.replace(t)}catch(e){}`;

export const revalidate = 3600;

export default async function Home() {
  const pricing = await getPricing();
  const copy = pricingCopy(pricing);
  const qrs = Object.fromEntries(
    await Promise.all(shopTypes.map(async (type) => [type.id, await qrSvg(type.demos[0].href)] as const)),
  ) as Record<ShopTypeId, string>;
  const waHref = site.whatsapp.trim();
  const mailHref = site.email.trim() ? `mailto:${site.email.trim()}` : "";
  return (
    <SiteShell home>
      <script dangerouslySetInnerHTML={{ __html: forwardScript }} />
      {/* The first screen: Dan's line on an order slip, the food, and the demo of the kind of shop picked. */}
      <section id="top" className="hero on-ink">
        <ShopPicker
          qrs={qrs}
          head={
            <>
              <p className="entry m-0">
                <span className="entry__word" lang="zh-Hant">
                  單
                </span>
                <span className="entry__say">
                  daan<sup>1</sup>
                </span>
                <span className="entry__class">
                  <L en="noun" zh="名詞" />
                </span>
                <span>
                  <L en="an order slip; the bill" zh="訂單；賬單" />
                </span>
              </p>
              <h1>
                {/* Dan's line (DAN-192): word for word in both languages, never reworded. */}
                <span className="hero-line">
                  <span data-l="en" lang="en">
                    One slip, <br />
                    from their <br data-at="narrow" />
                    phone <br data-at="wide" />
                    to <br data-at="narrow" />
                    your shop.
                  </span>
                  <span data-l="zh" lang="zh-Hant">
                    一張單，
                    <br />
                    由顧客手機
                    <br />
                    直達店舖。
                  </span>
                </span>{" "}
                <span className="hero-what">
                  <L en="Online orders and payments for small UK businesses" zh="為英國小型企業處理網上訂單及付款" />
                </span>
              </h1>
            </>
          }
          foot={
            <>
              <p className="hero-price">
                <L en={copy.heroPriceEn} zh={copy.heroPriceZh} />{" "}
                <Link className="link whitespace-nowrap" href="/pricing" transitionTypes={["deeper"]}>
                  <L en="See pricing" zh="查看價錢" />
                </Link>
              </p>
              <TrialLine className="hero-trial" />
            </>
          }
        >
          <TrialLine className="hero-trial" />
        </ShopPicker>
      </section>

      <Kitchen />
      <Bill pricing={pricing} />
      <MenuList pricing={pricing} />
      <YourBusiness />
      <Questions />

      {/* The way in: the menu, what Dan does with it, and how to talk to us. */}
      <section id="contact" className="talk on-ink">
        <div className={`${wrap} talk__in`}>
          <div>
            <h2 className="big">
              <span data-l="en" lang="en">
                Send us your menu. <br />
                We&rsquo;ll do the&nbsp;rest.
              </span>
              <span data-l="zh" lang="zh-Hant">
                請把餐牌
                <wbr />
                交給我們。
                <br />
                其餘由
                <wbr />
                我們完成。
              </span>
            </h2>
            <SendMenu className="talk__send" />
          </div>
          <MenuShow qr={qrs[shopTypes[0].id]} />
          <div className="talk__say">
            <div className="flex flex-wrap gap-3">
              <Link className="btn btn-paper btn-lg" href="/join" transitionTypes={["deeper"]}>
                <L en="Get started" zh="開始使用" />
                <ArrowRight aria-hidden strokeWidth={2} />
              </Link>
              {waHref ? (
                <a className="btn btn-ghost btn-lg" href={waHref} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              ) : null}
              {mailHref ? (
                <a className="btn btn-ghost btn-lg" href={mailHref}>
                  <L en="Email us" zh="電郵給我們" />
                </a>
              ) : null}
              <Link className="btn btn-ghost btn-lg" href="/contact" transitionTypes={["deeper"]}>
                <L en="Contact us" zh="聯絡我們" />
              </Link>
            </div>
            <p className="m-0">
              <L
                en="Set-up is free for now. We are starting with takeaways, and any small food business is welcome to write to us, in Cantonese, Mandarin or English."
                zh="設定服務現時免費。我們先由外賣店開始，亦歡迎任何小型食品店以粵語、普通話或英語與我們聯絡。"
              />
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
