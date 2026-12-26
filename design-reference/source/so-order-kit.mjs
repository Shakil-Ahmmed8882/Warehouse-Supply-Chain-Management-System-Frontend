// The order page of one sales order, shared by the drawings of 13.3 onwards (13.5, picking, packing).
// Every part takes the order record of assets/so-flow-data.json (answers of GET /sales-orders/{id}).
// Use: css: soCss, html: soPage(order, { pill, body, overlay }) with shared from receive-window-kit.
import fs from 'node:fs';
import { page } from './page-kit.mjs';
import { icon, pack, whiteTruck } from './receive-window-kit.mjs';
import { button, card, count, day, kindOf, money, moment, orderCss, productMark, sidePanel, statusPill, toast, weekday } from './po-order-kit.mjs';

export { button, card, count, day, kindOf, money, moment, productMark, sidePanel, statusPill, toast, weekday };

/* ---------- records ---------- */
export const soData = JSON.parse(fs.readFileSync(new URL('../assets/so-flow-data.json', import.meta.url), 'utf8'));
export const soOf = (no) => {
  const row = soData['owner GET /sales-orders?limit=50'].find((o) => o.soNumber === no);
  return soData[`owner GET /sales-orders/${row.id}`];
};

/* ---------- drawn pictures ---------- */
// The shop front of components/art/ShopArt.tsx: awning, goods in the window, door.
export const shopFront = (width = 110, { goods = [], awning = '#fff', stripe = '#ffc2cd' } = {}) => `<svg width="${width}" height="${Math.round(width * 104 / 150)}" viewBox="0 0 150 104"><rect x="8" y="24" width="134" height="80" fill="#222"/><rect x="18" y="50" width="78" height="42" fill="#fff"/><rect x="104" y="50" width="28" height="54" fill="#fff"/>
${goods.slice(0, 3).map((k, i) => `<svg x="${22 + i * 24}" y="58" width="30" height="30" viewBox="0 0 48 48">${pack(k, 48)}</svg>`).join('')}
${[0, 1, 2, 3, 4].map((i) => `<path d="M${i === 0 ? 6 : i * 30} 0H${i * 30 + (i === 4 ? 24 : 30)}L${i * 30 + 30} 26v8a15 10 0 0 1-30 0v-8z" fill="${i % 2 ? stripe : awning}"/>`).join('')}</svg>`;

/* ---------- head: the pink banner with the truck and the shop it goes to ---------- */
export const head = (order, { label, big = money(order.totalAmount), of = `for ${count(order.pieces)} pieces`, height = 132, truckWidth = 130, shopWidth = 100 } = {}) => `<div class="bn"><div class="bnr" style="height:${height}px"><div style="padding-bottom:16px"><p class="lb">${label}</p><p class="nr"><b>${big}</b><span>${of}</span></p></div>
<div class="art" style="gap:18px">${whiteTruck(truckWidth)}${shopFront(shopWidth, { goods: order.items.map(kindOf) })}</div></div><div class="road"></div></div>`;

/* ---------- steps: the seven stops of sales-order-status.ts ---------- */
export const stops = ['Entered', 'Confirmed', 'Picking', 'Packed', 'On the road', 'Delivered', 'Paid'];
const doneOf = { PENDING: 1, CONFIRMED: 2, PICKING: 2, PACKED: 4, OUT_FOR_DELIVERY: 4, DELIVERED: 6, PARTLY_DELIVERED: 6 };
export const stopItems = (order) => {
  const done = order.paymentStatus === 'PAID' ? 7 : doneOf[order.status] ?? 1;
  return stops.map((label, i) => {
    const state = i < done ? 'done' : i === done ? 'now' : 'next';
    return `<div class="po-step ${state}"><i>${state === 'done' ? icon.tick(14) : i + 1}</i><span>${label}</span>${i < stops.length - 1 ? '<u></u>' : ''}</div>`;
  }).join('');
};
export const steps = (order) => `<section class="po-card po-steps">${stopItems(order)}</section>`;

/* ---------- lines: the products with the total ---------- */
// drawn: the most packs drawn under the product name; 0 draws none.
export const lines = (order, { drawn = 0, bare = false, title = 'Products' } = {}) => {
  const rows = order.items.map((item) => {
    const shown = Math.min(drawn, item.quantityOrdered);
    const rest = item.quantityOrdered - shown;
    return `<tr><td><span class="rw" style="gap:12px">${productMark(item)}<span class="col"><b>${item.product.name}</b><span class="cs mu">${item.product.sku}</span></span>${shown ? `<span class="po-drawn" style="margin:0 0 0 12px">${Array.from({ length: shown }, () => pack(kindOf(item), 22)).join('')}${rest ? `<span class="cs mu">+${count(rest)}</span>` : ''}</span>` : ''}</span></td>
<td class="num">${count(item.quantityOrdered)}</td><td class="num">${money(item.unitSellingPrice)}</td><td class="num"><b>${money(item.lineTotal)}</b></td></tr>`;
  }).join('');
  const off = Number(order.discountAmount) > 0 ? ` after ${money(order.discountAmount)} off` : '';
  const table = `<table class="po-table"><thead><tr><th>Product</th><th>Pieces</th><th>Selling price</th><th>Total</th></tr></thead><tbody>${rows}</tbody></table>
<p class="po-total"><span class="mu">Total${off}</span><b class="num">${money(order.totalAmount)}</b></p>`;
  return bare ? table : card(title, table, { cls: 'po-lines' });
};

