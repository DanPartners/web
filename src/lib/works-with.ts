/**
 * Payments and tills, for the home page table.
 *
 * Stripe Connect is the default card integration (the shop's own account).
 * A shop on Square takes Dan card payments on its own Square account, and
 * the paid order appears on Square (DAN-98). SumUp POS and other tills are
 * not built (DAN-99), so they say "Planned" with no date.
 */

export type WorksStatus = "supported" | "planned";

export const worksWithSection = {
  eyebrowEn: "Works with",
  eyebrowZh: "配合使用",
  titleEn: "Keep the till. Add online and QR orders beside it.",
  titleZh: "保留收銀機，在旁邊加上網上及二維碼訂單。",
  introEn:
    "Dan does not replace your till. Keep your existing till system, and run Dan beside it for online and QR orders. You do not need to rip out hardware on day one. Already on Stripe? You can sign in with your Stripe login when you connect: Stripe opens a new account for the shop under it, and Dan's card payments go there. On Square? Pick Square as the till: customers pay on the shop's Square account, and the paid order appears on Square. No payment provider yet? We will set you up with Stripe, on the shop's own account. Other tills, such as SumUp POS, are planned but not available yet. If you want a full till replacement today, we will tell you straight.",
  introZh:
    "Dan 不會取代你的收銀機。店舖可保留現有的收銀系統，並讓 Dan 在旁邊處理網上及二維碼訂單。第一天無需拆除硬件。已在使用 Stripe？連接時可用你的 Stripe 登入資料登入，Stripe 會在其下為店舖開設新帳戶，經 Dan 的銀行卡付款會存入該帳戶。使用 Square？請把收銀機選為 Square：顧客在店舖的 Square 帳戶付款，已付款的訂單會出現在 Square。尚未有付款服務？我們會協助你以店舖自己的帳戶設定 Stripe。其他收銀機（例如 SumUp POS）已在計劃中，但目前尚未提供。如果你今天便要全面更換收銀機，我們會直接說明。",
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
    status: "supported",
    statusEn: "Supported",
    statusZh: "現已支援",
    detailEn: "Card payments go to the shop's own Square account. The paid order appears on Square POS. Dan's fee is the same as on Stripe.",
    detailZh: "銀行卡付款記入店舖自己的 Square 帳戶。已付款的訂單會出現在 Square 收銀機。Dan 的費用與 Stripe 相同。",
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
    detailEn: "Not available yet.",
    detailZh: "目前尚未提供。",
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
