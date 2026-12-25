import assert from "node:assert/strict";
import { test } from "node:test";
import { faqItems } from "./faq.ts";
import { featureBySlug } from "./features.ts";
import {
  FALLBACK_PRICING,
  feeExample,
  feeExamples,
  loadPricing,
  parseStripePriceList,
  pricingCopy,
  STRIPE_LOOKUP_KEYS,
} from "./pricing.ts";

const banned = [
  /£20\b/,
  /£50\b/,
  /3%/,
  /excl\.?\s*VAT/i,
  /excluding VAT/i,
  /including VAT/i,
  /0%\s*commission/i,
  /50 online orders/i,
  /500 online orders/i,
  /200 online orders/i,
  /不含增值稅/,
  /已含增值稅/,
  /being built/i,
  /not launched/i,
  /開發中/,
  /尚未推出/,
];

function price(fields: Record<string, unknown>) {
  return {
    active: true,
    currency: "gbp",
    metadata: {},
    product: { id: "prod_test", metadata: {} },
    ...fields,
  };
}

function catalogue(overrides?: {
  freeProduct?: Record<string, string>;
  setupMeta?: Record<string, string>;
  setupProductMeta?: Record<string, string>;
  freeAmount?: number;
}) {
  return {
    data: [
      price({
        lookup_key: STRIPE_LOOKUP_KEYS.freeMonthly,
        unit_amount: overrides?.freeAmount ?? 0,
        type: "recurring",
        recurring: { interval: "month", interval_count: 1 },
        product: {
          id: "prod_free",
          metadata: {
            dan_fee_percent: "0.5",
            dan_fee_fixed_pence: "10",
            dan_fee_cap_pence: "100",
            promo_free_online_orders_per_month: "100",
            promo_duration_months: "6",
            ...overrides?.freeProduct,
          },
        },
      }),
      price({
        lookup_key: STRIPE_LOOKUP_KEYS.duoSetup,
        unit_amount: 9900,
        type: "one_time",
        recurring: null,
        metadata: overrides?.setupMeta ?? { compare_at_amount: "22000" },
        product: { id: "prod_setup", metadata: overrides?.setupProductMeta ?? {} },
      }),
      price({
        lookup_key: STRIPE_LOOKUP_KEYS.duoMaintenanceMonthly,
        unit_amount: 500,
        type: "recurring",
        recurring: { interval: "month", interval_count: 1 },
      }),
    ],
  };
}

test("fallback matches the 26 Nov 2026 deal", () => {
  assert.deepEqual(FALLBACK_PRICING, {
    freeMonthlyPence: 0,
    duoSetupPence: 9900,
    duoSetupCompareAtPence: 22000,
    duoMaintenanceMonthlyPence: 500,
    feePercent: 0.5,
    feeFixedPence: 10,
    feeCapPence: 100,
    promoFreeOnlineOrdersPerMonth: 100,
    promoDurationMonths: 6,
    source: "fallback",
  });
});

test("fallback copy states the new deal and drops the old tiers", () => {
  const copy = pricingCopy(FALLBACK_PRICING);
  const text = Object.values(copy).join("\n");
  for (const pattern of banned) {
    assert.equal(pattern.test(text), false, pattern.toString());
  }
  assert.match(text, /£0/);
  assert.match(text, /£99/);
  assert.match(text, /£220/);
  assert.match(text, /£5/);
  assert.match(text, /0\.5% plus 10p/);
  assert.match(text, /capped at £1 an order/);
  // The offer says when it runs from and what counts (DAN-285).
  assert.match(text, /For 6 months from the day your shop joins Dan, the first 100 orders paid online each month carry no Dan fee/);
  assert.match(text, /An order you later refund still counts/);
  assert.match(text, /由店舖加入 Dan 當日起計 6 個月內，每月首 100 張網上付款的訂單免收 Dan 費用/);
  // No shop can connect Square yet (DAN-251), and a refund can fail.
  assert.doesNotMatch(text, /Square/);
  assert.match(text, /When the refund goes through, Dan's fee is returned\. Stripe's fee is not\./);
  assert.match(text, /No VAT charged/);
  assert.match(text, /不收取增值稅/);
  assert.match(text, /payments in person or on a bank transfer made by hand/);
  assert.match(text, /1\.5% \+ 20p/);
  assert.match(text, /2\.5% \+ 20p/);
  assert.match(text, /What a shop pays, and what that fee covers/);
  assert.match(text, /店舖支付的費用，以及費用包括甚麼/);
  assert.match(text, /beside your current till/);
  assert.match(text, /marketplace commission/);
});

