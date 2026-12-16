"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { L } from "@/components/l";
import { ShopFlow } from "@/components/shop-picker/flow";
import { SectionHead, section, wrap } from "@/components/site-frame";
import { shopTypes, type ShopTypeId } from "@/lib/shop-picker";

/**
 * Asks which shop type fits, then plays that type's StageShow and links the
 * demos Ryan named. Nothing is selected until the visitor chooses.
 */
export function ShopPicker() {
  const [chosen, setChosen] = useState<ShopTypeId | null>(null);
  const type = shopTypes.find((item) => item.id === chosen);

  return (
    <section id="shop-type" className={`border-t border-line bg-card ${section}`}>
      <div className={wrap}>
        <SectionHead
          eyebrow={<L en="Your shop" zh="你的店舖" />}
          title={<L en="Which shop type best fits?" zh="哪一種店舖最符合你的情況？" />}
        >
          <p className="m-0">
            <L
              en="Choose the closest match. We will show that shop's demo, and the link to open it. Nothing is charged."
              zh="請選擇最接近的一種。我們會顯示該類店舖的示範，以及開啟示範的連結。不會從銀行卡扣款。"
            />
          </p>
        </SectionHead>

        <fieldset className="sp-types" data-testid="shop-type-question">
          <legend className="sr-only">
            <L en="Shop type" zh="店舖類型" />
          </legend>
          {shopTypes.map((item) => {
            const on = item.id === chosen;
            return (
              <label key={item.id} className="sp-type" data-on={on || undefined}>
                <input
                  type="radio"
                  name="shop-type"
                  value={item.id}
                  checked={on}
                  data-testid={`shop-type-${item.id}`}
                  onChange={() => setChosen(item.id)}
                />
                <span className="sp-type__name">
                  <L en={item.nameEn} zh={item.nameZh} />
                </span>
                <span className="sp-type__line">
                  <L en={item.lineEn} zh={item.lineZh} />
                </span>
              </label>
            );
          })}
        </fieldset>

        {type ? (
          <div className="sp-result" data-testid="shop-type-result">
            <p className="sp-result__lead">
              <L en={type.resultEn} zh={type.resultZh} />
            </p>
            <ShopFlow type={type} />
            <ul className="sp-links">
              {type.demos.map((demo) => (
                <li key={demo.id} className="m-0">
                  <div className="sp-link">
                    {demo.pro ? (
                      <span className="sp-link__pro">
                        <L en="Dan Pro restaurant" zh="Dan Pro 餐廳" />
                      </span>
                    ) : null}
                    <span className="sp-link__name">
                      <L en={demo.nameEn} zh={demo.nameZh} />
                    </span>
                    <span className="sp-link__go">
                      <a className="link" href={demo.href} target="_blank" rel="noopener noreferrer">
                        <L en={demo.noteEn} zh={demo.noteZh} />
                        <ArrowUpRight aria-hidden className="ml-1 inline h-4 w-4" strokeWidth={2} />
                      </a>
                      {demo.alsoHref ? (
                        <a className="link" href={demo.alsoHref} target="_blank" rel="noopener noreferrer">
                          <L en="Also at pearl-party.dan.partners" zh="亦可在 pearl-party.dan.partners" />
                          <ArrowUpRight aria-hidden className="ml-1 inline h-4 w-4" strokeWidth={2} />
                        </a>
                      ) : null}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
