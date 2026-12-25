/**
 * Public prices for the marketing site.
 *
 * Stripe is the source of the amounts (Dan Partners, same lookup keys in test
 * and live). The fallback below is the deal approved on 26 Nov 2026
 * (DanPartners/wiki 04-Business/Pricing-and-Revenue.md, commit d51c4d4).
 * It is used when STRIPE_PRICING_KEY is unset or Stripe cannot be read, so
 * the page and the build still render.
 *
 * The secret is read only in get-pricing.ts. Nothing here is sent to the browser
 * except the formatted prices.
 */

export const PRICING_REVALIDATE_SECONDS = 3600;

export const STRIPE_LOOKUP_KEYS = {
  freeMonthly: "dan_free_monthly",
  duoSetup: "dan_duo_setup",
  duoMaintenanceMonthly: "dan_duo_maintenance_monthly",
} as const;

export type PricingSource = "stripe" | "fallback";

export type PublicPricing = {
  freeMonthlyPence: number;
  duoSetupPence: number;
  duoSetupCompareAtPence: number;
  duoMaintenanceMonthlyPence: number;
  feePercent: number;
  feeFixedPence: number;
  feeCapPence: number;
  promoFreeOnlineOrdersPerMonth: number;
  promoDurationMonths: number;
  source: PricingSource;
};

export const FALLBACK_PRICING: PublicPricing = {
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
};

export type PricingCopy = {
  metaDescriptionEn: string;
  metaFreeEn: string;
  /** The Pricing page's search description (DAN-151). */
  metaPricingEn: string;
  heroEn: string;
  heroZh: string;
  heroNoteEn: string;
  heroNoteZh: string;
  /** One short line under the home page's button. The fee is further down the page, with an example. */
  heroPriceEn: string;
  heroPriceZh: string;
  figureCapEn: string;
  figureCapZh: string;
  feeTitleEn: string;
  feeTitleZh: string;
  feeBodyEn: string;
  feeBodyZh: string;
  feePromoEn: string;
  feePromoZh: string;
  /** The same offer in two parts, for the home page: what it is, then its terms. Always show both. */
  feePromoLineEn: string;
  feePromoLineZh: string;
  feePromoTermsEn: string;
  feePromoTermsZh: string;
  feeSettlementEn: string;
  feeSettlementZh: string;
  figurePrimary: string;
  figureSecondaryEn: string;
  figureSecondaryZh: string;
  pricingTitleEn: string;
  pricingTitleZh: string;
  pricingLeadEn: string;
  pricingLeadZh: string;
  pricingValueEn: string;
  pricingValueZh: string;
  fitNoteEn: string;
  fitNoteZh: string;
  freeBodyEn: string;
  freeBodyZh: string;
  setupSrEn: string;
  setupSrZh: string;
  maintenanceEn: string;
  maintenanceZh: string;
  freePrice: string;
  setupPrice: string;
  setupComparePrice: string;
};

export function formatGbp(pence: number): string {
  const pounds = pence / 100;
  if (pence % 100 === 0) return `£${pounds}`;
  return `£${pounds.toFixed(2)}`;
}

export function formatPercent(value: number): string {
  const rounded = Math.round(value * 1000) / 1000;
  return `${rounded}%`;
}

/** Whole pence under £1 are written as "10p". */
export function formatPenceEn(pence: number): string {
  if (pence > 0 && pence < 100 && Number.isInteger(pence)) return `${pence}p`;
  return formatGbp(pence);
}

export function formatPenceZh(pence: number): string {
  if (pence > 0 && pence < 100 && Number.isInteger(pence)) return `${pence} 便士`;
  return formatGbp(pence);
}

function feeRateEn(pricing: PublicPricing): string {
  const percent = formatPercent(pricing.feePercent);
  const fixed = formatPenceEn(pricing.feeFixedPence);
  if (pricing.feePercent === 0) return fixed;
  if (pricing.feeFixedPence === 0) return percent;
  return `${percent} plus ${fixed}`;
}

function feeRateZh(pricing: PublicPricing): string {
  const percent = formatPercent(pricing.feePercent);
  const fixed = formatPenceZh(pricing.feeFixedPence);
  if (pricing.feePercent === 0) return fixed;
  if (pricing.feeFixedPence === 0) return percent;
  return `${percent} 加 ${fixed}`;
}

type Offer = { line: string; terms: string };

/**
 * The launch offer, always with when it runs from and what counts: the six
 * months start on the day the shop joins, not at its first order (DAN-285).
 */
