import type { Lang } from "./lang.ts";

/**
 * Dan's own words on the phone the home page draws, in both languages (DAN-231).
 * Each is the ordering site's word for the same thing (DanPartners/order,
 * src/lib/i18n.ts): take a change from there. A shop's own words (its names,
 * dishes and address) are in src/lib/shop-picker.ts.
 */
export type PhoneWords = {
  collection: string;
  eatIn: (table: string) => string;
  table: (table: string) => string;
  tableLine: string;
  openNow: string;
  onMenu: (count: number) => string;
  allergens: string;
  from: (price: string) => string;
  inOrder: (count: number) => string;
  yourBill: string;
  items: (count: number) => string;
  notSent: string;
  awaitingNumber: string;
  orderLine: (number: string, where: string) => string;
  collectionWay: string;
  total: string;
  paid: string;
  sent: string;
  payToSend: string;
  payBeforeLeaving: string;
  payBeforeLeavingHint: string;
  pay: (total: string) => string;
  send: (total: string) => string;
  ready: string;
  showAtCounter: (number: string) => string;
  live: string;
  says: { new: string; preparing: string; ready: string };
  stations: string[];
  tableStations: string[];
  bill: string;
  callStaff: string;
  callTitle: string;
  callHint: string;
  /** The story asks for the first of them. */
  calls: string[];
  askForBill: string;
  askForBillHint: string;
  callSent: string;
  callSeen: string;
};

export const PHONE_WORDS: Record<Lang, PhoneWords> = {
  en: {
    collection: "Order for collection",
    eatIn: (table) => `Eat in · ${table}`,
    table: (table) => table,
    tableLine: "Order from your table. We bring it to you.",
    openNow: "Open now",
    onMenu: (count) => `${count} on the menu`,
    allergens: "Allergens",
    from: (price) => `from ${price}`,
    inOrder: (count) => `${count} in your order`,
    yourBill: "Your bill",
    items: (count) => (count === 1 ? "1 item" : `${count} items`),
    notSent: "Not sent yet",
    awaitingNumber: "Number given once paid",
    orderLine: (number, where) => `Order ${number} · ${where}`,
    collectionWay: "Collection",
    total: "Total",
    paid: "Paid",
    sent: "Sent",
    payToSend: "Pay to send your order to the shop.",
    payBeforeLeaving: "Pay at the counter before you leave",
    payBeforeLeavingHint: "Pay at the counter before you leave.",
    pay: (total) => `Pay ${total} now`,
    send: (total) => `Place order and pay ${total} at the counter before you leave`,
    ready: "Ready",
    showAtCounter: (number) => `Show ${number} at the counter to collect it.`,
    live: "Live",
    says: { new: "Sent. Waiting for the shop to accept it.", preparing: "Your order: being prepared.", ready: "Ready to collect." },
    stations: ["Received", "Being prepared", "Ready to collect", "Collected"],
    tableStations: ["Received", "Being prepared", "On its way", "Served"],
    bill: "Bill",
    callStaff: "Call staff",
    callTitle: "What can we bring you?",
    callHint: "Staff see it on their screen. You can keep ordering.",
    calls: ["Water", "Cutlery", "Napkins", "Someone to come over"],
    askForBill: "Ask for the bill",
    askForBillHint: "Staff bring the bill to your table. You can still order until then.",
    callSent: "Sent",
    callSeen: "Staff have seen it",
  },
  "zh-Hant": {
    collection: "自取點餐",
    eatIn: (table) => `堂食 · ${table.replace(/^Table /, "枱號 ")}`,
    table: (table) => table.replace(/^Table /, "枱號 "),
    tableLine: "在座位點餐，我們會送到你的枱。",
    openNow: "營業中",
    onMenu: (count) => `餐牌上有 ${count} 款`,
    allergens: "致敏原",
    from: (price) => `${price} 起`,
    inOrder: (count) => `${count} 已在訂單`,
    yourBill: "你的賬單",
    items: (count) => `${count} 項目`,
    notSent: "尚未送出",
    awaitingNumber: "付款後會有號碼",
    orderLine: (number, where) => `訂單 ${number} · ${where}`,
    collectionWay: "自取",
    total: "總數",
    paid: "已付款",
    sent: "已送出",
    payToSend: "付款後，訂單便會送到店舖。",
    payBeforeLeaving: "用餐後到櫃檯付款",
    payBeforeLeavingHint: "用餐後到櫃檯付款。",
    pay: (total) => `立即支付 ${total}`,
    send: (total) => `落單，並於離開前到櫃檯支付 ${total}`,
    ready: "已做好",
    showAtCounter: (number) => `請在櫃枱出示 ${number} 取餐。`,
    live: "即時",
    says: { new: "已送出，等待店舖接單。", preparing: "你的訂單：準備中。", ready: "可以取餐。" },
    stations: ["已收到", "準備中", "可以取餐", "已取餐"],
    tableStations: ["已收到", "準備中", "送餐中", "已上菜"],
    bill: "賬單",
    callStaff: "呼叫店員",
    callTitle: "需要甚麼？",
    callHint: "店員會在螢幕上看到。你可以繼續點餐。",
    calls: ["水", "餐具", "紙巾", "請過來"],
    askForBill: "埋單",
    askForBillHint: "店員會把帳單送到枱上。在此之前仍可加單。",
    callSent: "已通知",
    callSeen: "店員已看到",
  },
};
