import { test } from "node:test";
import assert from "node:assert/strict";
import { applyDiscount } from "../src/discounts.js";

test("SAVE10 gives 10% discount", () => {
  const result = applyDiscount(5000, "SAVE10");
  assert.strictEqual(result.discountAmount, 500);
  assert.strictEqual(result.error, null);
});

test("discount is case insensitive", () => {
  const lowercase = applyDiscount(5000, "save10");
  const mixed = applyDiscount(5000, "SaVe10");
  assert.strictEqual(lowercase.discountAmount, 500);
  assert.strictEqual(mixed.discountAmount, 500);
  assert.strictEqual(lowercase.error, null);
  assert.strictEqual(mixed.error, null);
});

test("empty code returns no discount", () => {
  const result = applyDiscount(5000, "");
  assert.strictEqual(result.discountAmount, 0);
  assert.strictEqual(result.error, null);
});

test("null code returns no discount", () => {
  const result = applyDiscount(5000, null);
  assert.strictEqual(result.discountAmount, 0);
  assert.strictEqual(result.error, null);
});

test("whitespace-only code returns no discount", () => {
  const result = applyDiscount(5000, "   ");
  assert.strictEqual(result.discountAmount, 0);
  assert.strictEqual(result.error, null);
});

test("invalid code returns error", () => {
  const result = applyDiscount(5000, "BADCODE");
  assert.strictEqual(result.discountAmount, 0);
  assert.strictEqual(result.error, "That code isn't valid");
});

test("discount rounds to nearest cent", () => {
  const result = applyDiscount(1234, "SAVE10");
  assert.strictEqual(result.discountAmount, 123);
  assert.strictEqual(result.error, null);
});

test("discount works on different amounts", () => {
  const result = applyDiscount(10000, "SAVE10");
  assert.strictEqual(result.discountAmount, 1000);
  assert.strictEqual(result.error, null);
});
