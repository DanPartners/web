import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Swipe } from "@/components/home/swipe";
import { L } from "@/components/l";
import { Paper } from "@/components/paper";
import { wrap } from "@/components/site-frame";

/* DRAFT Chinese, as on the home page: formal written Chinese, to be checked before launch. */

/** One order from The Oak Room, the pub demo, by the numbers and names on its menu. */
const ORDER = [
  { number: 4, en: "Fish and chips", zh: "炸魚薯條", qty: 2 },
  { number: 5, en: "Steak and ale pie", zh: "牛排啤酒餡餅", qty: 1 },
  { number: 8, en: "Sticky toffee pudding", zh: "太妃布甸", qty: 1 },
] as const;

type Print = "en" | "zh" | "both";

const PRINTS: readonly { print: Print; en: string; zh: string; lean: number }[] = [
  { print: "en", en: "In English", zh: "英文", lean: 1.2 },
  { print: "zh", en: "In Chinese", zh: "中文", lean: -1.6 },
  { print: "both", en: "In both", zh: "中英對照", lean: 0.9 },
];

/** The ticket as a kitchen printer prints it: black on white, the number and the table first. */
function KitchenTicket({ print }: { print: Print }) {
  const chinese = print !== "en";
  const english = print !== "zh";
  return (
    <>
      <p className="ticket__top">
        <b>#0042</b>
        <span>
          {english ? <span lang="en">Table 7</span> : null}
          {chinese ? (
            <span lang="zh-Hant" className="zh">
              枱號 7
            </span>
          ) : null}
        </span>
      </p>
      <ul>
        {ORDER.map((line) => (
          <li key={line.number}>
            <span>{line.number}</span>
            <span>
              {english ? <b lang="en">{line.en}</b> : null}
              {chinese ? (
                <b lang="zh-Hant" className="zh">
                  {line.zh}
                </b>
              ) : null}
            </span>
            <span>×{line.qty}</span>
          </li>
        ))}
      </ul>
      <p className="ticket__at">19:08</p>
    </>
  );
}

/**
 * The kitchen (DAN-287): one order on the ticket rail, printed three ways. It
 * keeps the place and the address (#how) of the four steps, which are under the
 * demo now and in full on How it works.
 */
export function Kitchen() {
  return (
    <section id="how" className="kitchen on-ink">
      <div className={wrap}>
        <h2 className="big">
          <span data-l="en" lang="en">
            English out front. <br />
            Chinese in the kitchen.
          </span>
          <span data-l="zh" lang="zh-Hant">
            樓面看英文，
            <br />
            廚房看中文。
          </span>
        </h2>
      </div>
      <div className="kitchen__rail" aria-hidden />
      <div className={`${wrap} kitchen__under`}>
        <Swipe className="kitchen__tickets">
          {PRINTS.map((item, at) => (
            <li key={item.print} style={{ ["--at" as string]: at } as CSSProperties}>
              <Paper className="ticket" sheet="ticket__sheet" lean={item.lean}>
                <KitchenTicket print={item.print} />
              </Paper>
              <p className="ticket__name">
                <L en={item.en} zh={item.zh} />
              </p>
            </li>
          ))}
        </Swipe>
        <div className="kitchen__say">
          <p>
            <L
              en="Menus and kitchen tickets can be in English, Chinese or both. You choose for each printer."
              zh="餐牌及廚房單據可用英文、中文或兩者。每部打印機可各自設定。"
            />
          </p>
          <p>
            <L
              en="Accept an order, and its ticket prints by itself on a Star kitchen printer."
              zh="接單後，單據即在 Star 廚房打印機上自動列印。"
            />
          </p>
          <p>
            <L
              en="Every order lands on one board, in the browser of any phone or tablet. There is nothing to install."
              zh="所有訂單集中於一個訂單板，在任何手機或平板電腦的瀏覽器中即可開啟，無需安裝任何軟件。"
            />
          </p>
          <Link className="btn btn-paper" href="/how-it-works" transitionTypes={["deeper"]}>
            <L en="See how it works" zh="查看運作方式" />
            <ArrowRight aria-hidden strokeWidth={2} />
          </Link>
        </div>
      </div>
    </section>
  );
}
