"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { L } from "@/components/l";
import { LONGEST, answersFrom, heardFrom, joinDan, looksLikeEmail, services, shopKinds, type Choice, type JoinResult } from "@/lib/join";
import { site } from "@/site";

/** Another cloud is for a local run only: the live one takes the form from www.dan.partners and nowhere else. */
const CLOUD = process.env.NEXT_PUBLIC_DAN_CLOUD_URL ?? site.cloudOrigin;

const never = () => () => {};

/**
 * The form to join Dan (DAN-196). Only the email is needed. It is sent from
 * the visitor's own browser, so it works where no email app does, inside
 * Facebook and Instagram too. What was typed stays on the page whatever comes
 * back, and nothing is kept in the browser.
 *
 * The button waits for this code. Before it is here a browser would send the
 * form by itself, and the visitor would think it had arrived.
 */
export function JoinForm() {
  const ready = useSyncExternalStore(never, () => true, () => false);
  const [state, setState] = useState<"open" | "sending" | JoinResult>("open");
  const [sentFor, setSentFor] = useState("");
  const email = useRef<HTMLInputElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const joined = state === "joined";

  // The form has gone from under them, so say where they are now.
  useEffect(() => {
    if (joined) done.current?.focus();
  }, [joined]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const form = new FormData(event.currentTarget);
    const address = String(form.get("email") ?? "").trim();
    setSentFor(address);
    setState("sending");
    const result = looksLikeEmail(address) ? await joinDan(CLOUD, address, answersFrom(form)) : "email";
    setState(result);
    if (result === "email") email.current?.focus();
  }

  return (
    <div>
      {joined ? (
        <div ref={done} tabIndex={-1} role="status" className="card p-6 outline-none sm:p-8" data-testid="join-done">
          <h2 className="subtitle m-0">
            <L en="You are on the list." zh="已加入名單。" />
          </h2>
          <p className="mb-0 mt-2">
            <L en="We will be in touch with an invite." zh="我們會聯絡你並送上邀請。" />
          </p>
          <p className="mb-0 mt-5 text-[0.9375rem] text-ink-soft wrap-anywhere">
            <L en="We will write to " zh="我們會電郵至 " />
            <strong className="font-semibold text-ink">{sentFor}</strong>
            <L en=". Not right? " zh="。地址不正確？" />
            <button type="button" className="link cursor-pointer" onClick={() => setState("open")}>
              <L en="Go back and change it" zh="返回更改" />
            </button>
          </p>
          <a className="btn btn-line mt-6" href={site.orderDemoUrl} target="_blank" rel="noopener noreferrer">
            <L en="Try the live demo" zh="試用示範店舖" />
          </a>
        </div>
      ) : null}

      <form method="post" noValidate hidden={joined} onSubmit={submit} className="card grid gap-6 p-5 sm:p-7" data-testid="join-form">
        <div className="grid gap-1.5">
          <label className="grid gap-1.5 text-sm font-semibold">
            <span>
              <L en="Your email (needed)" zh="你的電郵（必填）" />
            </span>
            <input
              ref={email}
              required
              name="email"
              type="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              maxLength={200}
              aria-invalid={state === "email" || undefined}
              aria-describedby={state === "email" ? "join-email-problem" : undefined}
              className="contact-field"
            />
          </label>
          {state === "email" ? (
            <Problem id="join-email-problem">
              <L en="That does not look like an email address. Please check it, or write to " zh="這似乎不是有效的電郵地址。請再檢查一次，或電郵至 " />
            </Problem>
          ) : null}
        </div>

        <p className="m-0 border-t border-line pt-6 text-[0.9375rem] leading-relaxed text-ink-soft">
          <L en="The rest is optional. It helps us get ready for your shop." zh="以下各項均為選填，有助我們為你的店舖作好準備。" />
        </p>

        <Choices kind="radio" name="shopType" choices={shopKinds}>
          <L en="What kind of shop is it?" zh="這是哪一類店舖？" />
        </Choices>
        <TextLine name="shopName" autoComplete="organization">
          <L en="Name of the shop" zh="店舖名稱" />
        </TextLine>
        <TextLine name="pos">
          <L en="What till or POS do you use now, if any?" zh="你現時使用哪一款收銀機或 POS 系統（如有）？" />
        </TextLine>
        <Choices kind="checkbox" name="services" choices={services}>
          <L en="What would you like from Dan? Pick any." zh="你希望使用 Dan 的哪些服務？可選多項。" />
        </Choices>
        <Choices kind="radio" name="heardFrom" choices={heardFrom}>
          <L en="Where did you hear about Dan?" zh="你從哪裏認識 Dan？" />
        </Choices>
        <label className="grid gap-1.5 text-sm font-semibold">
          <span>
            <L en="Anything else you would like to say" zh="其他想告訴我們的事" />
          </span>
          <textarea name="message" rows={4} maxLength={LONGEST.message} className="contact-field min-h-28 resize-y" />
        </label>

        {/* DRAFT words, both languages: for RK's yes (DAN-196). */}
        <p className="m-0 border-t border-line pt-6 text-sm leading-relaxed text-ink-soft" data-testid="join-privacy">
          <L
            en="We use what you tell us only to invite you to Dan, to help set up your shop, and to see which ways of telling shops about Dan work. We keep it for up to 12 months, and remove it sooner if you ask. Slashie Ltd, trading as Dan Partners, looks after it. "
            zh="你提供的資料，我們只會用於邀請你加入 Dan、協助你設立店舖，以及了解哪些宣傳方法有效。我們最長保留 12 個月；如你要求，我們會提早刪除。資料由 Slashie Ltd（以 Dan Partners 名義營業）保管。"
          />
          <Link className="link" href="/privacy">
            <L en="How we use your information" zh="我們如何使用你的資料" />
          </Link>
        </p>

        <div className="grid gap-3">
          <button className="btn btn-seal sm:justify-self-start sm:px-8" type="submit" disabled={!ready} aria-disabled={state === "sending" || undefined}>
            {state === "sending" ? <L en="Sending…" zh="正在傳送…" /> : <L en="Join the list" zh="加入名單" />}
          </button>
          {ready ? null : (
            <p className="late m-0 text-sm leading-relaxed text-ink-soft">
              <L en="The form is still loading. If this stays, load the page again, or write to " zh="表格仍在載入。如情況持續，請重新載入頁面，或電郵至 " />
              <Email />
            </p>
          )}
          {state === "busy" ? (
            <Problem>
              <L
                en="There have been too many tries from this connection. What you typed is still here. Please try again in an hour, or write to "
                zh="此網絡的嘗試次數過多。你填寫的內容仍然保留。請於一小時後再試，或電郵至 "
              />
            </Problem>
          ) : null}
          {state === "failed" ? (
            <Problem>
              <L
                en="It did not reach us. What you typed is still here. Please check your connection and try again, or write to "
                zh="未能送達。你填寫的內容仍然保留。請檢查網絡連線後再試，或電郵至 "
              />
            </Problem>
          ) : null}
        </div>
      </form>
    </div>
  );
}

