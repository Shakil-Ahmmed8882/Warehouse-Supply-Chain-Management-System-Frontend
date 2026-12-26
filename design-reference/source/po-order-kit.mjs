// The order page of one purchase order, shared by the drawings of 10.3 to 10.6.
// Every part takes the order record of assets/po-flow-data.json (answers of GET /purchase-orders/{id}).
// Use: css: orderCss, html: orderPage(order, { pill, body }) with shared from receive-window-kit.
import fs from 'node:fs';
import { P } from './app-dash-kit.mjs';
import { page, pageCss } from './page-kit.mjs';
import { icon, pack, packsBox, whiteTruck } from './receive-window-kit.mjs';

// The app gives each name its own colour (lib/packArt toneOf).
Object.assign(P.soap, { c: '#e8640c', s: '#ffecdd' });
Object.assign(P.mango, { c: '#d6457a', s: '#fde9ef' });
Object.assign(P.water, { c: '#c0362c', s: '#fdeae8' });
Object.assign(P.biscuit, { c: '#a8672b', s: '#f7ede3' });
Object.assign(P.flour, { c: '#2b8fc0', s: '#e6f5fc' });
Object.assign(P.rice, { c: '#f59e0b', s: '#fff3dc' });
const kindOfSku = { SOAP: 'soap', MANGO: 'mango', WATER: 'water', BISCUIT: 'biscuit', FLOUR: 'flour', RICE: 'rice' };
export const kindOf = (item) => kindOfSku[item.product.sku.split('-')[0]];

/* ---------- records ---------- */
const data = JSON.parse(fs.readFileSync(new URL('../assets/po-flow-data.json', import.meta.url), 'utf8'));
export const orderOf = (no) => data[`owner GET /purchase-orders/${no}`];
export const supplierOf = (order) => data['owner GET /suppliers?limit=50'].find((s) => s.id === order.supplier.id);

