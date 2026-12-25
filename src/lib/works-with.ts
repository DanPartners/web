/**
 * Payments and tills, for the home page table.
 *
 * Stripe Connect is the default card integration (the shop's own account).
 * Square is built and being tested, and no shop can connect it yet (DAN-98,
 * DAN-251), so it says "Coming soon" and promises nothing more. SumUp POS and
 * other tills are not built (DAN-99), so they say "Planned" with no date.
 */

export type WorksStatus = "supported" | "planned";

export const worksWithSection = {
  titleEn: "Keep the till. Add online and QR orders beside it.",
  titleZh: "保留收銀機，在旁邊加上網上及二維碼訂單。",
  introEn:
    "Dan runs beside your till, and takes your online and QR orders. Payments online go through Stripe. If you use Stripe already, sign in with the same details when you connect. Stripe opens a new account for the shop under it, and Dan's card payments go there.",
  introZh:
    "Dan 與你的收銀機並行使用，處理網上及二維碼訂單。網上付款經 Stripe 處理。如已在使用 Stripe，連接時可用相同的登入資料登入，Stripe 會在其下為店舖開設新帳戶，經 Dan 的銀行卡付款會存入該帳戶。",
};

export type WorksRow = {
  id: string;
  nameEn: string;
  nameZh: string;
  noteEn?: string;
  noteZh?: string;
  status: WorksStatus;
  statusEn: string;
  statusZh: string;
  detailEn: string;
  detailZh: string;
  contactEn?: string;
  contactZh?: string;
};

export const worksWithRows: readonly WorksRow[] = [
  {
    id: "stripe",
    nameEn: "Stripe",
    nameZh: "Stripe",
    status: "supported",
    statusEn: "Supported",
    statusZh: "現已支援",
    detailEn: "Payments go straight to your own Stripe account, through Stripe Connect. Dan does not hold the money.",
    detailZh: "款項經 Stripe Connect 直接存入你自己的 Stripe 帳戶，Dan 不代管款項。",
  },
  {
    id: "square",
    nameEn: "Square",
    nameZh: "Square",
    status: "planned",
    statusEn: "Coming soon",
    statusZh: "即將推出",
    detailEn: "Built, and being tested. Not open to shops yet.",
    detailZh: "已完成開發，正在測試，尚未向店舖開放。",
  },
  {
    id: "other",
    nameEn: "Other tills",
    nameZh: "其他收銀機",
    noteEn: "SumUp POS and others",
    noteZh: "例如 SumUp POS 及其他",
    status: "planned",
    statusEn: "Planned",
    statusZh: "計劃中",
    detailEn: "Keep using it as you do today, with Dan beside it. A direct connection is planned, and is not available yet.",
    detailZh: "照常使用即可，Dan 可在旁並行。直接連接已在計劃中，目前尚未提供。",
    contactEn: "Tell us which till you use",
    contactZh: "告訴我們你使用哪款收銀機",
  },
  {
    id: "none",
    nameEn: "No payment provider yet",
    nameZh: "尚未有付款服務",
    status: "supported",
    statusEn: "Supported",
    statusZh: "現已支援",
    detailEn:
      "We will help you set up Stripe, on your own account. Dan runs beside the way you take orders today, whether that is a till or paper tickets.",
    detailZh: "我們會協助你以自己的帳戶設定 Stripe。Dan 可與你現有的接單方式並行使用，不論是收銀機或紙本單據。",
  },
];

export function worksWithStrings(): string[] {
  const section = Object.values(worksWithSection);
  const rows = worksWithRows.flatMap((row) =>
    [row.nameEn, row.nameZh, row.noteEn, row.noteZh, row.statusEn, row.statusZh, row.detailEn, row.detailZh, row.contactEn, row.contactZh].filter(
      (value): value is string => Boolean(value),
    ),
  );
  return [...section, ...rows];
}
