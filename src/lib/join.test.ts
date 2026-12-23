import assert from "node:assert/strict";
import { test } from "node:test";
import { featureBySlug, type FeatureSlug } from "./features.ts";
import { LONGEST, answersFrom, heardFrom, joinDan, looksLikeEmail, services, shopKinds } from "./join.ts";

const nothing = answersFrom(new FormData());
const answering = (body: unknown, status = 200) => (async () => new Response(JSON.stringify(body), { status })) as typeof fetch;

test("every choice is in both languages, once, and within the cloud's limits", () => {
  for (const choices of [shopKinds, services, heardFrom]) {
    assert.equal(new Set(choices.map((choice) => choice.en)).size, choices.length);
    for (const choice of choices) {
      assert.ok(choice.en && choice.zh, JSON.stringify(choice));
      assert.ok(choice.en.length <= LONGEST.line, choice.en);
    }
  }
  // The cloud takes 12 services at most.
  assert.ok(services.length <= 12);
});

test("a feature has the same name in the form as on its own page", () => {
  const slugs: FeatureSlug[] = ["order-ahead", "table-ordering", "delivery", "kitchen-printing", "table-bookings"];
  slugs.forEach((slug, i) => {
    const feature = featureBySlug(slug);
    const pro = feature?.group === "pro";
    assert.equal(services[i].en, pro ? `${feature?.nameEn} (Dan Pro)` : feature?.nameEn);
    assert.equal(services[i].zh, pro ? `${feature?.nameZh}（Dan Pro）` : feature?.nameZh);
  });
});

test("the form is sent as the cloud takes it, with only the email needed", () => {
  const form = new FormData();
  form.set("shopName", "  Lotus House ");
  form.append("services", "Order ahead for collection");
  form.append("services", "Not sure yet");
  form.set("message", "Two lines.\nIn all.");
  assert.deepEqual(answersFrom(form), {
    shopType: "",
    shopName: "Lotus House",
    pos: "",
    services: ["Order ahead for collection", "Not sure yet"],
    heardFrom: "",
    message: "Two lines.\nIn all.",
  });
  assert.deepEqual(nothing, { shopType: "", shopName: "", pos: "", services: [], heardFrom: "", message: "" });
});

test("a slip in the email is caught before it is sent", () => {
  for (const good of ["mei@lotus.example", "m.chan+dan@lotus.co.uk"]) assert.ok(looksLikeEmail(good), good);
  for (const bad of ["", "mei", "mei@lotus", "mei@.example", "@lotus.example", "mei chan@lotus.example", "mei@lotus@example.com", `${"m".repeat(200)}@lotus.example`]) {
    assert.ok(!looksLikeEmail(bad), bad);
  }
});

test("it calls the one thing the cloud lets this website do", async () => {
  let asked: { url: string; init: RequestInit } | undefined;
  const send = (async (url: string, init: RequestInit) => {
    asked = { url, init };
    return new Response(JSON.stringify({ data: { joinWaitlist: true } }));
  }) as unknown as typeof fetch;
  assert.equal(await joinDan("https://cloud.example", "mei@lotus.example", nothing, send), "joined");
  assert.equal(asked?.url, "https://cloud.example/graphql");
  assert.equal(asked?.init.credentials, "omit");
  assert.deepEqual(Object.keys(asked?.init.headers ?? {}), ["content-type"], "no token");
  const body = JSON.parse(String(asked?.init.body));
  assert.deepEqual(body.variables, { email: "mei@lotus.example", answers: nothing });
  // One field, by its own name: the cloud refuses anything more from here.
  assert.match(body.query, /^mutation\(\$email: String!, \$answers: WaitlistAnswersInput\) \{ joinWaitlist\(email: \$email, answers: \$answers\) \}$/);
});

test("what went wrong is told apart, and nothing is ever thrown", async () => {
  const refused = (code: string) => answering({ data: null, errors: [{ message: "No.", extensions: { code } }] });
  const say = (send: typeof fetch) => joinDan("https://cloud.example", "mei@lotus.example", nothing, send);
  assert.equal(await say(refused("email")), "email");
  assert.equal(await say(refused("rate_limited")), "busy");
  assert.equal(await say(refused("waitlist_answers")), "failed");
  assert.equal(await say(answering({ error: { code: "site_not_allowed" } }, 403)), "failed");
  assert.equal(await say((async () => new Response("<html>")) as typeof fetch), "failed");
  assert.equal(await say((async () => Promise.reject(new TypeError("Failed to fetch"))) as typeof fetch), "failed");
});
