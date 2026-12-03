import assert from "node:assert/strict";
import { test } from "node:test";
import { demos } from "./demos.ts";
import { shopOrder } from "./shop-order.ts";

test("each demo shop has an order drawn from its own menu", () => {
  assert.equal(shopOrder(0).shop.id, "takoyaki-party");
  assert.equal(shopOrder(0).total, "£22.25");
  assert.equal(shopOrder(1).shop.id, "pearl-party");
  assert.equal(shopOrder(1).total, "£14.60");
  assert.deepEqual(shopOrder(0).before, { count: 2, total: "£15.25" });
  assert.deepEqual(shopOrder(1).before, { count: 2, total: "£10.10" });
  for (let i = 0; i < demos.length; i++) {
    const order = shopOrder(i);
    assert.equal(order.lines.length, 3);
    assert.equal(order.lines[0].name, demos[i].items[0].nameEn);
    assert.equal(order.lines[0].thumb, demos[i].items[0].thumb);
  }
});