test("Dan's fee is on every order paid online, not on cards alone (DAN-247)", () => {
  const text = [...Object.values(pricingCopy(FALLBACK_PRICING)), JSON.stringify(faqItems), JSON.stringify(featureBySlug("ways-to-pay")!.notes)].join("\n");
  assert.match(text, /Dan's fee is 0\.5% plus 10p on each order paid online/);
  assert.match(text, /每張網上付款的訂單，Dan 的費用為 0\.5% 加 10 便士/);
  // The fee is never said to be a card fee, nor that every bank transfer is without it: paying in a bank's app carries it.
  assert.doesNotMatch(text, /fee (applies to|is [^.]*? (on|per)( each)?|only on) card payments?|card orders through Dan|per card payment/i);
  assert.doesNotMatch(text, /經 Dan (收取)?的銀行卡付款，(每筆)?(才收取|費用)|以卡付款的訂單/);
  assert.match(text, /bank transfer made by hand/);
  assert.match(text, /手動銀行轉賬/);
});

test("the search description fits in a search result", () => {
  const copy = pricingCopy(FALLBACK_PRICING);
  assert.ok(copy.metaDescriptionEn.length <= 160, `${copy.metaDescriptionEn.length}`);
  assert.match(copy.metaDescriptionEn, /£0 a month on Dan Basic\./);
  assert.equal(copy.metaFreeEn, "£0 a month on Dan Basic.");
  assert.ok(copy.metaPricingEn.length <= 160, `${copy.metaPricingEn.length}`);
  assert.match(copy.metaPricingEn, /£0 a month/);
});

test("the plan has one name, Dan Basic, and free is how it is described (DAN-223)", () => {
  const text = Object.values(pricingCopy(FALLBACK_PRICING)).join("\n");
  assert.doesNotMatch(text, /free plan/i);
  assert.doesNotMatch(text, /免費計劃/);
  assert.match(text, /Dan Basic is free/);
  assert.match(text, /Dan Basic 免費使用/);
});

test("fee examples match the verified UK card table", () => {
  const rows = feeExamples(FALLBACK_PRICING);
  assert.deepEqual(
    rows.map((row) => [row.orderPence, row.danPence, row.stripePence, row.totalPence, row.percentOfOrder, row.danCapped]),
    [
      [1000, 15, 35, 50, 5.0, false],
      [2000, 20, 50, 70, 3.5, false],
      [3000, 25, 65, 90, 3.0, false],
      [5000, 35, 95, 130, 2.6, false],
      [20000, 100, 320, 420, 2.1, true],
    ],
  );
});

test("one order's bill on the home page adds up, and stops at the cap (DAN-287)", () => {
  const reaches = (pence: number) => pence - feeExample(pence, FALLBACK_PRICING).totalPence;
  assert.equal(reaches(500), 500 - 13 - 28);
  assert.equal(reaches(2000), 1930);
  assert.equal(reaches(10000), 10000 - 60 - 170);
  assert.equal(feeExample(18000, FALLBACK_PRICING).danPence, 100);
  assert.equal(feeExample(18000, FALLBACK_PRICING).danCapped, false);
  assert.equal(feeExample(18100, FALLBACK_PRICING).danPence, 100);
  assert.equal(feeExample(18100, FALLBACK_PRICING).danCapped, true);
});

test("the launch offer reads the same whole or in its two parts, and both go with it", () => {
  const copy = pricingCopy(FALLBACK_PRICING);
  assert.equal(copy.feePromoEn, `${copy.feePromoLineEn} ${copy.feePromoTermsEn}`);
  assert.equal(copy.feePromoZh, `${copy.feePromoLineZh}${copy.feePromoTermsZh}`);
  assert.match(copy.feePromoLineEn, /no Dan fee\.$/);
  const over = pricingCopy({ ...FALLBACK_PRICING, promoDurationMonths: 0 });
  for (const part of [over.feePromoEn, over.feePromoZh, over.feePromoLineEn, over.feePromoLineZh, over.feePromoTermsEn, over.feePromoTermsZh]) {
    assert.equal(part, "");
  }
});

test("parseStripePriceList reads lookup keys, product metadata and compare-at", () => {
  const parsed = parseStripePriceList(catalogue({ freeAmount: 0 }));
  assert.ok(parsed);
  assert.equal(parsed.freeMonthlyPence, 0);
  assert.equal(parsed.duoSetupPence, 9900);
  assert.equal(parsed.duoSetupCompareAtPence, 22000);
  assert.equal(parsed.feePercent, 0.5);
  assert.equal(parsed.feeFixedPence, 10);
  assert.equal(parsed.promoDurationMonths, 6);
});

test("compare-at may live on the setup product", () => {
  const parsed = parseStripePriceList(
    catalogue({ setupMeta: {}, setupProductMeta: { compare_at_amount: "22000" } }),
  );
  assert.equal(parsed?.duoSetupCompareAtPence, 22000);
});

test("an incomplete catalogue is rejected", () => {
  const body = catalogue();
  delete (body.data[0].product as { metadata: Record<string, string> }).metadata.dan_fee_percent;
  assert.equal(parseStripePriceList(body), null);
  assert.equal(parseStripePriceList({ data: [] }), null);
  assert.equal(parseStripePriceList(catalogue({ setupMeta: {}, setupProductMeta: {} })), null);
});

test("missing key does not call Stripe", async () => {
  let called = false;
  const pricing = await loadPricing({
    key: "  ",
    fetchImpl: async () => {
      called = true;
      throw new Error("should not be called");
    },
  });
  assert.equal(called, false);
  assert.equal(pricing.source, "fallback");
  assert.equal(pricing.feePercent, 0.5);
});

test("Stripe errors use the fallback", async () => {
  const pricing = await loadPricing({
    key: "rk_test_example",
    fetchImpl: async () => new Response("no", { status: 401 }),
  });
  assert.equal(pricing.source, "fallback");
  assert.equal(pricing.duoSetupPence, 9900);
});

test("a complete Stripe catalogue replaces the fallback", async () => {
  let authorization = "";
  let url = "";
  const pricing = await loadPricing({
    key: "rk_test_example",
    fetchImpl: async (input, init) => {
      url = input;
      authorization = new Headers(init?.headers).get("authorization") ?? "";
      const body = catalogue({
        freeAmount: 0,
        freeProduct: { dan_fee_percent: "0.25", dan_fee_fixed_pence: "5" },
      });
      return new Response(JSON.stringify(body), { status: 200, headers: { "content-type": "application/json" } });
    },
  });
  assert.equal(authorization, "Bearer rk_test_example");
  assert.equal(url.includes("rk_test_example"), false);
  assert.match(url, /lookup_keys(?:%5B%5D|\[\])=dan_free_monthly/);
  assert.match(url, /dan_duo_setup/);
  assert.match(url, /dan_duo_maintenance_monthly/);
  assert.match(url, /expand(?:%5B%5D|\[\])=data\.product/);
  assert.equal(pricing.source, "stripe");
  assert.equal(pricing.feePercent, 0.25);
  assert.equal(pricing.feeFixedPence, 5);
  assert.match(pricingCopy(pricing).heroEn, /0\.25% plus 5p/);
});
