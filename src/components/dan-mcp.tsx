import { Check } from "lucide-react";
import { L } from "@/components/l";
import { section, wrap } from "@/components/site-frame";
import "./dan-mcp.css";

/* DRAFT Chinese, as on the home page: formal written Chinese, to be checked before launch. */

const canDo: { en: string; zh: string }[] = [
  {
    en: "Ask about today's sales in plain words.",
    zh: "以日常用語查詢今日營業情況。",
  },
  {
    en: "Update prices and dishes, or mark an item sold out.",
    zh: "更新價錢及菜式，或將項目標示為售罄。",
  },
  {
    en: "Import your menu from a photo or PDF. It lands as a draft you check before publishing.",
    zh: "以照片或 PDF 匯入餐牌。匯入後會先以草稿形式供你核對，確認後方可發佈。",
  },
];

const cannotDo: { en: string; zh: string }[] = [
  {
    en: "Take payments, refund, or change payout settings.",
    zh: "收款、退款或更改結算設定。",
  },
  {
    en: "Publish a menu import without your check.",
    zh: "在未經你核對的情況下發佈匯入的餐牌。",
  },
  {
    en: "Hide a change: every action is logged.",
    zh: "隱藏變更：每項操作均有記錄。",
  },
];

/**
 * Dan MCP: connect the shop's preferred AI to Dan. Part of Dan Pro.
 */
export function DanMcp() {
  return (
    <section id="mcp" className={`border-t border-line bg-paper-deep ${section}`} aria-labelledby="mcp-title">
      <div className={wrap}>
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 xl:gap-16">
          <div>
            <div className="reveal flex flex-wrap items-center gap-x-3 gap-y-2">
              <p className="eyebrow m-0">
                <L en="Dan MCP" zh="Dan MCP" />
              </p>
              <span className="plan-badge">
                <L en="Dan Pro" zh="Dan Pro" />
              </span>
            </div>
            <h2 id="mcp-title" className="title m-0 mt-4">
              <L en="Bring your AI to manage your sales." zh="用你的 AI 管理生意。" />
            </h2>
            <div className="lead mt-5 grid gap-3">
              <p className="m-0">
                <L
                  en="Connect Claude or ChatGPT to your shop with Dan MCP."
                  zh="透過 Dan MCP，將 Claude 或 ChatGPT 連接到你的店舖。"
                />
              </p>
              <p className="m-0 text-[0.9375rem] leading-relaxed text-ink-soft">
                <L
                  en="Two ways to connect: a chat box in your Dan dashboard using your own AI key, or sign in to Dan MCP from Claude or ChatGPT."
                  zh="兩種連接方式：在 Dan 管理後台使用你自己的 AI 金鑰對話，或從 Claude 或 ChatGPT 登入 Dan MCP。"
                />
              </p>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="reveal">
                <p className="m-0 text-sm font-semibold text-seal">
                  <L en="What AI can do" zh="AI 可以做的事" />
                </p>
                <ul className="m-0 mt-3 grid list-none gap-2.5 p-0">
                  {canDo.map((point) => (
                    <li key={point.en} className="flex items-start gap-2.5">
                      <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-seal-soft text-seal">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.25} />
                      </span>
                      <p className="m-0 pt-0.5 text-[0.9375rem] font-medium leading-snug">
                        <L en={point.en} zh={point.zh} />
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="reveal" style={{ ["--d" as string]: 1 }}>
                <p className="m-0 text-sm font-semibold text-ink-soft">
                  <L en="What AI cannot do" zh="AI 不能做的事" />
                </p>
                <ul className="m-0 mt-3 grid list-none gap-2.5 p-0">
                  {cannotDo.map((point) => (
                    <li key={point.en} className="flex items-start gap-2.5">
                      <span aria-hidden className="mcp-cannot" />
                      <p className="m-0 pt-0.5 text-[0.9375rem] font-medium leading-snug text-ink-soft">
                        <L en={point.en} zh={point.zh} />
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <figure className="mcp-chat reveal m-0" style={{ ["--d" as string]: 1 }} aria-labelledby="mcp-chat-cap">
            <figcaption id="mcp-chat-cap" className="sr-only">
              <L
                en='An example chat. The shop owner asks to mark Salt and pepper chicken wings as sold out tonight, and the AI confirms it is done and that the ordering page is updated.'
                zh="對話示例。店主要求今晚將椒鹽雞翼標示為售罄，AI 確認已完成，並表示下單網頁已更新。"
              />
            </figcaption>
            <div className="mcp-chat__bar">
              <span className="wordmark mcp-chat__brand">Dan</span>
              <span className="mcp-chat__via">
                <L en="via Dan MCP" zh="透過 Dan MCP" />
              </span>
            </div>
            <div className="mcp-chat__thread">
              <p className="mcp-chat__bubble mcp-chat__bubble--owner m-0">
                <L
                  en="Mark Salt and pepper chicken wings as sold out tonight"
                  zh="今晚將椒鹽雞翼標示為售罄"
                />
              </p>
              <p className="mcp-chat__bubble mcp-chat__bubble--ai m-0">
                <L
                  en="Done. Salt and pepper chicken wings is marked sold out, and the ordering page is updated."
                  zh="已完成。椒鹽雞翼已標示為售罄，下單網頁亦已更新。"
                />
              </p>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
