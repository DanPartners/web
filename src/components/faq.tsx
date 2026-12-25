import { L } from "@/components/l";
import { SectionHead, deepSection, wrap } from "@/components/site-frame";
import { faqItems } from "@/lib/faq";

/** Honest fit and cost answers, on Pricing. The home page has the same ones (home/questions.tsx). */
export function Faq() {
  return (
    <section id="faq" className={deepSection} aria-labelledby="faq-title">
      <div className={wrap}>
        <SectionHead
          title={
            <span id="faq-title">
              <L en="Before you contact us" zh="聯絡我們之前" />
            </span>
          }
        >
          <p className="m-0">
            <L
              en="If your question is not here, write to us. We reply in Cantonese, Mandarin or English."
              zh="如有其他問題，歡迎來信。我們以粵語、普通話或英語回覆。"
            />
          </p>
        </SectionHead>
        <div className="faq mt-10">
          {faqItems.map((item) => (
            <details key={item.id} className="faq__item opens">
              <summary className="faq__q">
                <L en={item.qEn} zh={item.qZh} />
              </summary>
              <p className="faq__a">
                <L en={item.aEn} zh={item.aZh} />
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
