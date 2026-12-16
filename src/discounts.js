const VALID_CODES = {
  SAVE10: 0.1,
};

export function applyDiscount(subtotal, code) {
  if (!code || code.trim() === "") {
    return { discountAmount: 0, error: null };
  }

  const normalizedCode = code.trim().toUpperCase();
  const discountRate = VALID_CODES[normalizedCode];

  if (discountRate === undefined) {
    return { discountAmount: 0, error: "That code isn't valid" };
  }

  const discountAmount = Math.round(subtotal * discountRate);
  return { discountAmount, error: null };
}
