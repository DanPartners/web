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
            <L en="Straight answers." zh="先看答案" />
          </h2>
          <p>
            <L
              en="If Dan is not the right fit, we would rather say so here than waste your time on a call."
              zh="如果 Dan 並不合適，我們寧願在此說明，也不願浪費你通話的時間。"
            />
          </p>
        </div>
        <div>
          {faqItems.map((item) => (
            <details key={item.id}>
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
