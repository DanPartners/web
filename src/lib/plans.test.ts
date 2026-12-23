import assert from "node:assert/strict";
import { test } from "node:test";
import { featureBySlug, features } from "./features.ts";
import { inBothPlans, planRows } from "./plans.ts";

test("every Dan Pro feature is in the table once, and nothing that is not built (DAN-223)", () => {
  const listed = planRows.flatMap((row) => row.pro);
  assert.deepEqual(
    [...listed].sort(),
    features.filter((feature) => feature.plan === "pro").map((feature) => feature.slug).sort(),
  );
  assert.equal(new Set(planRows.map((row) => row.key)).size, planRows.length);
  assert.ok(planRows.length <= 8, "a short table");
});

test("what both plans have is on Dan Basic", () => {
  assert.ok(inBothPlans.length >= 5);
  for (const slug of inBothPlans) assert.equal(featureBySlug(slug)?.plan, "basic", slug);
});

test("both languages are filled, and Dan Pro has no price", () => {
  for (const row of planRows) {
    for (const key of ["nameEn", "nameZh", "basicEn", "basicZh", "proEn", "proZh"] as const) {
      assert.ok(row[key].trim().length > 1, `${row.key} ${key}`);
    }
  }
  const text = JSON.stringify(planRows);
  for (const pattern of [/£/, /—/, /loyalt|stamp card|scheduled|report/i, /會員|印花|預約訂單|報告/, /discount on Dan/i]) {
    assert.doesNotMatch(text, pattern);
  }
});