function promoEn(pricing: PublicPricing): Offer | null {
  const months = pricing.promoDurationMonths;
  const orders = pricing.promoFreeOnlineOrdersPerMonth;
  if (months <= 0 || orders <= 0) return null;
  const time = months === 1 ? "1 month" : `${months} months`;
  const orderLabel = orders === 1 ? "first order" : `first ${orders} orders`;
  const verb = orders === 1 ? "carries" : "carry";
  return {
    line: `For ${time} from the day your shop joins Dan, the ${orderLabel} paid online each month ${verb} no Dan fee.`,
    terms: "Each month runs from the date you joined, for example from the 14th to the 13th. An order you later refund still counts.",
  };
}

function promoZh(pricing: PublicPricing): Offer | null {
  const months = pricing.promoDurationMonths;
  const orders = pricing.promoFreeOnlineOrdersPerMonth;
  if (months <= 0 || orders <= 0) return null;
  return {
    line: `由店舖加入 Dan 當日起計 ${months} 個月內，每月首 ${orders} 張網上付款的訂單免收 Dan 費用。`,
    terms: "每月由加入日期起計，例如由 14 日至下月 13 日。其後退款的訂單仍計算在內。",
  };
}

/**
 * Stripe's published UK card rates, charged by Stripe and not by Dan
 * (stripe.com/gb/pricing, checked 5 Dec 2026). Check them there before changing.
 */
export const STRIPE_CARD_UK = { percent: 1.5, fixedPence: 20 } as const;
export const STRIPE_CARD_UK_PREMIUM = { percent: 2.8, fixedPence: 20 } as const;
export const STRIPE_CARD_EU = { percent: 2.5, fixedPence: 20 } as const;
export const STRIPE_CARD_INTERNATIONAL = { percent: 3.15, fixedPence: 20 } as const;

/** Order amounts shown in the pricing example table, in pence. */
export const FEE_EXAMPLE_ORDERS_PENCE = [1000, 2000, 3000, 5000, 20000] as const;

export type FeeExampleRow = {
  orderPence: number;
  danPence: number;
  stripePence: number;
  totalPence: number;
  percentOfOrder: number;
  danCapped: boolean;
};

function cardFeePence(orderPence: number, percent: number, fixedPence: number, capPence?: number): { pence: number; capped: boolean } {
  const raw = Math.round((orderPence * percent) / 100) + fixedPence;
  if (capPence == null || raw <= capPence) return { pence: raw, capped: false };
  return { pence: capPence, capped: true };
}

/** What one order paid online costs, on a standard UK card, using Dan's fee and Stripe's UK rate. */
export function feeExample(orderPence: number, pricing: PublicPricing): FeeExampleRow {
  const dan = cardFeePence(orderPence, pricing.feePercent, pricing.feeFixedPence, pricing.feeCapPence);
  const stripe = cardFeePence(orderPence, STRIPE_CARD_UK.percent, STRIPE_CARD_UK.fixedPence);
  const totalPence = dan.pence + stripe.pence;
  return {
    orderPence,
    danPence: dan.pence,
    stripePence: stripe.pence,
    totalPence,
    percentOfOrder: Math.round((totalPence / orderPence) * 1000) / 10,
    danCapped: dan.capped,
  };
}

/** The Pricing page's worked examples. */
export function feeExamples(pricing: PublicPricing): FeeExampleRow[] {
  return FEE_EXAMPLE_ORDERS_PENCE.map((orderPence) => feeExample(orderPence, pricing));
}

/** Compact rate for the fee cards, e.g. "0.5% + 10p". */
export function feeRateShortEn(pricing: PublicPricing): string {
  const percent = formatPercent(pricing.feePercent);
  const fixed = formatPenceEn(pricing.feeFixedPence);
  if (pricing.feePercent === 0) return fixed;
  if (pricing.feeFixedPence === 0) return percent;
  return `${percent} + ${fixed}`;
}

export function feeRateShortZh(pricing: PublicPricing): string {
  return feeRateShortEn(pricing);
}

export function stripeRateShortEn(rate: { percent: number; fixedPence: number }): string {
  return `${formatPercent(rate.percent)} + ${formatPenceEn(rate.fixedPence)}`;
}

function joinParts(parts: Array<string | undefined>, separator: string): string {
  return parts
    .map((part) => part?.trim() ?? "")
    .filter((part) => part !== "")
    .join(separator);
}

