/**
 * The form to join Dan (DAN-196): its choices, what it sends to the Dan cloud
 * and what the cloud says back. Only the email is needed. A choice is sent in
 * English whichever language the page is in, so Dan reads one set of words.
 *
 * The cloud takes nothing else from this website, and answers the same whether
 * the email was on the list already or not (DAN-197, DAN-237).
 *
 * DRAFT zh, as elsewhere on the site.
 */

export type Choice = { en: string; zh: string };

export const shopKinds: Choice[] = [
  { en: "Takeaway", zh: "外賣店" },
  { en: "Restaurant", zh: "餐廳" },
  { en: "Cafe", zh: "咖啡店" },
  { en: "Bakery", zh: "麵包店" },
  { en: "Stall", zh: "檔口" },
  { en: "Food shop", zh: "食品店" },
  { en: "Something else", zh: "其他" },
];

/**
 * What they may ask for. The first five are features by the names their own
 * pages have (a test keeps the two the same). Bookings are part of Dan Pro.
 */
export const services: Choice[] = [
  { en: "Order ahead for collection", zh: "預先下單自取" },
  { en: "Order at the table", zh: "餐桌點餐" },
  { en: "Delivery by your own driver", zh: "由你的司機外送" },
  { en: "Kitchen printing", zh: "廚房列印" },
  { en: "Table bookings (Dan Pro)", zh: "訂座（Dan Pro）" },
  { en: "Help with setting up", zh: "協助設定" },
  { en: "Not sure yet", zh: "未決定" },
];

export const heardFrom: Choice[] = [
  { en: "Facebook", zh: "Facebook" },
  { en: "Instagram", zh: "Instagram" },
  { en: "Online search", zh: "網上搜尋" },
  { en: "Someone I know", zh: "朋友或同行" },
  { en: "Someone from Dan", zh: "Dan 的職員" },
  { en: "Somewhere else", zh: "其他" },
];

/** The longest answers the cloud takes, in characters. */
export const LONGEST = { line: 100, message: 2000 } as const;

export type JoinAnswers = {
  shopType: string;
  shopName: string;
  pos: string;
  services: string[];
  heardFrom: string;
  message: string;
};

/** The form's fields as the cloud takes them. */
export function answersFrom(form: FormData): JoinAnswers {
  const text = (name: string) => String(form.get(name) ?? "").trim();
  return {
    shopType: text("shopType"),
    shopName: text("shopName"),
    pos: text("pos"),
    services: form.getAll("services").map(String),
    heardFrom: text("heardFrom"),
    message: text("message"),
  };
}

/** The cloud's own rule, so that a slip is caught before anything is sent. */
export function looksLikeEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@.][^\s@]*\.[^\s@]*$/.test(email) && email.length <= 200;
}

/** "email": it does not look like one. "busy": too many tries from this connection. "failed": it did not arrive. */
export type JoinResult = "joined" | "email" | "busy" | "failed";

const QUERY = "mutation($email: String!, $answers: WaitlistAnswersInput) { joinWaitlist(email: $email, answers: $answers) }";
/** Long enough for a poor signal, short enough that nobody waits on a page that will not answer. */
const PATIENCE_MS = 20_000;

/** Sends the form from the visitor's own browser. It never throws. */
export async function joinDan(cloud: string, email: string, answers: JoinAnswers, send: typeof fetch = fetch): Promise<JoinResult> {
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), PATIENCE_MS);
  try {
    const response = await send(`${cloud}/graphql`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      credentials: "omit",
      body: JSON.stringify({ query: QUERY, variables: { email, answers } }),
      signal: stop.signal,
    });
    const answer = await response.json();
    if (answer?.data?.joinWaitlist === true) return "joined";
    const code = answer?.errors?.[0]?.extensions?.code;
    return code === "email" ? "email" : code === "rate_limited" ? "busy" : "failed";
  } catch {
    return "failed";
  } finally {
    clearTimeout(timer);
  }
}
