import { site } from "../site.ts";
import type { LegalPart, Words } from "./legal.ts";
import { visitWords } from "./visits.ts";

/**
 * The privacy notice at /privacy/ (DAN-196, DAN-285): for everyone whose
 * information Dan holds. The form to join, the contact form, the dashboard's
 * joining page, the checkout, the booking form and the demo shops lead here.
 *
 * Every sentence must be true of Dan today. Before you change what Dan keeps,
 * for how long, or who handles it, change this first. Three things are left
 * out until they are known: Dan's number on the data protection register
 * (DAN-202), what protects information in the United States at each company,
 * and Square, which no shop can use yet (DAN-251).
 *
 * DRAFT Chinese, as elsewhere: to be checked by a native reader.
 */

const email = `[${site.contactEmail}](mailto:${site.contactEmail})`;

export const privacyChanged: Words = {
  en: "Last changed on 25 December 2026.",
  zh: "最後更新：2026 年 12 月 25 日。",
};

export const privacyParts: readonly LegalPart[] = [
  {
    id: "who",
    title: { en: "Who looks after it", zh: "由誰保管" },
    blocks: [
      {
        en: "Slashie Ltd, trading as Dan Partners. It is registered in England and Wales, company no. 17276315, and its registered office is 66 Paul Street, London, EC2A 4NA. In this notice, \"we\" means Slashie Ltd.",
        zh: "由 Slashie Ltd（以 Dan Partners 名義營業）保管。該公司於英格蘭及威爾斯註冊，公司編號 17276315，註冊辦事處為 66 Paul Street, London, EC2A 4NA。本通知中的「我們」指 Slashie Ltd。",
      },
      { en: `Write to us about your information at ${email}, or at the address above.`, zh: `如對你的資料有疑問，請電郵至 ${email}，或寄信至上述地址。` },
    ],
  },
  {
    id: "object",
    title: { en: "You can object", zh: "你可以反對" },
    blocks: [
      {
        en: `You can object at any time to our using your information. Write to ${email}. If you object to marketing, we always stop.`,
        zh: `你可以隨時反對我們使用你的資料，請電郵至 ${email}。如你反對我們向你推廣，我們必定會停止。`,
      },
    ],
  },
  {
    id: "parts",
    title: { en: "Which part is for you", zh: "哪一部分與你有關" },
    blocks: [
      {
        list: [
          { en: "[You ordered from a shop, or booked a table](#order)", zh: "[你向店舖下單或預訂餐桌](#order)" },
          { en: "[You tried a demo shop](#demo)", zh: "[你試用了示範店舖](#demo)" },
          { en: "[You asked to join Dan](#join)", zh: "[你申請加入 Dan](#join)" },
          { en: "[You own a shop on Dan](#owner)", zh: "[你是使用 Dan 的店主](#owner)" },
          { en: "[You wrote to us, or we wrote to you](#write)", zh: "[你聯絡了我們，或我們聯絡了你](#write)" },
          { en: "[You visited this website](#website)", zh: "[你瀏覽了本網站](#website)" },
        ],
      },
      { en: "The other parts are for everyone.", zh: "其餘部分適用於所有人。" },
    ],
  },
  {
    id: "order",
    title: { en: "If you order from a shop, or book a table", zh: "如你向店舖下單或預訂餐桌" },
    blocks: [
      {
        en: "The shop decides how your information is used. In law the shop is the \"controller\", and we are its \"processor\": we hold your information for the shop and follow its instructions. Ask the shop first about your order or your information. Its name is on its ordering page. If you cannot reach the shop, or it does not help, write to us and we will pass it on.",
        zh: "你的資料如何使用，由店舖決定。在法律上，店舖是「資料控制者」，我們是其「資料處理者」：我們代店舖保存你的資料，並按其指示行事。如對訂單或個人資料有疑問，請先聯絡店舖，店舖名稱列於其下單網頁。如未能聯絡店舖，或店舖未有協助，請聯絡我們，我們會代為轉達。",
      },
      { en: "What we hold for the shop:", zh: "我們代店舖保存以下資料：" },
      {
        list: [
          {
            en: "For an order: what you ordered, your note, your table if you have one, how you chose to pay, whether the order was paid, and the boxes you ticked. We hold your address for a delivery, and your name and telephone number when the order needs them or when you choose to give them.",
            zh: "訂單：你所選的項目、備註、餐桌（如有）、付款方式、是否已付款，以及你勾選的方格。如屬外送，我們會保存你的地址；如訂單需要，或你選擇提供，我們會保存你的姓名及電話號碼。",
          },
          {
            en: "For a booking: your name, telephone number, email address, the day and time, the size of your party and your note.",
            zh: "預訂：你的姓名、電話號碼、電郵地址、日期及時間、人數及備註。",
          },
          {
            en: "At a shared table: the first name you type, and what you add. Everyone at that table can see these.",
            zh: "共用餐桌：你輸入的名字，以及你加入的項目。同桌的人均可看到。",
          },
          {
            en: "If you use a promo code: a code made from your telephone number, so that the shop can limit how often it is used.",
            zh: "使用優惠碼：以你的電話號碼產生的代碼，讓店舖限制優惠碼的使用次數。",
          },
          {
            en: "If you have a stamp card at the shop: your name, telephone number and stamps.",
            zh: "店舖的印花卡（如有）：你的姓名、電話號碼及印花。",
          },
          {
            en: "Older versions of these details, if you or the shop change an order.",
            zh: "如你或店舖更改訂單：上述資料的舊版本。",
          },
        ],
      },
      {
        en: "A note can say something about your health, such as an allergy. Write only what the shop needs to know.",
        zh: "備註可能涉及你的健康狀況，例如過敏。請只填寫店舖需要知道的內容。",
      },
      {
        en: "When you pay online, your payment details go straight to Stripe, the company that takes the shop's payments. We never see your full card number, your bank account number or how you sign in to your bank. We send Stripe only the amount, the shop's name and a reference. From what Stripe sends us about your payment, we use and keep only whether you paid or were refunded, how much, in which way, and Stripe's reference.",
        zh: "網上付款時，你的付款資料會直接交予為店舖收款的公司 Stripe。我們看不到你的完整卡號、銀行帳號或登入銀行的方式。我們只向 Stripe 提供金額、店舖名稱及參考編號。在 Stripe 傳來的付款資料中，我們只會使用及保存你是否已付款或獲退款、金額、付款方式，以及 Stripe 的參考編號。",
      },
      {
        list: [
          {
            en: "If you pay in your bank's app, Stripe gets your sort code, your account number and the name on the account, and starts the payment for you.",
            zh: "如以銀行應用程式付款，Stripe 會取得你的銀行分行代碼、帳號及帳戶名稱，並為你發起付款。",
          },
          {
            en: "If you use Link, a wallet that Stripe runs, Stripe keeps your details in your Link account and can recognise you on other shops' pages.",
            zh: "如使用 Stripe 營運的錢包 Link，Stripe 會把你的資料保存在你的 Link 帳戶，並可在其他店舖的頁面識別你。",
          },
          {
            en: "If the shop has Link on, Stripe's form may read the name and telephone number that you type on the payment page, to offer to fill them in for Link. Stripe says that it keeps them only if you sign up.",
            zh: "如店舖啟用 Link，Stripe 的表格可能會讀取你在付款頁面輸入的姓名及電話號碼，以便為 Link 預先填寫。Stripe 表示，只有在你登記後才會保存這些資料。",
          },
        ],
      },
      {
        en: "If you ask for your bill by email, we use the address once and do not keep it. If you book a table, we email you when it is booked, changed or cancelled. The company that sends our email keeps a copy of each of these messages for 30 days.",
        zh: "如你要求以電郵收取賬單，我們只會使用該地址一次，不會保存。如你預訂餐桌，我們會在預訂、更改或取消時向你發送電郵。代我們發送電郵的公司會將每封電郵的副本保留 30 天。",
      },
      {
        en: "If you ask for an alert when your order is ready, your browser gives us an address for it. We delete it when the order is ready or ends, and always within a day.",
        zh: "如你要求在訂單備妥時收到提示，你的瀏覽器會向我們提供一個接收地址。我們會在訂單備妥或結束時刪除該地址，最遲不超過一天。",
      },
      {
        en: "Your order has its own private link, and so does a booking. Anyone who has the link can see the name, telephone number, address and note on the order, or can see and cancel the booking. So do not share it.",
        zh: "每張訂單及每項預訂均有專屬連結。持有連結的人可看到訂單上的姓名、電話號碼、地址及備註，或可查看及取消預訂。因此，請勿分享連結。",
      },
    ],
  },
  {
    id: "demo",
    title: { en: "If you try a demo shop", zh: "如你試用示範店舖" },
    blocks: [
      {
        en: "Our demo shops are not real shops. We run them, so for them we are the controller. Please do not type real details. Other visitors can open the demo dashboard. Names, telephone numbers and addresses are hidden there, but notes are not.",
        zh: "示範店舖並非真實店舖，由我們營運，因此我們是其資料控制者。請勿輸入真實資料。其他訪客可開啟示範管理介面。姓名、電話號碼及地址在該處會被隱藏，備註則不會。",
      },
      {
        en: "We use what you type only to show you how Dan works. Our reason in law is our legitimate interest in showing our service.",
        zh: "我們使用你輸入的內容，只為向你展示 Dan 的運作。法律依據是我們在展示服務方面的正當利益。",
      },
      {
        en: "A demo order is deleted after about two hours. A demo booking stays until 90 days after its day. If you change the name or number on a demo order, both stay in its record of changes, and a first name typed at a demo table stays in that table's record. Write to us, and we will delete them.",
        zh: "示範訂單約兩小時後刪除。示範預訂會保留至預訂日期後 90 天。如你更改示範訂單上的姓名或電話號碼，更改前後的資料均會留在更改記錄中；在示範餐桌輸入的名字，亦會留在該餐桌的記錄中。如需刪除，請聯絡我們。",
      },
    ],
  },
  {
    id: "join",
    title: { en: "If you ask to join Dan", zh: "如你申請加入 Dan" },
    blocks: [
      {
        en: "We keep your email, the date, and whatever else you choose to tell us about your shop. Only your email is needed.",
        zh: "我們會保存你的電郵地址、提交日期，以及你選擇提供的店舖資料。只有電郵地址必須填寫。",
      },
      {
        en: "We use it to invite you to Dan, and to help set up your shop. Our reason in law: you asked us to, and it is in our legitimate interest to answer you. We also use your answer about where you heard of Dan to see which ways of telling shops about Dan work. That is in our legitimate interest too. We do not sell what you tell us, and we do not use it for advertising.",
        zh: "我們會用於邀請你加入 Dan，以及協助你設立店舖。法律依據：這是應你的要求而做，而回覆你亦屬我們的正當利益。你從何得知 Dan 的答案，也會用來了解哪些宣傳方法有效，這同屬我們的正當利益。我們不會出售你的資料，亦不會用於廣告宣傳。",
      },
      {
        en: "We keep it for up to 12 months after you last send the form. Then it is deleted by itself. We delete it sooner if you ask. This is the same for your entry on the list if you join Dan.",
        zh: "由你最後一次提交表格起計，最長保留 12 個月，其後會自動刪除。如你要求，我們會提早刪除。即使你加入 Dan，你在名單上的資料亦按此處理。",
      },
      {
        en: "If we invite you, our list shows the date, and our security records show your address, until your entry is deleted. The invitation link stays with us for up to 21 days, and the company that sends our email keeps a copy of the message for 30 days.",
        zh: "如我們邀請你，在資料刪除前，名單會顯示邀請日期，保安記錄會顯示你的電郵地址。邀請連結由我們保留最多 21 天，代我們發送電郵的公司會保留該電郵的副本 30 天。",
      },
      {
        en: "We do not send you anything else, and we do not add you to any other list.",
        zh: "我們不會向你發送其他訊息，亦不會將你加入其他名單。",
      },
    ],
  },
  {
    id: "owner",
    title: { en: "If you own a shop on Dan", zh: "如你是使用 Dan 的店主" },
    blocks: [
      { en: "For this information we are the controller:", zh: "就以下資料而言，我們是資料控制者：" },
      {
        list: [
          {
            en: "Your account: your name, email address, your shop's names, your password as a hash that cannot be turned back, and your sign-ins. We need these to give you Dan. If you are a sole trader or a partner, our reason in law is our contract with you. If your business is a company, it is our legitimate interest in giving the company the service that it asked for.",
            zh: "你的帳戶：你的姓名、電郵地址、店舖名稱、以無法還原的雜湊值保存的密碼，以及你的登入記錄。我們需要這些資料才能向你提供 Dan。如你是獨資經營者或合夥人，法律依據是我們與你的合約。如你的業務是公司，法律依據是我們在向該公司提供所要求的服務方面的正當利益。",
          },
          {
            en: "The agreement: the version of our terms and the deal that you accepted, your name and email address, and the time. Our reasons in law are the same as for your account, and our legitimate interest in being able to show what was agreed.",
            zh: "協議：你所接受的條款版本及收費安排、你的姓名及電郵地址，以及接受時間。法律依據與你的帳戶相同，另加我們在證明協議內容方面的正當利益。",
          },
          {
            en: "Payments online: the number of your Stripe account, whether it is ready, the payments made through Dan, which way each one was paid, and Dan's fees. Our reasons in law are the same as for your account, and our legal duty to keep accounts. Stripe asks you for your own details itself, and has its own privacy notice.",
            zh: "網上付款：你的 Stripe 帳戶編號、帳戶是否可用、經 Dan 進行的付款、每筆付款的方式，以及 Dan 的費用。法律依據與你的帳戶相同，另加我們保存帳目的法律責任。Stripe 會直接向你索取個人資料，並有其自己的私隱通知。",
          },
          {
            en: "Help: what you write to us, and a record of each time our support staff open your shop. Our reason in law is our legitimate interest in helping you and keeping Dan safe.",
            zh: "支援：你寫給我們的內容，以及支援人員每次開啟你的店舖的記錄。法律依據是我們在協助你及保障 Dan 安全方面的正當利益。",
          },
          {
            en: "Emails: your invitation, a link to choose a new password, and notices about our agreement. When our staff make a password link for you, we also keep a record of it with your email address. Our reasons in law are the same as for your account, and our legitimate interest in answering your request and in keeping Dan safe. We send news about Dan only if you ask for it. Our reason in law is then your consent, and you can stop it at any time.",
            zh: "電郵：你的邀請、設定新密碼的連結，以及有關協議的通知。如由我們的職員為你建立密碼連結，我們亦會連同你的電郵地址保存記錄。法律依據與你的帳戶相同，另加我們在回覆你的要求及保障 Dan 安全方面的正當利益。只有在你要求時，我們才會發送 Dan 的最新消息。屆時法律依據是你的同意，你可隨時停止接收。",
          },
          {
            en: "AI: if you ask us to read your menu, we send the file or page to an AI company. Leave out anything personal. If you add your own AI key or connect an AI app, the company you chose gets what you type, and the menu, sales and orders that it needs to answer you. Dan does not give it your customers' names, contact details or notes. We keep your last 20 conversations with the assistant. If you connect an AI app, we also keep its name, and when you connected it and it was last used. Our reasons in law are the same as for your account.",
            zh: "AI：如你要求我們讀取餐牌，我們會把檔案或網頁交予一間 AI 公司處理。請先移除任何個人資料。如你加入自己的 AI 金鑰或連接 AI 應用程式，你所選的公司會取得你輸入的內容，以及回答你所需的餐牌、銷售及訂單資料。Dan 不會向其提供顧客的姓名、聯絡資料或備註。我們會保留你與助手最近的 20 次對話。如你連接 AI 應用程式，我們亦會保存其名稱、連接時間及最後使用時間。法律依據與你的帳戶相同。",
          },
        ],
      },
      {
        en: "Your shop's activity log and your customers' information belong to your shop: we hold them as its processor. Without the details for your account and the agreement, you cannot use Dan.",
        zh: "店舖的活動記錄及顧客資料屬於你的店舖，我們以資料處理者的身分保存。如你不提供帳戶及協議所需的資料，便無法使用 Dan。",
      },
    ],
  },
  {
    id: "write",
    title: { en: "If you write to us, or we write to you", zh: "如你聯絡我們，或我們聯絡你" },
    blocks: [
      {
        en: "We keep your message and your address or account name so that we can answer you, for up to 24 months. If you talk to us about your shop, we may note what you say, to learn what shops need. Our reason in law is our legitimate interest in answering you and in making Dan better. A social network also uses what you write there, under its own privacy notice.",
        zh: "我們會保留你的訊息，以及你的聯絡方式或帳戶名稱，以便回覆，最長 24 個月。如你與我們談及你的店舖，我們可能會記下內容，以了解店舖的需要。法律依據是我們在回覆你及改善 Dan 方面的正當利益。你在社交網絡上所寫的內容，該網絡亦會按其自己的私隱通知使用。",
      },
      {
        en: "If your business may be a good fit for Dan, we may keep its name, address, telephone number and type, and the owner's name if it is public. We take these from the shop itself, its website, delivery sites or public registers. Our reason in law is our legitimate interest in finding shops that may want Dan. We tell you this the first time we contact you, and within a month in any case.",
        zh: "如你的業務可能適合使用 Dan，我們或會保存其名稱、地址、電話號碼及類型，以及已公開的店主姓名。這些資料來自店舖本身、其網站、外賣平台或公共登記冊。法律依據是我們在尋找可能需要 Dan 的店舖方面的正當利益。我們會在首次聯絡你時說明，而且無論如何不遲於一個月。",
      },
      {
        en: "We do not send marketing by email, text or WhatsApp to a sole trader or a partnership without a yes first. We do not call a number on the Telephone Preference Service or the Corporate Telephone Preference Service, or anyone who has told us not to call. When we call, we show our number and say who we are.",
        zh: "未經事先同意，我們不會以電郵、短訊或 WhatsApp 向獨資經營者或合夥業務推廣。我們不會致電已登記 Telephone Preference Service 或 Corporate Telephone Preference Service 的號碼，亦不會致電曾表示不願接聽的人。我們致電時會顯示號碼並表明身分。",
      },
      {
        en: "If you agree that we may use your picture, a video of you or your words, we use them only as you agreed. The social networks where we post them get them too. Our reason in law is your consent. You can change your mind at any time, and we then stop using them. This does not affect what we did before.",
        zh: "如你同意我們使用你的照片、影片或說話，我們只會按你同意的方式使用。我們發布這些內容的社交網絡亦會取得它們。法律依據是你的同意。你可隨時改變主意，我們其後會停止使用，但不影響之前的使用。",
      },
    ],
  },
  {
    id: "website",
    title: { en: "This website", zh: "本網站" },
    blocks: [
      visitWords,
      {
        en: "For up to a day it tells one visitor from another by a code made from your request. We see totals, not people. Our reason in law is our legitimate interest in improving this site.",
        zh: "在最長一天內，系統會以根據你的請求產生的代碼區分不同訪客。我們看到的是總數，而非個人。法律依據是我們在改善本網站方面的正當利益。",
      },
      { visitChoice: true },
      {
        en: "To stop misuse, we count how often one internet address sends the form, and we do not keep the count. The [website terms](/terms) say what this site keeps on your device.",
        zh: "為防止濫用，我們會計算同一網絡地址提交表格的次數，但不會保留該數字。本網站在你的裝置上儲存的內容，載於[網站條款](/terms)。",
      },
    ],
  },
  {
    id: "device",
    title: { en: "What ordering pages and the dashboard keep on your device", zh: "下單網頁及管理介面在你裝置上儲存的內容" },
    blocks: [
      {
        en: "We use no advertising cookies, and none that follow you to other sites.",
        zh: "我們不使用廣告 cookies，亦不使用在其他網站追蹤你的 cookies。",
      },
      {
        list: [
          {
            en: "One security cookie. Dan's cloud can set a cookie named __cf_bm when an ordering page or the dashboard loads a picture from it, or keeps a live connection to it. It helps to tell people from robots, and it ends after about 30 minutes.",
            zh: "一個保安 cookie。下單網頁或管理介面從 Dan 雲端載入圖片，或與其保持即時連線時，Dan 雲端可能會設置名為 __cf_bm 的 cookie。它有助分辨真人與機械人，約 30 分鐘後失效。",
          },
          {
            en: "Ordering pages keep these in your browser: your basket and language; your text size; the shop's colours; the link to your latest order; a random code that stops the same order being sent twice; and, if you asked for an alert, which order it is for. Until you close the tab, they also keep your table, what you sent from it, whether you chose collection or delivery, and the order that you just sent or paid for.",
            zh: "下單網頁會在你的瀏覽器儲存：你的購物籃及語言、文字大小、店舖的顏色、最近一張訂單的連結、防止重複提交同一訂單的隨機代碼，以及（如你要求提示）提示所屬的訂單。在你關閉分頁前，亦會儲存你的餐桌、你在該桌提交的內容、你選擇自取或外送，以及你剛提交或付款的訂單。",
          },
          {
            en: "At a shop that takes payment through Stripe, the page connects to Stripe before you pay, even if you then pay another way. Stripe gets your internet address, and may set its own cookies, to prevent fraud and, for Link, to recognise you.",
            zh: "如店舖經 Stripe 收款，網頁會在你付款前連接 Stripe，即使你其後以其他方式付款。Stripe 會取得你的網絡地址，並可能設置其自己的 cookies，以防止欺詐，以及為 Link 識別你。",
          },
          {
            en: "The dashboard keeps your sign-in, your language and your choices for that device.",
            zh: "管理介面會儲存你的登入狀態、語言，以及你為該裝置所作的選擇。",
          },
        ],
      },
      {
        en: "Most of these stay until you clear them in your browser's settings. The link to your latest order goes when you open an order that has ended.",
        zh: "其中大部分會一直保留，直至你在瀏覽器設定中清除。你開啟已結束的訂單時，最近一張訂單的連結便會移除。",
      },
      {
        en: "When you open one of our pages, a shop's ordering page or the dashboard, we and the companies that host Dan get your internet (IP) address. We use it to send you the page and to stop misuse, such as too many tries at a password. Dan counts the tries in memory for a short time and does not save the address. Our reason in law is our legitimate interest in keeping Dan safe.",
        zh: "當你開啟我們的網頁、店舖的下單網頁或管理介面時，我們及託管 Dan 的公司會取得你的網絡（IP）地址。我們用它向你傳送網頁，並防止濫用，例如多次嘗試密碼。Dan 只會在記憶體中短暫計算嘗試次數，不會保存該地址。法律依據是我們在保障 Dan 安全方面的正當利益。",
      },
    ],
  },
  {
    id: "companies",
    title: { en: "Who else handles it", zh: "還有誰會處理" },
    blocks: [
      {
        en: "We do not sell your information, and we do not use it for advertising. These companies handle information for us, to do this work:",
        zh: "我們不會出售你的資料，亦不會用於廣告宣傳。以下公司會為完成這些工作而代我們處理資料：",
      },
      {
        list: [
          {
            en: "DigitalOcean runs the Dan cloud and keeps its pictures, in London. It is based in the United States.",
            zh: "DigitalOcean 運行 Dan 雲端並保存其圖片，設於倫敦。該公司位於美國。",
          },
          { en: "MongoDB, based in the United States, keeps our database during the trial.", zh: "MongoDB（位於美國）在試用期間保存我們的資料庫。" },
          {
            en: "Cloudflare, based in the United States, protects the address of our cloud and passes on emails sent to us.",
            zh: "Cloudflare（位於美國）保護我們雲端的地址，並轉送寄給我們的電郵。",
          },
          {
            en: "Vercel, based in the United States, delivers our web pages and counts visits to this website.",
            zh: "Vercel（位於美國）傳送我們的網頁，並統計本網站的瀏覽次數。",
          },
          { en: "Resend, based in the United States, sends our emails.", zh: "Resend（位於美國）代我們發送電郵。" },
          {
            en: "The company that keeps our mailbox, and the companies whose AI tools we use to read menus, to read and answer requests and messages, and to run Dan. Some of them are based in the United States.",
            zh: "保存我們郵箱的公司，以及提供人工智能工具協助我們讀取餐牌、閱讀和回覆申請及訊息，以及營運 Dan 的公司。其中部分公司位於美國。",
          },
        ],
      },
      {
        en: `So your information can go to the United States. Write to ${email} to ask what protects it there.`,
        zh: `因此，你的資料可能會傳送到美國。如想了解當地如何保護你的資料，請電郵至 ${email}。`,
      },
      {
        en: "These decide for themselves how they use it: Stripe, for payments online ([its privacy notice](https://stripe.com/gb/privacy)); your own bank, if you pay in its app; Apple or Google, if you pay with your phone's wallet; and the maker of your browser, which passes on an alert that you asked for and cannot read it.",
        zh: "以下各方自行決定如何使用資料：處理網上付款的 Stripe（[其私隱通知](https://stripe.com/gb/privacy)）；你的銀行（如以其應用程式付款）；Apple 或 Google（如以手機錢包付款）；以及你的瀏覽器開發商，它會轉送你要求的提示，但無法閱讀內容。",
      },
      {
        en: "We also share information when the law requires it, or with a company that takes over Dan.",
        zh: "在法律要求時，或如有公司接手 Dan，我們亦會提供資料。",
      },
    ],
  },
  {
    id: "how-long",
    title: { en: "How long we keep things", zh: "我們保留多久" },
    blocks: [
      { en: "These are deleted by themselves:", zh: "以下資料會自動刪除：" },
      {
        list: [
          {
            en: "Your name, telephone number, email address and note on a booking: 90 days after the day of the booking.",
            zh: "預訂上的姓名、電話號碼、電郵地址及備註：預訂日期後 90 天。",
          },
          { en: "An order that was not paid in time: 7 days.", zh: "逾時未付款的訂單：7 天。" },
          { en: "The address for an alert: when the order is ready or ends, and a day at most.", zh: "提示的接收地址：訂單備妥或結束時，最長一天。" },
          { en: "An owner's sign-in to the dashboard: 30 days after it was last used.", zh: "店主在管理介面的登入狀態：最後一次使用後 30 天。" },
          { en: "An owner's conversations with the assistant: all but the last 20.", zh: "店主與助手的對話：只保留最近 20 次。" },
          { en: "What you sent to join Dan: 12 months after you last sent the form.", zh: "申請加入 Dan 時提交的資料：最後一次提交表格後 12 個月。" },
        ],
      },
      { en: "These we delete ourselves:", zh: "以下資料由我們人手刪除：" },
      {
        list: [
          {
            en: "Your name, telephone number, address and note on an order, and older versions of them: within 12 months. The rest of the order (items, prices and payment) stays for up to 7 years, because the shop needs it for its tax records.",
            zh: "訂單上的姓名、電話號碼、地址及備註，以及其舊版本：12 個月內。訂單的其他內容（項目、價錢及付款）最長保留 7 年，因為店舖需要用作稅務記錄。",
          },
          {
            en: "First names at a shared table, a stamp card, and the code made from your telephone number for a promo code: within 12 months, or sooner if you or the shop ask.",
            zh: "共用餐桌的名字、印花卡，以及由你的電話號碼產生的優惠碼代碼：12 個月內；如你或店舖要求，則提早刪除。",
          },
          {
            en: "What we hold for a shop about its customers, if the shop leaves Dan: within 90 days, unless the shop asks us in writing to keep it longer and we agree, or UK law makes us.",
            zh: "如店舖停用 Dan，我們代其保存的顧客資料：90 天內，除非店舖以書面要求我們延長保留並獲我們同意，或英國法律另有規定。",
          },
          {
            en: "An owner's account: within 90 days after the shop leaves Dan.",
            zh: "店主的帳戶：店舖停用 Dan 後 90 天內。",
          },
          {
            en: "The record of the agreement: up to 7 years after it ends. The record of Dan's fees: 6 years after the end of the financial year that they belong to.",
            zh: "協議的記錄：協議結束後最長 7 年。Dan 費用的記錄：相關財政年度結束後 6 年。",
          },
          {
            en: "Our records of support visits and password links: up to 24 months. Messages to us, and our notes of talks with owners: up to 24 months.",
            zh: "支援人員開啟店舖及密碼連結的記錄：最長 24 個月。寄給我們的訊息，以及我們與店主談話的筆記：最長 24 個月。",
          },
          {
            en: "Businesses that we may contact: 12 months, or until you say no. We then keep only what we need so that we do not contact you again.",
            zh: "我們可能聯絡的業務：12 個月，或直至你表示拒絕。其後我們只保留所需資料，以免再次聯絡你。",
          },
        ],
      },
    ],
  },
  {
    id: "safe",
    title: { en: "How we keep it safe", zh: "我們如何保障資料安全" },
    blocks: [
      {
        en: "Connections to Dan are encrypted. Passwords are kept only as hashes. Each shop has its own database. People sign in to our admin only with accounts that we have named. We can also give an AI tool of ours a key to the admin. It can see shops, their owners' email addresses and their latest orders, but never a customer's name, telephone number, address or note. When our support staff open a shop, the visit ends after 30 minutes and is recorded.",
        zh: "與 Dan 的連線均經加密。密碼只以雜湊值保存。每間店舖有自己的資料庫。只有我們指定的帳戶才可登入我們的管理後台。我們亦可向自己的 AI 工具提供後台金鑰，讓它查看店舖、店主的電郵地址及最近的訂單，但絕不包括顧客的姓名、電話號碼、地址或備註。支援人員開啟店舖時，存取權限於 30 分鐘後結束，並會留下記錄。",
      },
    ],
  },
  {
    id: "rights",
    title: { en: "Your other rights", zh: "你的其他權利" },
    blocks: [
      {
        en: `You can ask to see what we hold about you, to have it corrected or removed, to limit how we use it, or to have a copy to take elsewhere. Write to ${email} and we will answer within one month. It is free. If a shop holds the information, we pass your request to the shop and help it answer. No computer makes decisions about you on its own.`,
        zh: `你可要求查閱、更正或刪除我們持有的個人資料，限制我們使用這些資料，或索取副本以轉交他人。請電郵至 ${email}，我們會於一個月內回覆，費用全免。如資料由店舖持有，我們會把你的要求轉交店舖，並協助其回覆。我們不會單憑電腦作出有關你的決定。`,
      },
    ],
  },
  {
    id: "unhappy",
    title: { en: "If you are unhappy", zh: "如有不滿" },
    blocks: [
      {
        en: `Please tell us first, at ${email}. We will confirm within 30 days that we have your complaint, look into it without undue delay, and tell you the result. You can also complain to the UK's regulator, the Information Commission (ICO): [ico.org.uk](https://ico.org.uk/make-a-complaint/), or 0303 123 1113.`,
        zh: `請先電郵至 ${email} 告訴我們。我們會於 30 日內確認收到你的投訴，盡快處理，並告知結果。你亦可向英國的監管機構 Information Commission（ICO）投訴：[ico.org.uk](https://ico.org.uk/make-a-complaint/)，或致電 0303 123 1113。`,
      },
    ],
  },
  {
    id: "changes",
    title: { en: "Children, and changes", zh: "兒童及更新" },
    blocks: [
      {
        en: "Dan is not made for children. We do not knowingly collect a child's information for ourselves. We put each new version of this notice here, with its date. If a change matters to you, we tell you by email when we have your address.",
        zh: "Dan 並非為兒童而設，我們不會在知情下為自己收集兒童的資料。本通知的每個新版本均會連同日期刊登於此。如有與你相關的重要更改，而我們有你的電郵地址，我們會以電郵通知你。",
      },
    ],
  },
];