/**
 * Dan's fee is on every order paid online, whichever way and provider: a card,
 * Apple Pay, Google Pay or a bank's app. Cash, the shop's own card machine and
 * a bank transfer made by hand carry none (DAN-247). The words name Stripe only
 * until a shop can connect Square (DAN-251, DAN-285).
 */
export function pricingCopy(pricing: PublicPricing): PricingCopy {
  const free = formatGbp(pricing.freeMonthlyPence);
  const setup = formatGbp(pricing.duoSetupPence);
  const compare = formatGbp(pricing.duoSetupCompareAtPence);
  const maintenance = formatGbp(pricing.duoMaintenanceMonthlyPence);
  const cap = formatPenceEn(pricing.feeCapPence);
  const capZh = formatPenceZh(pricing.feeCapPence);
  const rate = feeRateEn(pricing);
  const rateZh = feeRateZh(pricing);
  const offer = promoEn(pricing);
  const offerZh = promoZh(pricing);
  const promo = offer ? `${offer.line} ${offer.terms}` : "";
  const promoChinese = offerZh ? `${offerZh.line}${offerZh.terms}` : "";
  const showFixed = pricing.feePercent > 0 && pricing.feeFixedPence > 0;

  return {
    // Search results show about 155 characters: keep this under 160.
    metaDescriptionEn: `Online orders and payments for small UK businesses. Customers order and pay on their phones. ${free} a month on Dan Basic.`,
    metaFreeEn: `${free} a month on Dan Basic.`,
    metaPricingEn: `What a shop pays for Dan: ${free} a month on Dan Basic, and a capped fee on orders paid online only.`,
    heroEn: joinParts([
      `The monthly plan is ${free}.`,
      `Dan's fee is ${rate} on each order paid online, from the ordering page or a table's QR code, capped at ${cap} an order.`,
      promo,
    ], " "),
    heroZh: joinParts([
      `月費為 ${free}。`,
      `每張網上付款的訂單（網上下單及餐桌二維碼），Dan 的費用為 ${rateZh}，上限 ${capZh}。`,
      promoChinese,
    ], ""),
    heroNoteEn: `Dan Basic is ${free} a month. Dan's fee is ${rate} on each order paid online, capped at ${cap}.`,
    heroNoteZh: `Dan Basic 月費為 ${free}。每張網上付款的訂單，Dan 的費用為 ${rateZh}，上限 ${capZh}。`,
    heroPriceEn: `Dan Basic is ${free} a month.`,
    heroPriceZh: `Dan Basic 月費為 ${free}。`,
    figureCapEn: `capped at ${cap} an order`,
    figureCapZh: `每張訂單上限 ${capZh}`,
    feeTitleEn: `Dan's fee is ${rate} on each order paid online`,
    feeTitleZh: `每張網上付款的訂單，Dan 的費用為 ${rateZh}`,
    feeBodyEn: `Dan's fee applies to every order paid online, from the ordering page or a table's QR code: by card, with Apple Pay or Google Pay, or in a bank's app. The fee is ${rate} on each order, capped at ${cap}. There is no Dan fee on payments in person or on a bank transfer made by hand. Stripe's card processing is charged separately by Stripe: ${stripeRateShortEn(STRIPE_CARD_UK)} for standard UK cards, and ${stripeRateShortEn(STRIPE_CARD_EU)} for EU cards.`,
    feeBodyZh: `Dan 的費用適用於每張網上付款的訂單，包括網上下單及餐桌二維碼，以銀行卡、Apple Pay、Google Pay 或銀行應用程式付款。每張訂單的費用為 ${rateZh}，上限 ${capZh}。現場付款及手動銀行轉賬不收 Dan 的費用。Stripe 的銀行卡處理費由 Stripe 另行收取：英國標準卡為 ${stripeRateShortEn(STRIPE_CARD_UK)}，歐盟卡為 ${stripeRateShortEn(STRIPE_CARD_EU)}。`,
    feePromoEn: promo,
    feePromoZh: promoChinese,
    feePromoLineEn: offer?.line ?? "",
    feePromoLineZh: offerZh?.line ?? "",
    feePromoTermsEn: offer?.terms ?? "",
    feePromoTermsZh: offerZh?.terms ?? "",
    feeSettlementEn:
      "Payments made online are settled directly to the shop, through Stripe. Dan's fee is taken from the payment. Cancel in Dan an order that was paid online, and Dan asks Stripe to refund it in full. When the refund goes through, Dan's fee is returned. Stripe's fee is not. Customers may also pay at the counter, or by bank transfer once staff have confirmed receipt. Neither carries a Dan fee.",
    feeSettlementZh:
      "網上付款經 Stripe 直接結算至店舖。Dan 的費用在該筆付款中扣除。在 Dan 取消已在網上付款的訂單，Dan 會要求 Stripe 全數退款。退款完成後，Dan 的費用會退還，Stripe 的費用則不會。顧客亦可到櫃檯付款，或以銀行轉賬付款（由員工確認收款），兩者均不收 Dan 的費用。",
    figurePrimary: pricing.feePercent > 0 ? formatPercent(pricing.feePercent) : formatPenceEn(pricing.feeFixedPence),
    figureSecondaryEn: showFixed ? `plus ${formatPenceEn(pricing.feeFixedPence)}` : "",
    figureSecondaryZh: showFixed ? `加 ${formatPenceZh(pricing.feeFixedPence)}` : "",
    pricingTitleEn: "What a shop pays, and what that fee covers",
    pricingTitleZh: "店舖支付的費用，以及費用包括甚麼",
    pricingLeadEn: "No monthly fee. You pay Dan only on orders paid online.",
    pricingLeadZh: "沒有月費。只有網上付款的訂單，才收取 Dan 的費用。",
    pricingValueEn:
      "That fee covers your own ordering page, QR codes for collection or the table, and the orders board. Money paid online settles to the shop. Dan does not hold it.",
    pricingValueZh:
      "這項費用包括店舖自己的下單網頁、自取或餐桌二維碼，以及訂單板。網上付款的款項結算至店舖。Dan 不代管款項。",
    fitNoteEn:
      "Dan starts beside your current till for online and QR orders, so you do not need to rip out hardware on day one. If you are happy paying marketplace commission, or you want a full till replacement today, we will tell you straight.",
    fitNoteZh:
      "Dan 先與你現有的收銀機並行，處理網上及二維碼訂單，第一天無需拆除硬件。如果你願意支付交易平台佣金，或今天便要全面更換收銀機，我們會直接說明。",
    freeBodyEn: "Dan Basic is free. The ordering page, QR codes and the orders board are included.",
    freeBodyZh: "Dan Basic 免費使用，包括下單網頁、二維碼及訂單板。",
    setupSrEn: `The usual setup fee is ${compare}. The price is ${setup}. No VAT charged.`,
    setupSrZh: `設置費原價為 ${compare}。現價為 ${setup}。不收取增值稅。`,
    maintenanceEn: `Maintenance is ${maintenance} a month. Hardware is charged separately.`,
    maintenanceZh: `維護費為每月 ${maintenance}。硬件另行收費。`,
    freePrice: free,
    setupPrice: setup,
    setupComparePrice: compare,
  };
}

