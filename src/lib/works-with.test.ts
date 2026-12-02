import assert from "node:assert/strict";
import { test } from "node:test";
import { worksWithRows, worksWithStrings } from "./works-with.ts";

test("payments copy has no dash and does not call Square live", () => {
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

  assert.equal(square.status, "launching");
  assert.equal(square.statusEn, "Supported, launching soon");
  assert.match(square.detailEn, /not available yet/i);
  assert.doesNotMatch(square.statusEn, /\blive\b/i);
  assert.doesNotMatch(square.detailEn, /\blive\b/i);
  assert.doesNotMatch(square.detailEn, /go straight/i);

  assert.equal(other.status, "soon");
  assert.match(other.noteEn ?? "", /SumUp POS/);
  assert.equal(other.contactEn, "Talk to us about your setup");

  assert.equal(none.status, "supported");
  assert.match(none.detailEn, /own account/);
  assert.match(none.detailEn, /paper tickets/);
});
