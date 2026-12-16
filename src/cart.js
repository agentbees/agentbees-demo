// All money is in cents.
import { applyDiscount } from "./discounts.js";

export const cart = [
  { name: "Coffee beans, 1 lb", price: 1800, quantity: 2 },
  { name: "Ceramic mug", price: 1400, quantity: 1 },
];

export function subtotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function total(items, discountCode = null) {
  const sub = subtotal(items);
  const { discountAmount, error } = applyDiscount(sub, discountCode);
  return {
    subtotal: sub,
    discount: discountAmount,
    total: sub - discountAmount,
    discountError: error,
  };
}