type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function metaString(meta: unknown, key: string): string | undefined {
  if (!isRecord(meta)) return undefined;
  const value = meta[key];
  if (typeof value === "string" && value.trim() !== "") return value.trim();
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return undefined;
}

function metaNumber(meta: unknown, key: string): number | null {
  const raw = metaString(meta, key);
  if (raw == null || !/^\d+(\.\d+)?$/.test(raw)) return null;
  const value = Number(raw);
  if (!Number.isFinite(value) || value < 0) return null;
  return value;
}

function metaInt(meta: unknown, key: string): number | null {
  const value = metaNumber(meta, key);
  if (value == null || !Number.isInteger(value)) return null;
  return value;
}

function productOf(price: Record<string, unknown>): Record<string, unknown> | null {
  if (!isRecord(price.product) || price.product.deleted === true) return null;
  return price.product;
}

function gbpPence(price: Record<string, unknown>): number | null {
  if (typeof price.currency !== "string" || price.currency.toLowerCase() !== "gbp") return null;
  const amount = price.unit_amount;
  if (typeof amount !== "number" || !Number.isInteger(amount) || amount < 0) return null;
  return amount;
}

function isMonthly(price: Record<string, unknown>): boolean {
  if (price.type !== "recurring" || !isRecord(price.recurring)) return false;
  if (price.recurring.interval !== "month") return false;
  const count = price.recurring.interval_count;
  return count == null || count === 1;
}

function firstMetaInt(price: Record<string, unknown>, product: Record<string, unknown>, key: string): number | null {
  return metaInt(product.metadata, key) ?? metaInt(price.metadata, key);
}

