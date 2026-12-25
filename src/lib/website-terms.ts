import { site } from "../site.ts";
import { LANG_KEY } from "./lang.ts";
import type { LegalPart, Words } from "./legal.ts";
import { UNCOUNTED_KEY } from "./visits.ts";

/**
 * The website terms at /terms/ (DAN-285): for people who read this site. The
 * terms for shops are another document, which an owner accepts in the
 * dashboard. Say nothing here that is not true today: that no shop uses Dan
 * yet and that Dan Pro is not on sale are the first two to change.
 *
 * DRAFT Chinese, as elsewhere: to be checked by a native reader.
 */

const email = `[${site.contactEmail}](mailto:${site.contactEmail})`;

export const termsChanged: Words = {
  en: "Last changed on 25 December 2026.",
  zh: "最後更新：2026 年 12 月 25 日。",
};

export const termsParts: readonly LegalPart[] = [
  {
    id: "who",
    title: { en: "Who runs this site", zh: "本網站由誰營運" },
    blocks: [
      {
        en: `Slashie Ltd, trading as Dan Partners. It is registered in England and Wales, company no. 17276315, and its registered office is 66 Paul Street, London, EC2A 4NA. It is not registered for VAT. Write to ${email}.`,
        zh: `由 Slashie Ltd（以 Dan Partners 名義營業）營運。該公司於英格蘭及威爾斯註冊，公司編號 17276315，註冊辦事處為 66 Paul Street, London, EC2A 4NA，並未登記增值稅（VAT）。電郵：${email}。`,
      },
    ],
  },
  {
    id: "for",
    title: { en: "What the site is for", zh: "本網站的用途" },
    blocks: [
      {
        en: "The site tells businesses about Dan. Dan is for businesses, not for consumers. Dan is in a trial and opens by invitation. No shop uses it yet.",
        zh: "本網站向商戶介紹 Dan。Dan 為商戶而設，並非供消費者使用。Dan 現正試用，以邀請方式開放，暫未有店舖使用。",
      },
    ],
  },
  {
    id: "what-we-say",
    title: { en: "What we say here", zh: "本網站的內容" },
    blocks: [
      {
        list: [
          { en: "We take care to keep the site right and up to date. Tell us if something is wrong.", zh: "我們致力確保內容正確及更新。如有錯誤，請告訴我們。" },
          {
            en: "A feature marked \"Coming soon\" is not open to shops yet. Dan Pro is not on sale yet, and its price is not set.",
            zh: "標示「即將推出」的功能尚未向店舖開放。Dan Pro 暫未發售，價錢亦未確定。",
          },
          {
            en: "The prices are the standard ones today, and they can change. If your shop joins Dan, what you pay is in the deal that you accept.",
            zh: "所列價錢為現時的標準價錢，日後可能更改。如你的店舖加入 Dan，收費以你所接受的安排為準。",
          },
          {
            en: "Stripe sets its own fees, and those can change. Check them at [stripe.com/gb/pricing](https://stripe.com/gb/pricing).",
            zh: "Stripe 自行訂定其收費，並可能更改。請於 [stripe.com/gb/pricing](https://stripe.com/gb/pricing) 查閱。",
          },
        ],
      },
    ],
  },
  {
    id: "demo",
    title: { en: "The demo shops", zh: "示範店舖" },
    blocks: [
      {
        list: [
          { en: "The demo shops are not real. Nothing is charged, and nothing is made or delivered.", zh: "示範店舖並非真實店舖。不會收取任何費用，亦不會製作或交付任何物品。" },
          {
            en: "Please do not type real names, numbers, addresses or notes. Other visitors can see the demo dashboard.",
            zh: "請勿輸入真實的姓名、號碼、地址或備註。其他訪客可看到示範管理介面。",
          },
          {
            en: "The menus, prices, allergens and pictures there are examples. Many of the pictures are made with AI. Never rely on a demo for allergen information.",
            zh: "當中的餐牌、價錢、致敏原及圖片均為示例，不少圖片以 AI 製作。切勿依賴示範店舖的致敏原資料。",
          },
        ],
      },
    ],
  },
  {
    id: "ours",
    title: { en: "Our words, pictures and name", zh: "我們的文字、圖片及名稱" },
    blocks: [
      {
        en: "The site's words, pictures, design and the Dan name belong to us or to those who let us use them. You may look at the site, share links to it and quote it fairly. Ask us before you do more.",
        zh: "本網站的文字、圖片、設計及 Dan 名稱，屬於我們或授權我們使用的人士。你可以瀏覽本網站、分享其連結，並作合理引用。如需作其他用途，請先徵得我們同意。",
      },
    ],
  },
  {
    id: "links",
    title: { en: "Links", zh: "連結" },
    blocks: [{ en: "We link to other sites, such as a payment provider's. We do not control them.", zh: "我們會連結至其他網站，例如付款服務商的網站。我們無法控制這些網站。" }],
  },
  {
    id: "responsibility",
    title: { en: "Our responsibility", zh: "我們的責任" },
    blocks: [
      {
        en: "Nothing here limits our responsibility for death or injury caused by our negligence, for fraud, or for anything else that the law does not let us limit. The site is free and gives general information. It is not advice on law, tax or food safety. If you use Dan for your shop, the terms for shops apply instead.",
        zh: "本條款並不限制我們因疏忽而引致死亡或受傷、因欺詐，或因法律不容許限制的任何其他事宜所須承擔的責任。本網站免費提供一般資訊，並不構成法律、稅務或食物安全方面的意見。如你的店舖使用 Dan，則適用店舖條款。",
      },
    ],
  },
  {
    id: "law",
    title: { en: "Law", zh: "適用法律" },
    blocks: [{ en: "The law of England and Wales applies to these terms.", zh: "本條款受英格蘭及威爾斯法律管轄。" }],
  },
  {
    id: "cookies",
    title: { en: "Cookies, and what this site keeps on your device", zh: "Cookies 及本網站在你裝置上儲存的內容" },
    blocks: [
      {
        en: "This site sets no cookies. It keeps nothing for advertising, and nothing that follows you to other sites. Your browser keeps two choices, until you clear them:",
        zh: "本網站不設 cookies，不會儲存任何廣告用途的內容，亦不會在其他網站追蹤你。你的瀏覽器會儲存以下兩項選擇，直至你清除為止：",
      },
      {
        list: [
          {
            en: `Your language, once you choose one, so that you do not have to choose it again. Its name is ${LANG_KEY}.`,
            zh: `你所選的語言（作出選擇後），以免你再次選擇。名稱為 ${LANG_KEY}。`,
          },
          {
            en: `That you do not want your visits counted, if you say so. Its name is ${UNCOUNTED_KEY}.`,
            zh: `你不希望我們統計你的瀏覽（如你有此選擇）。名稱為 ${UNCOUNTED_KEY}。`,
          },
        ],
      },
    ],
  },
  {
    id: "visits",
    title: { en: "How we count visits", zh: "我們如何統計瀏覽次數" },
    blocks: [
      {
        en: "We use Vercel Web Analytics only to see which pages people use, so that we can improve this site. It uses no cookies. It records the page, the site you came from, your rough location, and your type of device and browser. For up to a day it tells one visitor from another by a code made from your request. We see totals, not people.",
        zh: "我們使用 Vercel Web Analytics，只為了解哪些頁面有人使用，以改善本網站。它不使用 cookies，會記錄頁面、來源網站、大概位置，以及裝置和瀏覽器類型。在最長一天內，系統會以根據你的請求產生的代碼區分不同訪客。我們看到的是總數，而非個人。",
      },
      { visitChoice: true },
    ],
  },
  {
    id: "others",
    title: { en: "Demo shops, ordering pages and the dashboard", zh: "示範店舖、下單網頁及管理介面" },
    blocks: [
      {
        en: "They keep more on your device so that they can work. The [privacy notice](/privacy#device) lists it.",
        zh: "它們需要在你的裝置上儲存更多內容才能運作。詳情載於[私隱通知](/privacy#device)。",
      },
    ],
  },
];
