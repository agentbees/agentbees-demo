import { test } from "node:test";
import assert from "node:assert/strict";
import { cart, total } from "../src/cart.js";

test("total adds up every item without discount", () => {
  assert.deepEqual(total(cart), { subtotal: 5000, discount: 0, total: 5000, discountError: null });
});

test("total applies SAVE10 discount", () => {
  assert.deepEqual(total(cart, "SAVE10"), { subtotal: 5000, discount: 500, total: 4500, discountError: null });
});

test("invalid discount code doesn't block checkout", () => {
  const result = total(cart, "BADCODE");
  assert.strictEqual(result.subtotal, 5000);
  assert.strictEqual(result.discount, 0);
  assert.strictEqual(result.total, 5000);
  assert.strictEqual(result.discountError, "That code isn't valid");
});

test("empty discount code is ignored", () => {
  assert.deepEqual(total(cart, ""), { subtotal: 5000, discount: 0, total: 5000, discountError: null });
});
