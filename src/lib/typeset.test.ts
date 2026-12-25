import assert from "node:assert/strict";
import { test } from "node:test";
import { typeset } from "./typeset.ts";

test("an apostrophe is a real one, wherever it stands", () => {
  assert.equal(typeset("Dan's fee on your customers' orders"), "Dan’s fee on your customers’ orders");
  assert.equal(typeset("since the '90s"), "since the ’90s");
});

test("quotes open and close", () => {
  assert.equal(typeset('In law the shop is the "controller", and we are its "processor": yes ("no")'), "In law the shop is the “controller”, and we are its “processor”: yes (“no”)");
  assert.equal(typeset("the 'paid' tag"), "the ‘paid’ tag");
});

test("a range has a dash, and a number stays with its unit", () => {
  assert.equal(typeset("tables 1-12, for 60 days... then 200 orders a month"), "tables 1–12, for 60\u00a0days… then 200\u00a0orders a month");
});

test("prices, addresses and copy that is already set stay as they are", () => {
  for (const text of ["Pay £4.50 now", "£0 a month", "https://dan.partners", "Dan’s menu.", "0.5% + 10p", "daan¹ · noun · an order slip; the bill"]) {
    assert.equal(typeset(text), text);
    assert.equal(typeset(typeset(text)), typeset(text));
  }
});
