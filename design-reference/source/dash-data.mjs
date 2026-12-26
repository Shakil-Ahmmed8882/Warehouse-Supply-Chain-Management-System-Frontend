// Reads what the backend answers for the demo company's owner and keeps it beside the variations, so
// every figure on the sheet is real. Run with the demo servers on: node design-reference/source/dash-data.mjs
import fs from 'node:fs';
const site = 'http://localhost:3000';
const accounts = fs.readFileSync(new URL('../../src/modules/public/auth/login/demo/demo-accounts.ts', import.meta.url), 'utf8');
const password = accounts.match(/DEMO_PASSWORD = "([^"]+)"/)[1];
const login = await fetch(`${site}/api/v1/auth/sign-in/email`, { method: 'POST', headers: { 'content-type': 'application/json', origin: site }, body: JSON.stringify({ email: 'owner@example.com', password }) });
if (!login.ok) throw new Error(`Log in answered ${login.status}`);
const cookie = login.headers.getSetCookie().map((c) => c.split(';')[0]).join('; ');
const get = async (path) => { const r = await fetch(`${site}/api/v1${path}`, { headers: { cookie } }); if (!r.ok) throw new Error(`${path} answered ${r.status}`); return (await r.json()).data; };
const [me, dashboard, orders, sales, arrivals, inventory, products, shops] = await Promise.all(['/me', '/dashboard', '/purchase-orders?limit=50', '/sales-orders?limit=50', '/receiving', '/inventory?limit=50', '/products?limit=50', '/shops?limit=50'].map(get));
const lines = Object.fromEntries(await Promise.all(orders.map(async (o) => [o.poNumber, (await get(`/purchase-orders/${o.id}`)).items.map((i) => ({ name: i.product.name, ordered: i.quantityOrdered, open: i.quantityOutstanding }))])));
const sold = Object.fromEntries(await Promise.all(sales.map(async (s) => [s.soNumber, (await get(`/sales-orders/${s.id}`)).items.map((i) => ({ name: i.product.name, ordered: i.quantityOrdered ?? i.quantity }))])));
const pick = (o, ...keys) => Object.fromEntries(keys.map((k) => [k, o[k]]));
const out = {
  readAt: new Date().toISOString(), user: me.user.name, company: me.memberships[0].company.name, dashboard,
  orders: orders.map((o) => ({ ...pick(o, 'poNumber', 'status', 'totalAmount', 'piecesOrdered', 'lateDays'), supplier: o.supplier.name, day: o.promisedDeliveryDate ?? o.requestedDeliveryDate, by: o.createdBy?.name, lines: lines[o.poNumber] })),
  sales: sales.map((s) => ({ ...pick(s, 'soNumber', 'status', 'totalAmount', 'amountPaid', 'pieces', 'area', 'requestedDeliveryDate'), shop: s.shop.name, lines: sold[s.soNumber] })),
  arrivals: arrivals.map((a) => ({ po: a.purchaseOrder.poNumber, supplier: a.supplier.name, day: a.promisedDeliveryDate, pieces: a.lines.reduce((n, l) => n + l.quantityOutstanding, 0), names: a.lines.map((l) => l.product.name) })),
  stock: inventory.map((i) => ({ name: i.product.name, sku: i.product.sku, ...pick(i, 'onHand', 'reserved', 'available', 'quarantined', 'nextExpiryDate', 'isExpiringSoon', 'isLow'), price: products.find((p) => p.id === i.product.id)?.buyingPrice })),
  shops: shops.map((s) => pick(s, 'name', 'area', 'due')),
};
fs.writeFileSync(new URL('./dash-data.json', import.meta.url), `${JSON.stringify(out, null, 1)}\n`);
console.log(out.readAt, out.company, out.orders.length, 'purchase orders', out.sales.length, 'shop orders', out.stock.length, 'products');
console.log(JSON.stringify(out.stock)); console.log(JSON.stringify(out.orders.map((o) => [o.poNumber, o.status, o.lines]))); console.log(JSON.stringify(out.arrivals));
console.log('stock value check', out.stock.reduce((n, s) => n + (s.onHand - s.quarantined) * Number(s.price), 0), out.stock.reduce((n, s) => n + s.onHand * Number(s.price), 0), dashboard.stockValue);
