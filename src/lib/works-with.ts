/**
 * Payments and tills, for the home page table.
 *
 * Stripe is the only card integration in use today (Stripe Connect, on the
 * shop's own account). Square is not shipped: the public site listed it as
 * "Coming soon", so this table says "Supported, launching soon" and the
 * detail says it is not available yet. Do not call Square live.
 * SumUp POS and other tills stay "Coming soon".
 */

export type WorksStatus = "supported" | "launching" | "soon";

export const worksWithSection = {
  eyebrowEn: "Works with",
  eyebrowZh: "配合使用",
  titleEn: "Payments and tills",
  titleZh: "付款及收銀機",
  introEn:
    "Dan does not replace your till. The shop can keep its existing till system. Already on Stripe? Dan works with the account you have. Square is supported and launching soon: once it is available, payments will run through the shop's own Square account. Using a different till, such as SumUp POS? Those integrations are on the way, so talk to us. No payment provider yet? We will set you up with Stripe, on the shop's own account.",
  introZh:
    "Dan 不會取代你的收銀機，店舖可保留現有的收銀系統。已在使用 Stripe？Dan 可配合你現有的帳戶。Square 已納入支援，即將推出：可供使用時，付款將經店舖自己的 Square 帳戶處理。使用其他收銀機（例如 SumUp POS）？相關連接即將提供，歡迎與我們聯絡。尚未有付款服務？我們會協助你以店舖自己的帳戶設定 Stripe。",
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
    detailEn: "Payments go straight to the shop's own Stripe account, through Stripe Connect. Dan does not hold the money.",
    detailZh: "款項經 Stripe Connect 直接記入店舖自己的 Stripe 帳戶。Dan 不代管款項。",
  },
  {
    id: "square",
    nameEn: "Square",
    nameZh: "Square",
    status: "launching",
    statusEn: "Supported, launching soon",
    statusZh: "支援，即將推出",
    detailEn: "When it launches, payments will run through the shop's own Square account. It is not available yet.",
    detailZh: "推出後，付款將經店舖自己的 Square 帳戶處理。目前尚未提供。",
  },
  {
    id: "other",
    nameEn: "Other tills",
    nameZh: "其他收銀機",
    noteEn: "SumUp POS and others",
    noteZh: "例如 SumUp POS 及其他",
    status: "soon",
    statusEn: "Coming soon",
    statusZh: "即將推出",
    detailEn: "Integrations for other tills are on the way.",
    detailZh: "其他收銀機的連接即將提供。",
    contactEn: "Talk to us about your setup",
    contactZh: "歡迎與我們聯絡，說明你的設置",
  },
  {
    id: "none",
    nameEn: "No payment provider yet",
    nameZh: "尚未有付款服務",
    status: "supported",
    statusEn: "Supported",
    statusZh: "現已支援",
    detailEn:
      "We will set you up with Stripe, on the shop's own account. Dan runs alongside how you take orders today, including an existing till or paper tickets. Dan does not hold the money.",
    detailZh: "我們會協助你以店舖自己的帳戶設定 Stripe。Dan 可與你現有的接單方式並行使用，包括現有收銀機或紙本單據。Dan 不代管款項。",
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
