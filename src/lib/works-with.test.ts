import assert from "node:assert/strict";
import { test } from "node:test";
import { worksWithRows, worksWithStrings } from "./works-with.ts";

test("payments copy has no dash and does not call other tills supported", () => {
  for (const text of worksWithStrings()) {
    assert.equal(text.includes("\u2014"), false, text);
    assert.equal(text.includes("\u2013"), false, text);
    assert.equal(text.includes("£"), false, text);
  }

  const square = worksWithRows.find((row) => row.id === "square");
  const stripe = worksWithRows.find((row) => row.id === "stripe");
  const other = worksWithRows.find((row) => row.id === "other");
  const none = worksWithRows.find((row) => row.id === "none");
  assert.ok(square && stripe && other && none);

  assert.equal(stripe.status, "supported");
  assert.match(stripe.detailEn, /Stripe Connect/);
  assert.match(stripe.detailEn, /does not hold the money/);

  assert.equal(square.status, "supported");
  assert.match(square.detailEn, /Square account/);
  // Other tills are not built (DAN-99): planned, no date.
  assert.equal(other.status, "planned");
  assert.equal(other.statusEn, "Planned");
  assert.match(other.detailEn, /not available yet/i);
  assert.equal(other.contactEn, "Talk to us about your setup");
  assert.doesNotMatch(`${other.statusEn} ${other.detailEn}`, /\b(live|supported|launching|soon)\b/i);
  assert.match(other.noteEn ?? "", /SumUp POS/);
  assert.doesNotMatch(worksWithStrings().join(" "), /launching soon|即將推出/);

  assert.equal(none.status, "supported");
  assert.match(none.detailEn, /own account/);
  assert.match(none.detailEn, /paper tickets/);
});
