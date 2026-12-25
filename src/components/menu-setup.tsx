import { Check } from "lucide-react";
import Link from "next/link";
import { L } from "@/components/l";
import { SendMenu } from "@/components/send-menu";
import { SectionHead, deepSection, wrap } from "@/components/site-frame";
import { setupPoints } from "@/lib/setup-points";

/* DRAFT Chinese, as on the home page: formal written Chinese, to be checked before launch. */

/** What Dan does to get a shop started, on How it works. The home page shows the same three points beside their own demo. */
export function MenuSetup() {
  return (
    <section id="setup" className={deepSection}>
      <div className={wrap}>
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <div>
            <SectionHead
              eyebrow={<L en="Getting started" zh="開始使用" />}
              title={<L en="Send us your menu. We'll do the rest." zh="請把餐牌交給我們。其餘由我們完成。" />}
            >
              <p className="m-0">
                <L
                  en="We build the online menu, make pictures of your items, and set up the QR codes and payments. We make the pictures with AI, from a description and not from your food. Check each one, and take down any that is not right. Set-up is free for now."
                  zh="我們會建立網上餐牌，為你的項目製作圖片，並設定二維碼及付款。圖片由 AI 根據文字描述製作，而非拍攝你的實際食品。請逐一核對，並移除不正確的圖片。設定服務現時免費。"
                />
              </p>
              <SendMenu className="m-0" />
            </SectionHead>
            <div className="mt-7">
              <Link className="btn btn-seal" href="/contact">
                <L en="Contact us" zh="聯絡我們" />
              </Link>
            </div>
          </div>
          <ul className="m-0 grid list-none gap-3 p-0">
            {setupPoints.map((point) => (
              <li key={point.en} className="card flex items-start gap-3 p-4 sm:p-5">
                <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ok-soft text-ok-ink">
                  <Check className="h-4 w-4" strokeWidth={2.25} />
                </span>
                <p className="m-0 text-base font-medium leading-snug">
                  <L en={point.en} zh={point.zh} />
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
