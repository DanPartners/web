"use client";

import Link from "next/link";
import { useState } from "react";
import { L } from "@/components/l";
import { site } from "@/site";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const shop = String(data.get("shop") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = encodeURIComponent(shop ? `Dan, ${shop}` : "Dan enquiry");
    const body = encodeURIComponent(`Name: ${name}\nShop: ${shop}\n\n${message}`);
    setSent(true);
    window.location.href = `mailto:${site.contactEmail}?subject=${subject}&body=${body}`;
  }

  return (
    <form className="card mt-8 grid max-w-xl gap-4 p-5 sm:p-7" onSubmit={submit}>
      <label className="grid gap-1.5 text-sm font-semibold">
        <L en="Your name" zh="姓名" />
        <input required name="name" autoComplete="name" className="contact-field" />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold">
        <L en="Shop name" zh="店舖名稱" />
        <input required name="shop" autoComplete="organization" className="contact-field" />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold">
        <L en="Message" zh="訊息" />
        <textarea required name="message" rows={6} className="contact-field min-h-36 resize-y" />
      </label>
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
          <L en="Send email" zh="以電郵發送" />
        </button>
        <a className="link text-[0.9375rem]" href={`mailto:${site.contactEmail}`}>
          {site.contactEmail}
        </a>
      </div>
      {sent ? (
        <p className="m-0 text-sm text-ink-soft" role="status">
          <L en="Your email app should open with this message." zh="你的電郵程式應會開啟，並帶有這則訊息。" />
        </p>
      ) : null}
    </form>
  );
}
