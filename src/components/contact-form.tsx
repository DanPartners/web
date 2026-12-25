"use client";

import Link from "next/link";
import { useState } from "react";
import { CopyEmail } from "@/components/copy-email";
import { Problem, shake } from "@/components/form";
import { L } from "@/components/l";
import { site } from "@/site";

/** The form's lines, and what to say when one is empty. */
const LINES = [
  { name: "name", en: "Your name", zh: "姓名", missingEn: "Enter your name.", missingZh: "請輸入姓名。", autoComplete: "name" },
  { name: "shop", en: "Shop name", zh: "店舖名稱", missingEn: "Enter the name of your shop.", missingZh: "請輸入店舖名稱。", autoComplete: "organization" },
  { name: "message", en: "Message", zh: "訊息", missingEn: "Write your message.", missingZh: "請輸入訊息。" },
] as const;

/** It writes nothing to Dan by itself: it opens the visitor's own email app, with the message in it. */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [empty, setEmpty] = useState<readonly string[]>([]);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const missing = LINES.filter((line) => !String(data.get(line.name) ?? "").trim()).map((line) => line.name);
    setEmpty(missing);
    if (missing.length) {
      const first = form.elements.namedItem(missing[0]);
      if (first instanceof HTMLElement) {
        first.focus();
        shake(first);
      }
      return;
    }
    const name = String(data.get("name") ?? "").trim();
    const shop = String(data.get("shop") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = encodeURIComponent(shop ? `Dan, ${shop}` : "Dan enquiry");
    const body = encodeURIComponent(`Name: ${name}\nShop: ${shop}\n\n${message}`);
    setSent(true);
    window.location.href = `mailto:${site.contactEmail}?subject=${subject}&body=${body}`;
  }

  return (
    <form noValidate className="card grid gap-4 p-5 sm:p-7" onSubmit={submit}>
      {LINES.map((line) => {
        const missing = empty.includes(line.name);
        const field = {
          required: true,
          name: line.name,
          "aria-invalid": missing || undefined,
          "aria-describedby": missing ? `contact-${line.name}-problem` : undefined,
          onInput: () => setEmpty((names) => (names.includes(line.name) ? names.filter((name) => name !== line.name) : names)),
        };
        return (
          <div key={line.name} className="grid gap-1.5">
            <label className="grid gap-1.5 text-sm font-semibold">
              <span>
                <L en={line.en} zh={line.zh} />
              </span>
              {"autoComplete" in line ? <input {...field} autoComplete={line.autoComplete} className="contact-field" /> : <textarea {...field} rows={6} className="contact-field min-h-36 resize-y" />}
            </label>
            {missing ? (
              <Problem id={`contact-${line.name}-problem`} mail={false}>
                <L en={line.missingEn} zh={line.missingZh} />
              </Problem>
            ) : null}
          </div>
        );
      })}
      <p className="m-0 text-sm leading-relaxed text-ink-soft" data-testid="contact-privacy">
        <L
          en="Slashie Ltd, trading as Dan Partners, uses what you write to answer you. "
          zh="Slashie Ltd（以 Dan Partners 名義營業）會使用你所寫的內容回覆你。"
        />
        <Link className="link" href="/privacy#write">
          <L en="How we use your information" zh="我們如何使用你的資料" />
        </Link>
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <button className="btn btn-seal" type="submit">
          <L en="Open my email app" zh="開啟我的電郵程式" />
        </button>
        <span className="text-[0.9375rem]">
          <a className="link" href={`mailto:${site.contactEmail}`}>
            {site.contactEmail}
          </a>
          <CopyEmail />
        </span>
      </div>
      {sent ? (
        <p className="m-0 text-sm text-ink-soft" role="status">
          <L en="Your email app should be open now, with this message in it. Send it from there." zh="你的電郵程式應已開啟，並帶有這則訊息。請在該程式發送。" />
        </p>
      ) : null}
    </form>
  );
}
