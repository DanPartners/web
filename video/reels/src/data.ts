// What each Reel shows: the demo shop as its ordering page has it (names,
// prices, options, theme colour and photos from order.dan.partners), and the
// beats with their captions. Beat starts are seconds from the first frame and
// stay fixed, so a voiceover or music can be laid to them later.

export type ReelId = 'stall' | 'takeaway' | 'cafe' | 'restaurant'

export type Dish = {
  num: number
  en: string
  zh: string
  /** Pence. */
  price: number
  from?: boolean
  photo?: string
  /** Shown under the name on a list row (the table menu). */
  blurb?: string
}

export type OptionGroup = { en: string; zh: string; options: { en: string; zh: string; extra?: string }[]; picked: number; pick?: number }

export type Shop = {
  en: string
  zh: string
  address: string
  logo: string
  accent: string
  accentDeep: string
  accentInk: string
  hero: string
  /** The menu's first category. */
  category: { en: string; zh: string; count: number }
  dishes: Dish[]
}

/** What the shop shows on screen: the view under the captions. */
export type View = 'title' | 'phone' | 'dash' | 'end'

// zh: the Chinese caption, with | between phrases. Lines break only there.
export type Beat = { at: number; view: View; zh: string; en: string }

export type Reel = {
  id: ReelId
  kind: 'collection' | 'table'
  /** The shop type, for the title card. */
  title: { zh: string; en: string }
  shop: Shop
  duration: number
  beats: Beat[]
  order: number
}

const photo = (name: string) => `/shops/${name}`

export const SHOPS = {
  takoyaki: {
    en: 'Takoyaki Party',
    zh: '章魚燒派對',
    address: 'order.dan.partners/demo',
    logo: photo('takoyaki-logo.jpg'),
    accent: '#d9480f',
    accentDeep: '#a9380c',
    accentInk: '#c8420e',
    hero: 'Order ahead on your phone, pay, and skip the queue. We will tell you here when it is ready.',
    category: { en: 'Classics', zh: '經典口味', count: 3 },
    dishes: [
      { num: 1, en: 'Original Osaka', zh: '元祖大阪', price: 700, from: true, photo: photo('takoyaki-original.jpg') },
      { num: 2, en: 'Molten Egg & 3.7 Milk', zh: '3.7牛乳流心玉子', price: 775, from: true, photo: photo('takoyaki-molten.jpg') },
      { num: 5, en: 'Japanese Honey Mustard', zh: '和風蜜糖芥末', price: 750, from: true, photo: photo('takoyaki-3.jpg') },
      { num: 3, en: 'Torched Lava Cheese Crunch', zh: '火炙熔岩芝士脆脆', price: 800, from: true, photo: photo('takoyaki-4.jpg') },
    ],
  },
  pearl: {
    en: 'Pearl Party',
    zh: '珍珠派對',
    address: 'pearl-party.dan.partners',
    logo: photo('pearl-logo.jpg'),
    accent: '#7b4fa6',
    accentDeep: '#603e81',
    accentInk: '#7b4fa6',
    hero: 'Order ahead on your phone, pay, and skip the queue. We will tell you here when it is ready.',
    category: { en: 'Milk tea', zh: '奶茶', count: 4 },
    dishes: [
      { num: 1, en: 'Classic Pearl Milk Tea', zh: '珍珠奶茶', price: 450, from: true, photo: photo('pearl-classic.webp') },
      { num: 2, en: 'Brown Sugar Pearl Milk', zh: '黑糖珍珠鮮奶', price: 520, from: true, photo: photo('pearl-brown-sugar.webp') },
      { num: 3, en: 'Taro Milk Tea', zh: '香芋奶茶', price: 490, from: true, photo: photo('pearl-taro.webp') },
      { num: 4, en: 'Hokkaido Milk Tea', zh: '北海道奶茶', price: 480, from: true, photo: photo('pearl-hokkaido.webp') },
    ],
  },
  mill: {
    en: 'Mill Lane Café',
    zh: '磨坊巷咖啡店',
    address: 'order.dan.partners/mill-lane',
    logo: photo('mill-logo.jpg'),
    accent: '#3d6b4f',
    accentDeep: '#30533e',
    accentInk: '#3d6b4f',
    hero: 'Order ahead on your phone, pay, and skip the queue. We will tell you here when it is ready.',
    category: { en: 'Coffee', zh: '咖啡', count: 2 },
    dishes: [
      { num: 1, en: 'Flat white', zh: '馥芮白', price: 340, from: true, photo: photo('mill-flat-white.jpg') },
      { num: 2, en: 'Cappuccino', zh: '卡布奇諾', price: 350, from: true, photo: photo('mill-cappuccino.jpg') },
      { num: 5, en: 'Bacon roll', zh: '煙肉卷', price: 550, photo: photo('mill-bacon-roll.jpg') },
      { num: 6, en: 'Eggs on toast', zh: '吐司配蛋', price: 750, photo: photo('mill-eggs.jpg') },
    ],
  },
  oak: {
    en: 'The Oak Room',
    zh: '橡木廳餐廳',
    address: 'order.dan.partners/the-oak-room',
    logo: photo('oak-logo.jpg'),
    accent: '#6b3e2e',
    accentDeep: '#533024',
    accentInk: '#6b3e2e',
    hero: 'Order from your table. Pay at the end, and we bring it to you.',
    category: { en: 'Mains', zh: '主菜', count: 4 },
    dishes: [
      { num: 1, en: 'Soup of the day', zh: '是日例湯', price: 650, blurb: 'Ask the table what is on today. Served with bread.' },
      { num: 4, en: 'Fish and chips', zh: '炸魚薯條', price: 1650, blurb: 'Beer-battered haddock, chips, mushy peas and tartare sauce.' },
      { num: 5, en: 'Steak and ale pie', zh: '牛排啤酒餡餅', price: 1700, blurb: 'Slow-cooked beef in ale, under a shortcrust lid, with mash and greens.' },
    ],
  },
} satisfies Record<string, Shop>

