import assert from "node:assert/strict";
import { test } from "node:test";
import { worksWithRows, worksWithStrings } from "./works-with.ts";

test("payments copy has no dash and does not call Square or other tills supported", () => {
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

  // Square and other tills are not built (DAN-98, DAN-99): planned, no date.
  for (const row of [square, other]) {
    assert.equal(row.status, "planned");
    assert.equal(row.statusEn, "Planned");
    assert.match(row.detailEn, /not available yet/i);
    assert.equal(row.contactEn, "Talk to us about your setup");
    assert.doesNotMatch(`${row.statusEn} ${row.detailEn}`, /\b(live|supported|launching|soon)\b/i);
  }
  assert.match(other.noteEn ?? "", /SumUp POS/);
  assert.doesNotMatch(worksWithStrings().join(" "), /launching soon|即將推出/);

  assert.equal(none.status, "supported");
  assert.match(none.detailEn, /own account/);
  assert.match(none.detailEn, /paper tickets/);
});
