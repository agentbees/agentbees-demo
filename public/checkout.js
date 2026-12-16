const money = (cents) => "$" + (cents / 100).toFixed(2);
const discountForm = document.querySelector("#discount-form");
const discountCodeInput = document.querySelector("#discount-code");
const discountMessage = document.querySelector("#discount-message");

async function refresh(discountCode = discountCodeInput.value) {
  const res = await fetch("/api/total", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ discountCode }),
  });
  const order = await res.json();
  document.querySelector("#items").innerHTML = order.items
    .map((i) => `<li><span>${i.name} × ${i.quantity}</span><span>${money(i.price * i.quantity)}</span></li>`)
    .join("");
  document.querySelector("#totals").innerHTML = `
    <dt>Subtotal</dt><dd>${money(order.subtotal)}</dd>
    <dt>Discount</dt><dd>−${money(order.discount)}</dd>
    <dt>Total</dt><dd>${money(order.total)}</dd>`;
  discountMessage.textContent = order.discountError || "";
}

discountForm.addEventListener("submit", (event) => {
  event.preventDefault();
  refresh();
});

refresh();
