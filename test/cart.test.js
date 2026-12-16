import { test } from "node:test";
import assert from "node:assert/strict";
import { cart, total } from "../src/cart.js";

test("total adds up every item", () => {
  assert.deepEqual(total(cart), { subtotal: 5000, total: 5000 });
});
