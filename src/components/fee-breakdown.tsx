import { L } from "@/components/l";
import {
  feeExamples,
  feeRateShortEn,
  feeRateShortZh,
  formatGbp,
  stripeRateShortEn,
  STRIPE_CARD_EU,
  STRIPE_CARD_INTERNATIONAL,
  STRIPE_CARD_UK,
  STRIPE_CARD_UK_PREMIUM,
  type PublicPricing,
} from "@/lib/pricing";
import "./fee-breakdown.css";

/** Money in the example table always shows pence, e.g. £1.00. */
function money(pence: number): string {
  return `£${(pence / 100).toFixed(2)}`;
}

/**
 * The fee explainer: three summary cards, the launch offer, what paid online
 * means (DAN-247), worked examples for standard UK cards, and the footnote. The Pricing page shows it all;
 * `summary` (the home page, DAN-151) shows the cards and the launch offer.
 */
export function FeeBreakdown({ pricing, summary = false }: { pricing: PublicPricing; summary?: boolean }) {
  const examples = feeExamples(pricing);
  const danRateEn = feeRateShortEn(pricing);
  const danRateZh = feeRateShortZh(pricing);
  const stripeUk = stripeRateShortEn(STRIPE_CARD_UK);
  const stripeEu = stripeRateShortEn(STRIPE_CARD_EU);
  const stripePremium = stripeRateShortEn(STRIPE_CARD_UK_PREMIUM);
  const stripeIntl = stripeRateShortEn(STRIPE_CARD_INTERNATIONAL);
  const cap = formatGbp(pricing.feeCapPence);
  const free = formatGbp(pricing.freeMonthlyPence);
  const months = pricing.promoDurationMonths;
  const orders = pricing.promoFreeOnlineOrdersPerMonth;
  const showPromo = months > 0 && orders > 0;
  const promoFootEn = showPromo ? `During the launch offer, the first ${orders} orders paid online each month pay Stripe's fee only. ` : "";
  const promoFootZh = showPromo ? `推廣期內每月首 ${orders} 張網上付款的訂單只需支付 Stripe 手續費。` : "";

  return (
    <div id="fee" className="fee-break reveal mt-12">
      <ul className="fee-break__cards m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-3">
        <li className="fee-break__card">
          <p className="fee-break__label m-0">
            <L en="Monthly fee" zh="月費" />
          </p>
          <p className="fee-break__figure m-0 mt-4">{free}</p>
          <p className="fee-break__note m-0 mt-4">
            <L en="Dan Basic is free" zh="Dan Basic 免費使用" />
          </p>
        </li>
        <li className="fee-break__card fee-break__card--seal">
          <p className="fee-break__label m-0">
            <L en="Dan's fee" zh="Dan 服務費" />
          </p>
          <p className="fee-break__figure m-0 mt-4">
            <L en={danRateEn} zh={danRateZh} />
          </p>
          <p className="fee-break__note m-0 mt-4">
            <L
              en={`On each order paid online, capped at ${cap}; none on cash, your own card machine or a bank transfer made by hand`}
              zh={`每張網上付款的訂單上限 ${cap}；現金、店舖自己的刷卡機及手動銀行轉賬免收`}
            />
          </p>
        </li>
        <li className="fee-break__card">
          <p className="fee-break__label m-0">
            <L en="Stripe's fee" zh="Stripe 手續費" />
          </p>
          <p className="fee-break__figure m-0 mt-4">{stripeUk}</p>
          <p className="fee-break__note m-0 mt-4">
            <L
              en={`Standard UK cards, charged by Stripe; EU cards ${stripeEu}`}
              zh={`英國標準卡，由 Stripe 收取；歐盟卡 ${stripeEu}`}
            />
          </p>
        </li>
      </ul>

      {showPromo ? (
        <p className="fee-break__promo m-0 mt-5">
          <L en="Launch offer: " zh="推廣優惠：" />
          <L
            en={
              months === 1
                ? `for a shop's first month, the first ${orders} orders paid online each month carry no Dan fee.`
                : `for a shop's first ${months} months, the first ${orders} orders paid online each month carry no Dan fee.`
            }
            zh={`加入後首 ${months} 個月，每月首 ${orders} 張網上付款的訂單，Dan 服務費全免。`}
          />
        </p>
      ) : null}

      {summary ? null : (
        <>
          <p className="fee-break__foot m-0 mt-5">
            <L
              en="Paid online means any way Stripe or Square takes the payment: by card, with Apple Pay or Google Pay, or in a bank's app."
              zh="網上付款指經 Stripe 或 Square 收款的任何方式：以銀行卡、Apple Pay、Google Pay 或銀行應用程式付款。"
            />
          </p>

          <div className="fee-break__table-wrap mt-8 overflow-x-auto">
            <table className="fee-break__table">
              <caption className="sr-only">
                <L
                  en="Example fees on standard UK cards for a range of order amounts"
                  zh="以英國標準卡計算的訂單費用示例"
                />
              </caption>
              <thead>
                <tr>
                  <th scope="col">
                    <L en="Order" zh="訂單金額" />
                  </th>
                  <th scope="col">
                    <L en="Dan's fee" zh="Dan 服務費" />
                  </th>
                  <th scope="col">
                    <L en="Stripe's fee" zh="Stripe 手續費" />
                  </th>
                  <th scope="col">
                    <L en="Total" zh="合共" />
                  </th>
                  <th scope="col">
                    <L en="Of the order" zh="佔訂單" />
                  </th>
                </tr>
              </thead>
              <tbody>
                {examples.map((row) => (
                  <tr key={row.orderPence}>
                    <th scope="row">{money(row.orderPence)}</th>
                    <td>
                      {money(row.danPence)}
                      {row.danCapped ? (
                        <>
                          {" "}
                          <L en="cap" zh="上限" />
                        </>
                      ) : null}
                    </td>
                    <td>{money(row.stripePence)}</td>
                    <td className="fee-break__total">{money(row.totalPence)}</td>
                    <td className="fee-break__share">{row.percentOfOrder.toFixed(1)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="fee-break__foot m-0 mt-6">
            <L
              en={`Based on standard UK cards. Stripe charges more for premium UK cards (${stripePremium}) and cards from outside the UK and EU (${stripeIntl}). ${promoFootEn}On a full refund the Dan fee is returned, but Stripe's fee is not. Stripe's fees are as published by Stripe. No VAT charged.`}
              zh={`以英國標準卡計算。英國高級卡（${stripePremium}）及英國與歐盟以外發出的卡（${stripeIntl}），Stripe 收費較高。${promoFootZh}全額退款時退還 Dan 服務費，Stripe 手續費不予退還。Stripe 收費以其官網公佈為準。不收取增值稅。`}
            />
          </p>
        </>
      )}
    </div>
  );
}