/* ---------- facts and history ---------- */
export const factList = (order) => [
  ['Shop', `<span class="po-link">${order.shop.name}</span>`],
  ['Contact', [order.shop.contactPerson, order.shop.phone].filter(Boolean).join(', ')],
  ['Deliver to', order.deliveryAddress ?? order.shop.address],
  ['From', `${order.warehouse.name} (${order.warehouse.code})`],
  ['Wanted by', order.requestedDeliveryDate ? weekday(order.requestedDeliveryDate) : 'No day asked'],
  ['Entered by', `${order.enteredBy.name}, ${day(order.createdAt)}`],
  ...(order.confirmedBy ? [['Confirmed by', order.confirmedBy.name]] : []),
  ...(order.invoices?.length ? [['Invoice', `<span class="po-link">${(order.invoices.find((i) => i.isCurrent) ?? order.invoices.at(-1)).invoiceNumber}</span>`]] : []),
  ['Note', order.notes ?? 'None'],
];
export const facts = (order, { cls = '', style = '', rows = factList(order), title = 'Details' } = {}) => card(title, `<dl class="po-facts">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`, { cls, style });

export const historyOf = (order) => order.statusHistory.map((entry) => {
  const who = entry.changedBy?.name ?? 'Somebody';
  const title = {
    PENDING: `${who} entered it`,
    CONFIRMED: `${who} confirmed it`,
    PICKING: `${who} started picking`,
    PACKED: `${who} packed it`,
    OUT_FOR_DELIVERY: `${who} sent it out`,
    DELIVERED: `${who} delivered it`,
    PARTLY_DELIVERED: `${who} delivered part of it`,
    CANCELLED: `${who} cancelled it`,
  }[entry.toStatus];
  return title ? { title, sub: [entry.reason, moment(entry.createdAt)].filter(Boolean).join(', ') } : null;
}).filter(Boolean);
// more: steps drawn after the record's own, as { title, sub, open }.
export const history = (order, { more = [], cls = '', style = '' } = {}) => card('History', `<ol class="po-hist">${[...historyOf(order), ...more].map((step) => `<li class="${step.open ? 'open' : ''}"><i>${step.open ? '' : icon.tick(12)}</i><div><p>${step.title}</p>${step.sub ? `<span class="cs mu">${step.sub}</span>` : ''}</div></li>`).join('')}</ol>`, { cls, style });

/* ---------- page ---------- */
export const soPage = (order, { pill, actions = '', body, overlay = '', waiting = 1 }) => {
  const html = page({
    active: 'Sales orders',
    title: `<span class="rw" style="gap:12px">${order.soNumber}${pill}</span>`,
    line: `<span class="po-link">Sales orders</span> / ${order.shop.name}`,
    actions,
    body,
    overlay,
  });
  return waiting ? html : html.replace('Sales orders<b>1</b>', 'Sales orders');
};

/* ---------- the window over the page ---------- */
export const sheet = (inner, { width = 768 } = {}) => `<div class="dim"><div class="wd" style="width:${width}px">${inner}<span class="cl">${icon.x(16)}</span></div></div>`;
export const windowHead = (title, line) => `<header class="mh"><h2>${title}</h2><p class="bm mu">${line}</p></header>`;
export const windowFoot = (foot) => `<footer class="ft">${foot}</footer>`;
export const resultBody = ({ title, line, content = '' }) => `<div class="res"><i>${icon.tick(48)}</i><div><h2>${title}</h2><p class="bm mu">${line}</p></div>${content}</div>`;
export const person = (letters, name, sub, right = '') => `<div class="box rw" style="gap:14px"><i class="who">${letters}</i><div style="flex:1"><p class="f6">${name}</p><p class="mu">${sub}</p></div>${right}</div>`;

export const soCss = `${orderCss}
.splitA{display:grid;grid-template-columns:1fr 384px;gap:16px;flex:1;min-height:0}.stackA{display:flex;flex-direction:column;gap:16px;min-width:0;min-height:0}.fill{flex:1}
.po-side .po-foot{gap:10px}.po-side .b{padding:0 18px}
.po-steps{padding:14px 24px;gap:10px}.po-steps .po-step{gap:8px;font-size:13px}
.dim{position:absolute;inset:0;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;z-index:5}
.wd{position:relative;background:#fff;border-radius:20px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 4px 20px rgba(0,0,0,.14)}
.wd h2{font-size:22px;font-weight:600;line-height:1.25;letter-spacing:-.3px;margin:0 0 2px}
.wd .lb{font-size:16px;font-weight:500}.wd .nr{white-space:nowrap}.wd .nr b{font-size:48px}
.wd .bd{gap:12px;padding:20px 32px 24px}
.wd .b{height:48px;font-size:16px;padding:0 24px}
.box{border-radius:14px;box-shadow:0 1px 8px rgba(0,0,0,.09);padding:16px;display:flex;flex-direction:column;gap:12px;background:#fff}.box.rw{flex-direction:row;align-items:center}
.split{border-top:1px solid #ebebeb;padding-top:12px}
.f6{font-weight:600;font-size:16px;line-height:1.35}
.who{width:44px;height:44px;border-radius:22px;background:#f7ede3;color:#a8672b;display:grid;place-items:center;font:600 13px Roboto;flex:none}
.area{height:96px;border:1px solid #ff385c;box-shadow:0 0 0 3px #fdecf0;border-radius:14px;padding:12px 16px;font-size:16px;background:#fff}.caret{display:inline-block;width:1px;height:18px;background:#ff385c;vertical-align:-3px;margin-left:1px}
.res{display:flex;flex-direction:column;align-items:center;gap:20px;text-align:center;padding:40px 32px 28px}.res>i{width:96px;height:96px;border-radius:48px;background:#2f8a53;color:#fff;display:grid;place-items:center}.res h2{font-size:28px}.res .box{align-self:stretch;text-align:left}
.note-wn{display:flex;align-items:center;gap:10px;background:#fff3dc;color:#8a4b00;border-radius:14px;padding:14px 16px;font-weight:600}
`;
