import { L } from "@/components/l";
import { wrap } from "@/components/site-frame";
import { faqItems } from "@/lib/faq";

/** The same answers as the Pricing page (src/lib/faq.ts), one line each on the dashes of a bill (DAN-287). */
export function Questions() {
  return (
    <section id="faq" className="ask" aria-labelledby="faq-title">
      <div className={`${wrap} ask__in`}>
        <div>
          <h2 id="faq-title" className="big">
            <L en="Before you contact us" zh="聯絡我們之前" />
          </h2>
          <p>
            <L
              en="If your question is not here, write to us. We reply in Cantonese, Mandarin or English."
              zh="如有其他問題，歡迎來信。我們以粵語、普通話或英語回覆。"
            />
          </p>
        </div>
        <div>
          {faqItems.map((item) => (
            <details key={item.id} className="opens">
              <summary>
                <L en={item.qEn} zh={item.qZh} />
              </summary>
              <p>
                <L en={item.aEn} zh={item.aZh} />
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
