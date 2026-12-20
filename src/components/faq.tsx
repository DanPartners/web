import { L } from "@/components/l";
import { SectionHead, section, wrap } from "@/components/site-frame";
import { faqItems } from "@/lib/faq";

/** Honest fit and cost answers, on the home page and Pricing. */
export function Faq({ compact = false }: { compact?: boolean }) {
  return (
    <section id="faq" className={`border-t border-line ${compact ? "py-16 lg:py-20" : section}`} aria-labelledby="faq-title">
      <div className={wrap}>
        <SectionHead
          eyebrow={<L en="Questions" zh="常見問題" />}
          title={
            <span id="faq-title">
              <L en="Straight answers before you get in touch" zh="聯絡我們之前，先看清楚這些答案" />
            </span>
          }
        >
          <p className="m-0">
            <L
              en="If Dan is not the right fit, we would rather say so here than waste your time on a call."
              zh="如果 Dan 並不合適，我們寧願在此說明，也不願浪費你通話的時間。"
            />
          </p>
        </SectionHead>
        <div className="faq mt-10">
          {faqItems.map((item) => (
            <details key={item.id} className="faq__item">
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