export const OPTIONS: Record<ReelId, OptionGroup[]> = {
  stall: [{ en: 'Pieces', zh: '粒數', picked: 0, options: [{ en: '6 pieces', zh: '6粒' }, { en: '8 pieces', zh: '8粒', extra: '+£1.50' }] }],
  takeaway: [
    {
      en: 'Sugar',
      zh: '甜度',
      picked: 0,
      pick: 2,
      options: [
        { en: '100% sugar', zh: '正常甜' },
        { en: '70% sugar', zh: '少甜' },
        { en: '50% sugar', zh: '半甜' },
        { en: '30% sugar', zh: '微甜' },
        { en: '0% sugar', zh: '無糖' },
      ],
    },
    { en: 'Ice', zh: '冰量', picked: 0, pick: 1, options: [{ en: 'Normal ice', zh: '正常冰' }, { en: 'Less ice', zh: '少冰' }, { en: 'No ice', zh: '走冰' }] },
  ],
  cafe: [{ en: 'Milk', zh: '奶', picked: 0, options: [{ en: 'Dairy milk', zh: '鮮奶' }, { en: 'Oat milk', zh: '燕麥奶', extra: '+£0.40' }] }],
  restaurant: [],
}

const scan = { zh: '顧客掃描二維碼，|用手機點餐。', en: 'Customers scan the QR code and order on their phone.' }
const lands = { zh: '訂單隨即|送到你的訂單板。', en: 'The order lands on your orders board.' }
const acceptReady = { zh: '先按接單，|再按可取。', en: 'Tap Accept, then Ready.' }
const readyPhone = { zh: '顧客的手機|顯示可以取餐。', en: 'Their phone shows it is ready to collect.' }
const details = { zh: '填上名字和電話。', en: 'They add their name and phone number.' }
const end = { zh: '', en: '' }

