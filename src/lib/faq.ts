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
    aEn: "No. Dan runs beside the till you already use, and takes your online and QR orders. You can keep the hardware you have. A connection to Square is being tested and is not open to shops yet. Other tills, such as SumUp POS, are planned and are not available yet.",
    aZh: "不用。Dan 可與你現有的收銀機並行使用，處理網上及二維碼訂單，現有硬件可以繼續使用。與 Square 的連接正在測試，尚未向店舖開放。其他收銀機（例如 SumUp POS）已在計劃中，目前尚未提供。",
  },
  {
    id: "cost",
    qEn: "What does a shop pay?",
    qZh: "店舖需要支付甚麼費用？",
    aEn: "Dan Basic is free: it has no monthly fee. Dan charges only on orders paid online: by card, with Apple Pay or Google Pay, or in a bank's app. The fee is capped per order. There is none on cash, on your own card machine or on a bank transfer made by hand. Stripe charges its own fee as well. The Pricing page has today's figures and worked examples.",
    aZh: "Dan Basic 免費使用，沒有月費。Dan 只就網上付款的訂單收費，即以銀行卡、Apple Pay、Google Pay 或銀行應用程式付款的訂單，每張設有上限。現金、店舖自己的刷卡機及手動銀行轉賬，均不收 Dan 的費用。Stripe 另行收取手續費。現行收費及計算示例，請見價錢頁。",
  },
  {
    id: "try",
    qEn: "Can I try Dan without a call?",
    qZh: "可否不經通話便試用 Dan？",
    aEn: "Yes. Order as a customer at a demo shop, or open its dashboard and see the shop's side. Nothing is charged, and you do not need to speak to us first.",
    aZh: "可以。你可在示範店舖以顧客身分下單，或開啟管理介面，從店舖的角度查看。不會收取任何款項，亦無需先與我們通話。",
  },
  {
    id: "languages",
    qEn: "Can the menu and kitchen tickets be in Chinese and English?",
    qZh: "餐牌及廚房單據可否同時使用中文及英文？",
    aEn: "Yes. The menu can show English, Chinese or both, and kitchen tickets can print in English, Chinese or both.",
    aZh: "可以。餐牌可顯示英文、中文或兩者並列。廚房單據可列印英文、中文或兩者。",
  },
  {
    id: "marketplace",
    qEn: "Is Dan a marketplace like the delivery apps?",
    qZh: "Dan 是否像外賣平台那樣的交易平台？",
    aEn: "No. Customers order on your own page, with no other shops beside you. Dan does not book couriers: delivery is by your own driver.",
    aZh: "不是。顧客在店舖自己的點餐網頁下單，旁邊不會列出其他店舖。Dan 不代訂速遞，外送由你自己的司機負責。",
  },
  {
    id: "fit",
    qEn: "Is Dan right for my shop?",
    qZh: "Dan 是否適合我的店舖？",
    aEn: "Dan suits a shop that wants its own ordering page and QR orders. It does not bring new customers the way a delivery app can: it is for the customers who already know you.",
    aZh: "如果你希望擁有自己的點餐網頁及二維碼訂單，Dan 便適合你的店舖。Dan 不會像外賣平台那樣帶來新顧客，而是為已認識你的顧客而設。",
  },
];
