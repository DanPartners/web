import { Kinds } from "@/components/kinds";
import { L } from "@/components/l";
import { wrap } from "@/components/site-frame";
import { businesses } from "@/lib/your-business";

/** Which shops Dan is for: a bay for each kind, from side to side. */
export function YourBusiness() {
  return (
    <section id="business" className="trades">
      <div className={wrap}>
        <h2 className="big">
          <L en="For small food businesses." zh={"為小型食品店\u200b而設"} />
        </h2>
      </div>
      <Kinds list={businesses} />
      <p className={`${wrap} trades__note`}>
        <L en="The pictures on this page are made with AI. The menus are from our demo shops." zh="本頁的圖片以 AI 製作，餐牌來自我們的示範店舖。" />
      </p>
    </section>
  );
}