export const REELS: Record<ReelId, Reel> = {
  stall: {
    id: 'stall',
    kind: 'collection',
    title: { zh: '檔口如何使用 Dan', en: 'How a stall runs on Dan' },
    shop: SHOPS.takoyaki,
    duration: 27.0,
    order: 34,
    beats: [
      { at: 0, view: 'title', zh: '', en: '' },
      { at: 2.3, view: 'phone', ...scan },
      { at: 5.7, view: 'phone', zh: '從簡短的餐牌中選擇。', en: 'They pick from a short menu.' },
      { at: 7.5, view: 'phone', zh: '在同一頁面付款。', en: 'They pay on the same page.' },
      { at: 13.1, view: 'dash', ...lands },
      { at: 15.7, view: 'dash', ...acceptReady },
      { at: 17.9, view: 'phone', ...readyPhone },
      { at: 21.8, view: 'end', ...end },
    ],
  },
  takeaway: {
    id: 'takeaway',
    kind: 'collection',
    title: { zh: '外賣店如何使用 Dan', en: 'How a takeaway runs on Dan' },
    shop: SHOPS.pearl,
    duration: 28.5,
    order: 21,
    beats: [
      { at: 0, view: 'title', zh: '', en: '' },
      { at: 2.4, view: 'phone', zh: '顧客掃描二維碼，|或打開你的網頁。', en: 'Customers scan the QR code or open your page.' },
      { at: 5.8, view: 'phone', zh: '選擇飲品、|甜度和冰量。', en: 'They choose a drink, sugar and ice.' },
      { at: 9.2, view: 'phone', zh: '在同一頁面付款。', en: 'They pay on the same page.' },
      { at: 14.7, view: 'dash', ...lands },
      { at: 17.4, view: 'dash', ...acceptReady },
      { at: 19.5, view: 'phone', ...readyPhone },
      { at: 23.4, view: 'end', ...end },
    ],
  },
  cafe: {
    id: 'cafe',
    kind: 'collection',
    title: { zh: '咖啡店如何使用 Dan', en: 'How a cafe runs on Dan' },
    shop: SHOPS.mill,
    duration: 28.7,
    order: 47,
    beats: [
      { at: 0, view: 'title', zh: '', en: '' },
      { at: 2.5, view: 'phone', zh: '顧客掃描二維碼，|無需排隊。', en: 'Customers scan the QR code instead of queuing.' },
      { at: 5.6, view: 'phone', zh: '加一杯馥芮白|和一份煙肉卷。', en: 'They add a flat white and a bacon roll.' },
      { at: 9.2, view: 'phone', ...details },
      { at: 11.0, view: 'phone', zh: '在同一頁面|用卡付款。', en: 'They pay by card on the same page.' },
      { at: 15.1, view: 'dash', ...lands },
      { at: 17.7, view: 'dash', ...acceptReady },
      { at: 19.8, view: 'phone', ...readyPhone },
      { at: 23.7, view: 'end', ...end },
    ],
  },
  restaurant: {
    id: 'restaurant',
    kind: 'table',
    title: { zh: '餐廳如何使用 Dan', en: 'How a restaurant runs on Dan' },
    shop: SHOPS.oak,
    duration: 32.8,
    order: 12,
    beats: [
      { at: 0, view: 'title', zh: '', en: '' },
      { at: 2.6, view: 'dash', zh: '每張枱都有|自己的二維碼卡。', en: 'Each table has its own QR card.' },
      { at: 5.1, view: 'phone', zh: '同枱客人|把菜式加到|同一張賬單。', en: 'Guests add dishes to one shared bill.' },
      { at: 9.2, view: 'phone', ...details },
      { at: 11.0, view: 'phone', zh: '送出訂單，|然後到櫃枱付款。', en: 'They send the order and pay at the counter.' },
      { at: 13.9, view: 'dash', ...lands },
      { at: 16.6, view: 'dash', zh: '先標示已付款，|再按接單。', en: 'Mark it paid, then accept it.' },
      { at: 21.3, view: 'phone', zh: '客人在手機上|看到每一步。', en: 'The table follows each step on their phone.' },
      { at: 25.2, view: 'dash', zh: '枱位圖|顯示每一張枱。', en: 'The floor plan shows every table.' },
      { at: 27.8, view: 'end', ...end },
    ],
  },
}

export const money = (pence: number) => `£${(pence / 100).toFixed(2)}`
export const orderLabel = (n: number) => `#${String(n).padStart(4, '0')}`
