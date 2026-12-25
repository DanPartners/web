import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { L } from "@/components/l";
import { YourSlip } from "@/components/home/your-slip";
import { wrap } from "@/components/site-frame";
import { formatGbp, type PublicPricing } from "@/lib/pricing";

/**
 * What Dan costs, as the bill of one order on Dan's own picture of receipt
 * paper (DAN-287). The Pricing page has every figure, and the launch offer is
 * the coupon at the foot of the menu below (menu-list.tsx).
 */
export function Bill({ pricing }: { pricing: PublicPricing }) {
  const free = formatGbp(pricing.freeMonthlyPence);
  return (
    <section id="pricing" className="bill">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="bill__paper"
        src="/paper/receipt-roll.webp"
        srcSet="/paper/receipt-roll-small.webp 900w, /paper/receipt-roll.webp 1800w"
        sizes="(min-width: 94rem) 94rem, 100vw"
        alt=""
        width={1800}
        height={1800}
        loading="lazy"
      />
      <div className={`${wrap} bill__in`}>
        <h2 className="big bill__price">
          <L en={`${free} a month.`} zh={`每月 ${free}`} />
        </h2>
        <div className="bill__say">
          <p className="bill__lead">
            <L en="You pay Dan only on orders paid online." zh="只有網上付款的訂單，才收取 Dan 的費用。" />
          </p>
          <p>
            <L en="Money paid online goes to your own Stripe account. Dan does not hold it." zh="網上付款的款項直接存入你自己的 Stripe 帳戶，Dan 不代管款項。" />
          </p>
          <Link className="btn btn-seal" href="/pricing" transitionTypes={["deeper"]}>
            <L en="See pricing" zh="查看價錢" />
            <ArrowRight aria-hidden strokeWidth={2} />
          </Link>
        </div>
        <div id="fee">
          <YourSlip pricing={pricing} />
        </div>
      </div>
    </section>
  );
}