function firstMetaNumber(price: Record<string, unknown>, product: Record<string, unknown>, key: string): number | null {
  return metaNumber(product.metadata, key) ?? metaNumber(price.metadata, key);
}

/**
 * Map a Stripe prices list (lookup_keys, product expanded) to public pricing.
 * Returns null when a required price or metadata field is missing, so the
 * caller can use the published fallback rather than a partial catalogue.
 */
export function parseStripePriceList(body: unknown): Omit<PublicPricing, "source"> | null {
  if (!isRecord(body) || !Array.isArray(body.data)) return null;

  const byKey = new Map<string, Record<string, unknown>>();
  for (const item of body.data) {
    if (!isRecord(item) || item.active === false) continue;
    if (typeof item.lookup_key !== "string" || item.lookup_key === "") continue;
    if (!byKey.has(item.lookup_key)) byKey.set(item.lookup_key, item);
  }

  const free = byKey.get(STRIPE_LOOKUP_KEYS.freeMonthly);
  const setup = byKey.get(STRIPE_LOOKUP_KEYS.duoSetup);
  const maintenance = byKey.get(STRIPE_LOOKUP_KEYS.duoMaintenanceMonthly);
  if (!free || !setup || !maintenance) return null;
  if (!isMonthly(free) || !isMonthly(maintenance) || setup.type !== "one_time") return null;

  const freeProduct = productOf(free);
  const setupProduct = productOf(setup);
  const maintenanceProduct = productOf(maintenance);
  if (!freeProduct || !setupProduct || !maintenanceProduct) return null;

  const freeMonthlyPence = gbpPence(free);
  const duoSetupPence = gbpPence(setup);
  const duoMaintenanceMonthlyPence = gbpPence(maintenance);
  const duoSetupCompareAtPence = firstMetaInt(setup, setupProduct, "compare_at_amount");
  const feePercent = firstMetaNumber(free, freeProduct, "dan_fee_percent");
  const feeFixedPence = firstMetaInt(free, freeProduct, "dan_fee_fixed_pence");
  const feeCapPence = firstMetaInt(free, freeProduct, "dan_fee_cap_pence");
  const promoFreeOnlineOrdersPerMonth = firstMetaInt(free, freeProduct, "promo_free_online_orders_per_month");
  const promoDurationMonths = firstMetaInt(free, freeProduct, "promo_duration_months");

  if (
    freeMonthlyPence == null ||
    duoSetupPence == null ||
    duoMaintenanceMonthlyPence == null ||
    duoSetupCompareAtPence == null ||
    duoSetupCompareAtPence <= duoSetupPence ||
    feePercent == null ||
    feeFixedPence == null ||
    feeCapPence == null ||
    promoFreeOnlineOrdersPerMonth == null ||
    promoDurationMonths == null
  ) {
    return null;
  }

  return {
    freeMonthlyPence,
    duoSetupPence,
    duoSetupCompareAtPence,
    duoMaintenanceMonthlyPence,
    feePercent,
    feeFixedPence,
    feeCapPence,
    promoFreeOnlineOrdersPerMonth,
    promoDurationMonths,
  };
}

function stripePricesUrl(): string {
  const params = new URLSearchParams();
  params.append("lookup_keys[]", STRIPE_LOOKUP_KEYS.freeMonthly);
  params.append("lookup_keys[]", STRIPE_LOOKUP_KEYS.duoSetup);
  params.append("lookup_keys[]", STRIPE_LOOKUP_KEYS.duoMaintenanceMonthly);
  params.append("expand[]", "data.product");
  params.set("active", "true");
  params.set("limit", "10");
  return `https://api.stripe.com/v1/prices?${params.toString()}`;
}

export async function loadPricing(options: { key: string | undefined; fetchImpl?: FetchLike }): Promise<PublicPricing> {
  const key = options.key?.trim() ?? "";
  if (key === "") return FALLBACK_PRICING;

  const fetchImpl = options.fetchImpl ?? fetch;
  try {
    const response = await fetchImpl(stripePricesUrl(), {
      headers: { Authorization: `Bearer ${key}` },
      next: { revalidate: PRICING_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      throw new Error(`Stripe prices request failed (${response.status}).`);
    }
    const parsed = parseStripePriceList(await response.json());
    if (!parsed) throw new Error("Stripe pricing response was incomplete.");
    return { ...parsed, source: "stripe" };
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    console.error(`[pricing] Stripe unavailable, using the published fallback. ${message}`);
    return FALLBACK_PRICING;
  }
}
