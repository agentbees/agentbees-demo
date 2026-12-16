import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { cart, total } from "./cart.js";

const PORT = process.env.PORT || 4100;
const pages = {
  "/": ["index.html", "text/html"],
  "/checkout.js": ["checkout.js", "text/javascript"],
  "/style.css": ["style.css", "text/css"],
};

async function readJson(req) {
  let body = "";
  for await (const chunk of req) body += chunk;
  return body ? JSON.parse(body) : {};
}

createServer(async (req, res) => {
  const send = (status, type, body) => res.writeHead(status, { "content-type": type }).end(body);
  try {
    if (req.method === "POST" && req.url === "/api/total") {
      const body = await readJson(req);
      return send(200, "application/json", JSON.stringify({ items: cart, ...total(cart, body.discountCode) }));
    }
    const page = pages[req.url];
    if (!page) return send(404, "text/plain", "Not found");
    send(200, page[1], await readFile(new URL("../public/" + page[0], import.meta.url)));
  } catch {
    send(400, "application/json", JSON.stringify({ error: "Bad request" }));
  }
}).listen(PORT, () => console.log("Corner Store: http://localhost:" + PORT));
