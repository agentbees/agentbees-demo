// Shopping cart data and helpers: the sample cart items plus functions
// that compute the subtotal and total for a list of line items.
//
// All money is in cents.
export const cart = [
  { name: "Coffee beans, 1 lb", price: 1800, quantity: 2 },
  { name: "Ceramic mug", price: 1400, quantity: 1 },
];

export function subtotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function total(items) {
  return { subtotal: subtotal(items), total: subtotal(items) };
}