export const money = (v) => `BDT ${Number(v).toLocaleString('en-US')}`;
export const count = (v) => Number(v).toLocaleString('en-US');
const at = (iso, options) => new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Dhaka', ...options }).format(new Date(iso));
export const day = (iso) => at(iso, { day: 'numeric', month: 'long' });
export const weekday = (iso) => at(iso, { weekday: 'long', day: 'numeric', month: 'long' });
export const moment = (iso) => at(iso, { day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit', hour12: true }).replace(' at ', ', ');

/* ---------- small parts ---------- */
export const button = (t, kind = '') => `<span class="b ${kind}">${t}</span>`;
export const statusPill = (t, kind = '') => `<span class="po-pill ${kind}">${t}</span>`;
export const productMark = (item, size = 44) => `<span class="mk" style="width:${size}px;height:${size}px;background:${P[kindOf(item)].s}">${pack(kindOf(item), Math.round(size * 0.66))}</span>`;
export const card = (title, body, { cls = '', right = '', style = '' } = {}) => `<section class="po-card ${cls}" style="${style}">${title ? `<header class="po-ch"><h3>${title}</h3>${right}</header>` : ''}${body}</section>`;

/* ---------- head: the pink banner with the drawn goods ---------- */
export const head = (order, { label, big = money(order.totalAmount), of = `for ${count(order.piecesOrdered)} pieces`, height = 132, truckWidth = 168, packs = 10, packSize = 28 } = {}) => {
  const kinds = order.items.map(kindOf);
  const items = Array.from({ length: packs }, (_, i) => kinds[Math.floor((i * kinds.length) / packs)]);
  return `<div class="bn"><div class="bnr" style="height:${height}px"><div style="padding-bottom:16px"><p class="lb">${label}</p><p class="nr"><b>${big}</b><span>${of}</span></p></div>
<div class="art" style="gap:16px">${whiteTruck(truckWidth)}<div style="margin-bottom:6px">${packsBox(items, packSize)}</div></div></div><div class="road"></div></div>`;
};

/* ---------- steps: Ordered, Approved, Accepted, Received, Closed ---------- */
const doneOf = { DRAFT: 0, WAITING_FOR_APPROVAL: 1, APPROVED: 2, ACCEPTED: 3, PARTLY_RECEIVED: 3, RECEIVED: 4, CLOSED: 5 };
export const steps = (order) => {
  const short = order.items.some((item) => item.quantityOutstanding > 0);
  const receipt = order.status === 'PARTLY_RECEIVED' || (order.status === 'CLOSED' && short) ? 'Partly received' : 'Received';
  const labels = ['Ordered', 'Approved', 'Accepted', receipt, 'Closed'];
  const done = doneOf[order.status];
  return `<section class="po-card po-steps">${labels.map((label, i) => {
    const state = i < done ? 'done' : i === done && order.status !== 'RECEIVED' ? 'now' : 'next';
    return `<div class="po-step ${state}"><i>${state === 'done' ? icon.tick(14) : i + 1}</i><span>${label}</span>${i < labels.length - 1 ? '<u></u>' : ''}</div>`;
  }).join('')}</section>`;
};

/* ---------- lines: the products with the total ---------- */
// drawn: how many packs are drawn under the product name; 0 draws none.
export const lines = (order, { drawn = 0, bare = false, title = 'Products' } = {}) => {
  const rows = order.items.map((item) => `<tr><td><span class="rw" style="gap:12px">${productMark(item)}<span class="col"><b>${item.product.name}</b><span class="cs mu">${item.product.sku}</span>${drawn ? `<span class="po-drawn">${Array.from({ length: drawn }, () => pack(kindOf(item), 18)).join('')}<span class="cs mu">+${count(item.quantityOrdered - drawn)}</span></span>` : ''}</span></span></td>
<td class="num">${count(item.quantityOrdered)}</td><td class="num">${money(item.unitBuyingPrice)}</td><td class="num"><b>${money(item.lineTotal)}</b></td></tr>`).join('');
  const table = `<table class="po-table"><thead><tr><th>Product</th><th>Pieces</th><th>Buying price</th><th>Total</th></tr></thead><tbody>${rows}</tbody></table>
<p class="po-total"><span class="mu">Total</span><b class="num">${money(order.totalAmount)}</b></p>`;
  return bare ? table : card(title, table, { cls: 'po-lines' });
};

/* ---------- facts and history ---------- */
export const factList = (order) => [
  ['Supplier', `<span class="po-link">${order.supplier.name}</span>`],
  ['Deliver to', `${order.warehouse.name} (${order.warehouse.code})`],
  ['Wanted by', order.requestedDeliveryDate ? weekday(order.requestedDeliveryDate) : 'No day asked'],
  ['Made by', `${order.createdBy?.name ?? 'StockFlow'}, ${day(order.createdAt)}`],
  ['Note', order.notes ?? 'None'],
];
export const facts = (order, { cls = '', style = '' } = {}) => card('Details', `<dl class="po-facts">${factList(order).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`, { cls, style });

// The history the app builds from statusHistory (order-history.ts).
export const historyOf = (order) => order.statusHistory.map((entry) => {
  const who = entry.changedBy?.name ?? order.supplier.name;
  const title = {
    DRAFT: entry.fromStatus === 'WAITING_FOR_APPROVAL' ? `${who} sent it back` : `${who} made the order`,
    WAITING_FOR_APPROVAL: 'Sent for approval',
    APPROVED: `${who} approved it`,
    ACCEPTED: `${order.supplier.name} accepted`,
    CLOSED: `${who} closed it`,
  }[entry.toStatus];
  return title ? { title, sub: [entry.reason, entry.createdAt && moment(entry.createdAt)].filter(Boolean).join(', ') } : null;
}).filter(Boolean);
// more: steps drawn after the record's own, as { title, sub, open }.
export const history = (order, { more = [], cls = '', style = '' } = {}) => card('History', `<ol class="po-hist">${[...historyOf(order), ...more].map((step) => `<li class="${step.open ? 'open' : ''}"><i>${step.open ? '' : icon.tick(12)}</i><div><p>${step.title}</p>${step.sub ? `<span class="cs mu">${step.sub}</span>` : ''}</div></li>`).join('')}</ol>`, { cls, style });

/* ---------- side panel and page ---------- */
export const sidePanel = (title, body, { foot = '', style = '' } = {}) => `<aside class="po-card po-side" style="${style}"><h3 class="po-st">${title}</h3>${body}${foot ? `<div class="po-foot">${foot}</div>` : ''}</aside>`;
export const toast = (t) => `<div class="po-toast">${icon.tick(18)}${t}</div>`;
export const nothingWaits = '<section class="po-card po-wait"><p>Nothing waits for you.</p></section>';

// waiting: the number on "Purchase orders" in the sidebar.
export const orderPage = (order, { pill, actions = '', body, overlay = '', waiting = 1 }) => {
  const html = page({
    active: 'Purchase orders',
    title: `<span class="rw" style="gap:12px">${order.poNumber}${pill}</span>`,
    line: `<span class="po-link">Purchase orders</span> / ${order.supplier.name}`,
    actions,
    body,
    overlay,
  });
  return waiting ? html : html.replace('Purchase orders<b>1</b>', 'Purchase orders');
};

export const orderCss = `${pageCss}
h3{font-size:16px;font-weight:600;line-height:1.25}
.po-card{background:#fff;border-radius:14px;box-shadow:0 1px 6px rgba(0,0,0,.06);min-width:0;overflow:hidden;display:flex;flex-direction:column;flex:none}
.po-ch{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 24px 8px}
.po-pill{height:26px;padding:0 12px;border-radius:99px;display:inline-flex;align-items:center;font-size:12px;font-weight:600;background:#fff3dc;color:#8a4b00;white-space:nowrap}
.po-pill.ok{background:#e9f6ed;color:#067647}.po-pill.grey{background:#f2f2f2;color:#6a6a6a}
.po-link{text-decoration:underline;text-underline-offset:3px}
.b{height:44px;font-size:15px;padding:0 22px}.b.off{background:#f2f2f2;border-color:#f2f2f2;color:#929292}
.po-table{width:100%;border-collapse:collapse}.po-table th,.po-table td{text-align:right;padding:0 24px 0 0;font-weight:400}.po-table th:first-child,.po-table td:first-child{text-align:left;padding-left:24px}
.po-table th{font-size:13px;color:#6a6a6a;height:34px;border-bottom:1px solid #ebebeb}.po-table td{height:68px;padding-top:8px;padding-bottom:8px}.po-table b{font-weight:600}
.po-drawn{display:flex;flex-wrap:wrap;align-items:center;gap:3px;margin-top:6px}
.po-total{display:flex;justify-content:flex-end;align-items:baseline;gap:24px;border-top:1px solid #ebebeb;padding:12px 24px 14px}.po-total b{font-size:22px;font-weight:600}
.po-facts{display:flex;flex-direction:column;gap:12px;padding:8px 24px 20px}.po-facts div{display:flex;justify-content:space-between;gap:16px}.po-facts dt{color:#6a6a6a;flex:none}.po-facts dd{font-weight:600;text-align:right}
.po-hist{list-style:none;padding:8px 24px 20px;display:flex;flex-direction:column;gap:16px}.po-hist li{display:flex;gap:12px;position:relative}.po-hist li+li::before{content:'';position:absolute;left:11px;top:-14px;height:12px;width:1px;background:#e6e6e6}
.po-hist i{width:22px;height:22px;border-radius:11px;background:#fdecf0;color:#c01240;display:grid;place-items:center;flex:none}.po-hist p{font-weight:600;line-height:1.35}.po-hist .open i{background:#ff385c;box-shadow:0 0 0 4px #fdecf0;width:14px;height:14px;margin:4px}
.po-steps{flex-direction:row;align-items:center;padding:16px 28px;gap:12px}.po-step{display:flex;align-items:center;gap:10px;flex:1;white-space:nowrap}.po-step:last-child{flex:none}
.po-step i{width:28px;height:28px;border-radius:14px;display:grid;place-items:center;font-size:12px;font-weight:600;background:#f2f2f2;color:#6a6a6a;flex:none}.po-step.done i{background:#fdecf0;color:#c01240}.po-step.now i{background:#ff385c;color:#fff}.po-step.now span{font-weight:600}.po-step.next span{color:#6a6a6a}
.po-step u{flex:1;height:2px;border-radius:2px;background:#ebebeb;min-width:16px}.po-step.done u{background:#ffb3c0}
.po-side{padding:20px 24px;gap:12px}.po-st{font-size:18px}.po-foot{display:flex;justify-content:flex-end;gap:12px;padding-top:8px}
.nr,.po-table th,.po-table .num{white-space:nowrap}
.po-wait{padding:14px 24px;font-size:16px}
.po-toast{position:absolute;right:28px;bottom:24px;display:flex;align-items:center;gap:10px;background:#fff;border-radius:14px;box-shadow:0 4px 20px rgba(0,0,0,.14);padding:14px 20px;font-weight:600;color:#067647}
`;