function Email() {
  return (
    <>
      <a className="link" href={`mailto:${site.contactEmail}`}>
        {site.contactEmail}
      </a>
      <L en="." zh="。" />
    </>
  );
}

/** What went wrong, and always another way to reach Dan. */
function Problem({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <p id={id} role="alert" className="m-0 text-sm leading-relaxed text-seal-deep" data-testid="join-problem">
      {children}
      <Email />
    </p>
  );
}

function TextLine({ name, autoComplete = "off", children }: { name: string; autoComplete?: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-1.5 text-sm font-semibold">
      <span>{children}</span>
      <input name={name} autoComplete={autoComplete} maxLength={LONGEST.line} className="contact-field" />
    </label>
  );
}

/** One question with its answers to tap. "radio" takes one of them, "checkbox" any number. */
function Choices({ kind, name, choices, children }: { kind: "radio" | "checkbox"; name: string; choices: Choice[]; children: React.ReactNode }) {
  return (
    <fieldset className="m-0 min-w-0 border-0 p-0">
      <legend className="p-0 text-sm font-semibold">{children}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {choices.map((choice) => (
          <label key={choice.en} className="choice">
            <input type={kind} name={name} value={choice.en} />
            <span className="choice__face">
              {kind === "checkbox" ? (
                <span aria-hidden className="choice__box">
                  <Check strokeWidth={3} />
                </span>
              ) : null}
              <L en={choice.en} zh={choice.zh} />
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
