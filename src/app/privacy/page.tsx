import type { Metadata } from "next";
import { L } from "@/components/l";
import { SectionHead, SiteShell, section, wrap } from "@/components/site-frame";
import { site } from "@/site";

/*
 * /privacy (DAN-196): what the form to join Dan needs to say, in short. The
 * full notice for shops and their customers is a draft with the solicitor.
 * DRAFT words, both languages: for RK's yes. Say nothing here that is not
 * known: Dan's ICO registration number is still to come (DAN-202).
 */

export const metadata: Metadata = {
  title: "How we use your information | Dan",
  description: "What Dan does with what you tell us when you ask to join, how long we keep it, and how to have it removed.",
};

function Email() {
  return (
    <a className="link" href={`mailto:${site.contactEmail}`}>
      {site.contactEmail}
    </a>
  );
}

const parts: { en: string; zh: string; body: React.ReactNode }[] = [
  {
    en: "Who looks after it",
    zh: "由誰保管",
    body: (
      <>
        <L
          en="Slashie Ltd, trading as Dan Partners. It is registered in England and Wales, company no. 17276315, and its registered office is 66 Paul Street, London, EC2A 4NA. Write to "
          zh="由 Slashie Ltd（以 Dan Partners 名義營業）保管。該公司於英格蘭及威爾斯註冊，公司編號 17276315，註冊辦事處為 66 Paul Street, London, EC2A 4NA。查詢電郵："
        />
        <Email />
        <L en="." zh="。" />
      </>
    ),
  },
  {
    en: "What we keep",
    zh: "我們保留哪些資料",
    body: (
      <L
        en="Your email, the date, and whatever else you choose to tell us about your shop. Only your email is needed."
        zh="你的電郵地址、提交日期，以及你選擇提供的店舖資料。只有電郵地址必須填寫。"
      />
    ),
  },
  {
    en: "Why we keep it",
    zh: "為何保留",
    body: (
      <L
        en="To invite you to Dan, and to help set up your shop. Our reason in law: you asked us to, and it is in our legitimate interest to answer you. We do not sell what you tell us, and we do not use it for advertising."
        zh="為了邀請你加入 Dan，以及協助你設立店舖。法律依據：這是應你的要求而做，而回覆你亦屬我們的正當利益。我們不會出售你的資料，亦不會用於廣告宣傳。"
      />
    ),
  },
  {
    en: "How long",
    zh: "保留多久",
    body: <L en="Up to 12 months, and less if you ask us to remove it." zh="最長 12 個月。如你要求，我們會提早刪除。" />,
  },
  {
    en: "Who else handles it",
    zh: "還有誰會處理",
    body: (
      <L
        en="The companies that host Dan, send its emails and provide the AI tools we use to read and answer requests handle it for us, to do that work. Some of them are based in the United States."
        zh="為我們託管 Dan 系統、發送電郵，以及提供人工智能工具協助我們閱讀和回覆申請的公司，會為完成這些工作而代我們處理資料。其中部分公司設於美國。"
      />
    ),
  },
  {
    en: "Your rights",
    zh: "你的權利",
    body: (
      <>
        <L
          en="You can ask to see what we hold about you, to have it corrected or removed, to limit or object to how we use it, or to have a copy to take elsewhere. Write to "
          zh="你可要求查閱、更正或刪除我們持有的個人資料，限制或反對我們使用這些資料，或索取副本以轉交他人。請電郵至 "
        />
        <Email />
        <L en=" and we will answer within one month." zh="，我們會於一個月內回覆。" />
      </>
    ),
  },
  {
    en: "If you are unhappy",
    zh: "如有不滿",
    body: (
      <>
        <L
          en="Please tell us first, at the same address. We will confirm within 30 days that we have your complaint. You can also complain to the UK's regulator, the Information Commission (ICO): "
          zh="請先以上述電郵告訴我們，我們會於 30 日內確認收到你的投訴。你亦可向英國的監管機構 Information Commission（ICO）投訴："
        />
        <a className="link" href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">
          ico.org.uk
        </a>
        <L en=", or 0303 123 1113." zh="，或致電 0303 123 1113。" />
      </>
    ),
  },
  {
    en: "This website",
    zh: "本網站",
    body: (
      <L
        en="It uses no cookies. The language you choose is remembered on your own device. Visits are counted anonymously with Vercel Web Analytics. To stop misuse, we count how often one internet address sends the form, and we do not keep the count."
        zh="本網站不使用 cookies。你選擇的語言只會記錄在你的裝置上。瀏覽次數以 Vercel Web Analytics 匿名統計。為防止濫用，我們會計算同一網絡地址提交表格的次數，但不會保留該數字。"
      />
    ),
  },
];

export default function PrivacyPage() {
  return (
    <SiteShell>
      <section className={section}>
        <div className={wrap}>
          <SectionHead main eyebrow={<L en="Privacy" zh="私隱" />} title={<L en="How we use your information" zh="我們如何使用你的資料" />}>
            <p className="m-0">
              <L en="What happens to what you tell us when you ask to join Dan." zh="說明你申請加入 Dan 時所提供的資料會如何處理。" />
            </p>
          </SectionHead>
          <div className="card mt-10 grid max-w-3xl gap-7 p-6 sm:p-8">
            {parts.map((part) => (
              <div key={part.en}>
                <h2 className="m-0 text-lg font-semibold tracking-[-0.01em]">
                  <L en={part.en} zh={part.zh} />
                </h2>
                <p className="mb-0 mt-1.5 leading-relaxed text-ink-soft">{part.body}</p>
              </div>
            ))}
          </div>
          <p className="mb-0 mt-5 text-sm text-ink-soft">
            <L en="Last changed on 25 December 2026." zh="最後更新：2026 年 12 月 25 日。" />
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
