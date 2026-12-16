const money = (cents) => "$" + (cents / 100).toFixed(2);

async function refresh() {
  const res = await fetch("/api/total", { method: "POST", body: "{}" });
  const order = await res.json();
  document.querySelector("#items").innerHTML = order.items
    .map((i) => `<li><span>${i.name} × ${i.quantity}</span><span>${money(i.price * i.quantity)}</span></li>`)
    .join("");
  document.querySelector("#totals").innerHTML = `<dt>Total</dt><dd>${money(order.total)}</dd>`;
}

refresh();
