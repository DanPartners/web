/**
 * Honest answers for shop owners. Only facts already true of Dan.
 * DRAFT Chinese: formal written Chinese (書面語), to be checked before launch.
 */

export type FaqItem = {
  id: string;
  qEn: string;
  qZh: string;
  aEn: string;
  aZh: string;
};

export const faqItems: readonly FaqItem[] = [
  {
    id: "till",
    qEn: "Do I have to replace my till?",
    qZh: "我是否必須更換收銀機？",
    aEn: "No. Dan starts beside the till you already use, for online and QR orders. You do not need to rip out hardware on day one. On Square, pick Square as the till: card payments go to the shop's Square account, and the paid order appears on Square. Other tills such as SumUp POS are planned, and are not available yet.",
    aZh: "不用。Dan 先與你現有的收銀機並行，處理網上及二維碼訂單。第一天無需拆除硬件。使用 Square 時，請把收銀機選為 Square：銀行卡付款記入店舖的 Square 帳戶，已付款的訂單會出現在 Square。其他收銀機（例如 SumUp POS）已在計劃中，目前尚未提供。",
  },
  {
    id: "cost",
    qEn: "What does a shop pay?",
    qZh: "店舖需要支付甚麼費用？",
    aEn: "Dan Basic is free: it has no monthly fee. Dan charges a fee only on orders paid online: by card, with Apple Pay or Google Pay, or in a bank's app. It is capped per order. There is no Dan fee on cash, on your own card machine or on a bank transfer made by hand. Stripe or Square charges its own fee. The current figures and worked examples are on the Pricing page.",
    aZh: "Dan Basic 免費使用，沒有月費。Dan 只就網上付款的訂單收費，即以銀行卡、Apple Pay、Google Pay 或銀行應用程式付款，每張訂單設有上限。現金、店舖自己的刷卡機及手動銀行轉賬，均不收 Dan 的費用。Stripe 或 Square 另行收取手續費。現行收費及計算示例見價錢頁。",
  },
  {
    id: "try",
    qEn: "Can I try Dan without a call?",
    qZh: "可否不經通話便試用 Dan？",
    aEn: "Yes. Open a live demo shop, order as a customer, or open the shop dashboard. Nothing is charged, and no call or sales pitch is required.",
    aZh: "可以。你可開啟示範店舖，以顧客身分下單，或查看店舖訂單板。不會從銀行卡扣款，亦無需通話或聽取銷售介紹。",
  },
  {
    id: "languages",
    qEn: "Can the menu and kitchen tickets be in Chinese and English?",
    qZh: "餐牌及廚房單據可否同時使用中文及英文？",
    aEn: "Yes. The menu can show English, Chinese, or both. Kitchen tickets can print in English, Chinese, or both.",
    aZh: "可以。餐牌可顯示英文、中文或兩者並列。廚房單據可列印英文、中文或兩者。",
  },
  {
    id: "marketplace",
    qEn: "Is Dan a marketplace like the delivery apps?",
    qZh: "Dan 是否像外賣平台那樣的交易平台？",
    aEn: "No. Customers order on your own page, not on a listing beside other shops. Dan does not list the shop on a marketplace, and it does not book a courier.",
    aZh: "不是。顧客在店舖自己的網頁下單，而非在其他店舖旁邊的上架頁。Dan 不會把店舖刊登於交易平台，亦不代訂速遞。",
  },
  {
    id: "fit",
    qEn: "When is Dan the wrong fit?",
    qZh: "甚麼情況下 Dan 並不合適？",
    aEn: "If you are happy paying marketplace commission, or you want a full till replacement today, we will tell you straight. Dan is for shops that want their own ordering page and QR orders, running beside the till they already have.",
    aZh: "如果你願意支付交易平台佣金，或今天便要全面更換收銀機，我們會直接說明。Dan 適合希望擁有自己的下單網頁及二維碼訂單、並與現有收銀機並行使用的店舖。",
  },
];
