import { L } from "@/components/l";
import { IntentLink } from "@/components/intent-link";
import { deepSection, wrap } from "@/components/site-frame";
import "./dan-mcp.css";

/* DRAFT Chinese, as on the home page: formal written Chinese, to be checked before launch. */

/**
 * Dan MCP: connect the shop's preferred AI to Dan. Part of Dan Pro. Short, with
 * a link to the feature's own page for what the AI can and cannot do (DAN-223).
 */
export function DanMcp({ className = deepSection }: { className?: string }) {
  return (
    <section id="mcp" className={className} aria-labelledby="mcp-title">
      <div className={wrap}>
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 xl:gap-16">
          <div className="reveal">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <p className="eyebrow m-0">
                <L en="Dan MCP" zh="Dan MCP" />
              </p>
              <span className="plan-badge">
                <L en="Dan Pro" zh="Dan Pro" />
              </span>
            </div>
            <h2 id="mcp-title" className="title m-0 mt-4">
              <L en="Ask your own AI about your menu and sales." zh="用你自己的 AI 查詢餐牌及銷售。" />
            </h2>
            <p className="lead mb-0 mt-4">
              <L
                en="Connect Claude or ChatGPT to your shop, or chat in the dashboard with your own AI key. An AI app you connect can change your menu at once, so connect only one you trust. "
                zh="將 Claude 或 ChatGPT 連接到你的店舖，或在管理介面使用你自己的 AI 金鑰對話。你連接的 AI 應用程式可即時更改餐牌，因此請只連接你信任的程式。"
              />
              <IntentLink className="link" href="/features/ai-assistant">
                <L en="See what the AI can and cannot do." zh="查看 AI 可以及不能做的事。" />
              </IntentLink>
            </p>
          </div>

          <figure className="mcp-chat reveal m-0" style={{ ["--d" as string]: 1 }} aria-labelledby="mcp-chat-cap">
            <figcaption id="mcp-chat-cap" className="sr-only">
              <L
                en='An example chat. The shop owner asks to mark Salt and pepper chicken wings as sold out tonight, and the AI confirms it is done and that the ordering page is updated.'
                zh="對話示例。店主要求今晚將椒鹽雞翼標示為售罄，AI 確認已完成，並表示點餐網頁已更新。"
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
                  zh="已完成。椒鹽雞翼已標示為售罄，點餐網頁亦已更新。"
                />
              </p>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
