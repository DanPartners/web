import Link from "next/link";
import { L, Other } from "@/components/l";
import { wrap } from "@/components/site-frame";
import { businesses, type BusinessSlug } from "@/lib/your-business";

/** A picture of food from the demo shops for each kind of shop, and the part of it to keep in view. */
const PICTURES: Record<BusinessSlug, { src: string; at: string }> = {
  takeaways: { src: "/food/at-takeaways.webp", at: "50% 60%" },
  restaurants: { src: "/food/at-restaurants.webp", at: "50% 50%" },
  cafes: { src: "/food/at-cafes.webp", at: "42% 50%" },
  bakeries: { src: "/food/at-bakeries.webp", at: "50% 45%" },
  "food-shops": { src: "/food/at-food-shops.webp", at: "36% 50%" },
};

/** One picture for each kind of shop, side by side across the page, each with its name on a tag and its own page behind it (DAN-287). */
export function Kinds() {
  return (
    <section id="business" className="kinds">
      <div className={wrap}>
        <h2 className="big">
          <L en="For small food businesses." zh={"為小型食品店\u200b而設"} />
        </h2>
      </div>
      <ul>
        {businesses.map((business) => (
          <li key={business.slug} data-lead={business.lead || undefined}>
            <Link href={`/${business.slug}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={PICTURES[business.slug].src} alt="" loading="lazy" style={{ objectPosition: PICTURES[business.slug].at }} />
              <span className="kinds__tag">
                <b>
                  <L en={business.nameEn} zh={business.nameZh} />
                </b>
                <Other en={business.nameEn} zh={business.nameZh} />
                {business.lead ? (
                  <span className="kinds__lead">
                    <L en="Where we start" zh="我們由此開始" />
                  </span>
                ) : null}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className={`${wrap} kinds__note`}>
        <L en="The food on this page is from our demo shops. The pictures are made with AI." zh="本頁的食品來自我們的示範店舖，圖片以 AI 製作。" />
      </p>
    </section>
  );
}
