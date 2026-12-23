import type { FeatureSlug } from "./features.ts";

/**
 * Dan Basic beside Dan Pro, on the Pricing page (DAN-223). Only what is built
 * is here, as the wiki's Plans-and-Tiers has it. Dan Pro's price is undecided:
 * never state one, nor the smaller fee that is planned for it.
 *
 * DRAFT zh, as elsewhere on the site.
 */

/** What every shop has, whatever its plan. */
export const inBothPlans: FeatureSlug[] = [
  "ordering-page",
  "order-ahead",
  "table-ordering",
  "delivery",
  "ways-to-pay",
  "orders-board",
  "kitchen-printing",
  "sales",
];

export type PlanRow = {
  key: string;
  nameEn: string;
  nameZh: string;
  basicEn: string;
  basicZh: string;
  proEn: string;
  proZh: string;
  /** The features Dan Pro adds here. Each has a page. */
  pro: FeatureSlug[];
};

/** Where the two plans differ. */
export const planRows: PlanRow[] = [
  {
    key: "address",
    nameEn: "Ordering page",
    nameZh: "點餐網頁",
    basicEn: "Your colour and logo, on a Dan web address",
    basicZh: "採用店舖的顏色及標誌，使用 Dan 的網址",
    proEn: "Also your own web address, or a site designed for your shop",
    proZh: "另可使用自己的網址，或採用專為店舖設計的網站",
    pro: ["own-web-address", "own-ordering-site"],
  },
  {
    key: "menu",
    nameEn: "Menu",
    nameZh: "餐牌",
    basicEn: "English and Chinese, served all day",
    basicZh: "中英文，全日供應",
    proEn: "Also ten more languages, and menus by time of day",
    proZh: "另有十種語言，並可設定時段餐牌",
    pro: ["menu-languages", "menus-by-time-of-day"],
  },
  {
    key: "stock",
    nameEn: "Stock",
    nameZh: "存貨",
    basicEn: "Mark an item sold out with one tap",
    basicZh: "一按即可標示項目售罄",
    proEn: "Also stock counts: an item sells out by itself at zero",
    proZh: "另可記錄存貨數量，數量為零時自動售罄",
    pro: ["stock-counts"],
  },
  {
    key: "tables",
    nameEn: "Tables",
    nameZh: "堂食",
    basicEn: "A QR card for each table, one shared bill and the floor plan",
    basicZh: "每枱一張 QR 碼卡、共用賬單及枱位圖",
    proEn: "Also table bookings, and calls from tables",
    proZh: "另設訂座及餐桌召喚",
    pro: ["table-bookings", "table-calls"],
  },
  {
    key: "kitchen",
    nameEn: "Kitchen",
    nameZh: "廚房",
    basicEn: "Tickets on Star kitchen printers",
    basicZh: "以 Star 廚房打印機列印單據",
    proEn: "Also a screen for each kitchen station",
    proZh: "另可為每個廚房工作站設置畫面",
    pro: ["kitchen-screens"],
  },
  {
    key: "offers",
    nameEn: "Offers",
    nameZh: "優惠",
    basicEn: "Discounts you set for the whole bill",
    basicZh: "由你設定的全單折扣",
    proEn: "Also promo codes for customers to type at checkout",
    proZh: "另設優惠碼，供顧客結賬時輸入",
    pro: ["promo-codes"],
  },
  {
    key: "ai",
    nameEn: "AI",
    nameZh: "AI",
    basicEn: "Not included",
    basicZh: "不包括",
    proEn: "An assistant in the dashboard, and Dan MCP for Claude or ChatGPT",
    proZh: "管理介面內的 AI 助手，以及供 Claude 或 ChatGPT 使用的 Dan MCP",
    pro: ["ai-assistant"],
  },
];
