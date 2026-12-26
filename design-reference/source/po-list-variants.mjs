// Screen 10.1, Purchase orders, in two arrangements. Controls follow PurchaseOrdersHomeLayout.tsx,
// OrderBoard.tsx, OrderList.tsx and screens/10-purchase-orders.md. Records: assets/po-flow-data.json.
import fs from 'node:fs';
import { P } from './app-dash-kit.mjs';
import { page, pageCss } from './page-kit.mjs';
import { icon, mark, pack, shared, house, truck, whiteTruck } from './receive-window-kit.mjs';

// The app's own colour for each product (lib/packArt toneOf).
const tint = (k, c, s) => Object.assign(P[k], { c, s });
tint('rice', '#f59e0b', '#fff3dc'); tint('flour', '#2b8fc0', '#e6f5fc'); tint('mango', '#d6457a', '#fde9ef');
tint('water', '#a32638', '#f9e8ea'); tint('biscuit', '#a8672b', '#f7ede3'); tint('soap', '#e8640c', '#ffecdd');

const data = JSON.parse(fs.readFileSync(new URL('../assets/po-flow-data.json', import.meta.url), 'utf8'));
const keyOf = (name) => ['soap', 'flour', 'rice', 'mango', 'biscuit', 'water'].find((k) => name.toLowerCase().includes(k));
const rows = data['owner GET /purchase-orders?limit=50'].map((o) => ({
  ...o,
  who: o.supplier.name,
  items: data[`owner GET /purchase-orders/${o.poNumber}`].items.map((i) => ({ k: keyOf(i.product.name), name: i.product.name, n: i.quantityOrdered })),
}));
const po = (n) => rows.find((o) => o.poNumber === `PO-${n}`);

const num = (n) => Number(n).toLocaleString('en-US');
const money = (v) => `BDT ${num(v)}`;
const short = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const day = (o) => (o.promisedDeliveryDate ? `Arrives ${short(o.promisedDeliveryDate)}` : `Wanted ${short(o.requestedDeliveryDate)}`);
const label = { DRAFT: 'Draft', WAITING_FOR_APPROVAL: 'Waiting for approval', APPROVED: 'Approved', ACCEPTED: 'Accepted', PARTLY_RECEIVED: 'Partly received', RECEIVED: 'Received' };
const tone = { DRAFT: 'n', WAITING_FOR_APPROVAL: 'w', APPROVED: 'p', ACCEPTED: 'p', PARTLY_RECEIVED: 'w', RECEIVED: 'd' };
const pill = (o) => `<span class="pill ${tone[o.status]}">${label[o.status]}</span>`;
const avatar = (name, size = 32) => {
  const k = { 'Fresh Foods': ['#2b8fc0', '#e6f5fc'] }[name] || ['#a8672b', '#f7ede3'];
  return `<i class="av" style="width:${size}px;height:${size}px;color:${k[0]};background:${k[1]}">${name.split(' ').slice(0, 2).map((w) => w[0]).join('')}</i>`;
};

const s = (d, z = 16) => `<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const ic = {
  board: s('M4 4h6v16H4zM14 4h6v10h-6z'),
  list: s('M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01'),
  search: s('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4'),
  chev: s('M9 6l6 6-6 6'), left: s('M15 6l-6 6 6 6'), down: s('M6 9l6 6 6-6', 14),
};

const actions = (view) => `<div class="seg"><span class="${view === 'board' ? 'on' : ''}">${ic.board}Board</span><span class="${view === 'list' ? 'on' : ''}">${ic.list}List</span></div><span class="btn p">${icon.plus(16)}New purchase order</span>`;
const frame = (view, body) => page({ active: 'Purchase orders', title: 'Purchase orders', line: 'City Traders, Sunday 27 December', actions: actions(view), body });

const packs = (o, size = 26) => `<div class="pks">${o.items.map((i) => `<span>${mark(i.k, size + 10)}<b>${num(i.n)}</b></span>`).join('')}</div>`;

/* ---------- version A: four columns ---------- */
const soapBox = `<div style="display:grid;grid-template-columns:repeat(5,26px);gap:6px;background:#fff;border-radius:8px;padding:8px">${Array(10).fill(0).map(() => pack('soap', 26)).join('')}</div>`;
const bannerA = `<section class="cardw" style="overflow:hidden;flex:none"><div class="bn"><div class="bnr" style="height:128px;padding:0 24px">
<div style="align-self:center"><p class="lb">Waiting for your approval</p><p class="nr"><b>BDT 84,000</b><span>PO-4 from Meghna Home Care</span></p></div>
<div class="art" style="gap:20px">${whiteTruck(156)}<div style="margin-bottom:6px">${soapBox}</div><span class="btn open">Open PO-4</span></div></div><div class="road"></div></div></section>`;

const card = (o) => `<div class="oc${o.status === 'WAITING_FOR_APPROVAL' ? ' need' : ''}">
<div class="rw sb"><h3>${o.poNumber}</h3><span class="cs mu">${day(o)}</span></div>
<div class="rw" style="gap:10px">${avatar(o.who, 28)}<span class="clip">${o.who}</span></div>
${packs(o)}
<div class="rw sb"><p class="amt">${money(o.totalAmount)}</p>${o.status === 'PARTLY_RECEIVED' || o.status === 'RECEIVED' ? pill(o) : `<span class="cs mu">${num(o.piecesOrdered)} pieces</span>`}</div></div>`;

const tall = (o) => `<div class="oc tall${o.status === 'WAITING_FOR_APPROVAL' ? ' need' : ''}">
<div class="rw sb"><h3>${o.poNumber}</h3><span class="cs mu">${day(o)}</span></div>
<div class="rw" style="gap:10px">${avatar(o.who, 28)}<span class="clip">${o.who}</span></div>
<div class="goods">${o.items.map((i) => `<div class="good"><div class="rw" style="gap:8px">${mark(i.k, 36)}<div style="min-width:0"><p class="cs clip">${i.name}</p><p class="f1">${num(i.n)} pieces</p></div></div><div class="grid">${Array(o.items.length > 1 ? 14 : 35).fill(0).map(() => pack(i.k, 22)).join('')}</div></div>`).join('')}</div>
<div class="rw sb"><p class="amt">${money(o.totalAmount)}</p>${o.status === 'RECEIVED' ? pill(o) : ''}</div></div>`;

const dot = { wait: '#f59e0b', sup: '#2b8fc0', way: '#7a3eb1', done: '#2f8a53' };
const column = (c, title, list) => `<section class="cardw col" style="padding:14px 12px;gap:12px"><h2 class="ch"><i style="background:${dot[c]}"></i><span>${title}</span><em>${list.length}</em></h2>${list.map(list.length === 1 ? tall : card).join('')}</section>`;
const draftsChip = `<span class="chip">Drafts <em>1</em></span>`;
const boardA = page({
  active: 'Purchase orders', title: 'Purchase orders', line: 'City Traders, Sunday 27 December',
  actions: draftsChip + actions('board'),
  body: `${bannerA}<div class="cols">${column('wait', 'Waiting for approval', [po(4)])}${column('sup', 'With supplier', [po(5)])}${column('way', 'On the way', [po(7), po(6), po(1)])}${column('done', 'Finished', [po(2)])}</div>`,
});

/* ---------- list tools ---------- */
const tabs = [['All', 7], ['Drafts', 1], ['Waiting for approval', 1], ['With supplier', 1], ['On the way', 3], ['Finished', 1]];
const search = `<span class="search">${ic.search}Search order or supplier</span>`;
const select = (t) => `<span class="sel">${t}${ic.down}</span>`;
const paging = `<div class="pg"><p>Showing 1 to 7 of 7</p><div class="rw" style="gap:8px"><span class="ib">${ic.left}</span><span style="color:#222">1 of 1</span><span class="ib">${ic.chev}</span></div></div>`;
const arrives = (o) => (o.promisedDeliveryDate ? short(o.promisedDeliveryDate) : '<span class="mu">No date yet</span>');

const table = (withPacks) => `<table><thead><tr><th>Order</th><th>Supplier</th>${withPacks ? '<th>Goods</th>' : ''}<th>Status</th><th>Arrives</th><th class="r">Pieces</th><th class="r">Amount</th><th></th></tr></thead><tbody>${rows.map((o) => `<tr${withPacks && o.status === 'WAITING_FOR_APPROVAL' ? ' class="need"' : ''}><td><b>${o.poNumber}</b></td><td><span class="rw" style="gap:10px">${avatar(o.who)}${o.who}</span></td>${withPacks ? `<td><span class="rw" style="gap:4px">${o.items.map((i) => mark(i.k, 34)).join('')}</span></td>` : ''}<td>${pill(o)}</td><td>${arrives(o)}</td><td class="r">${num(o.piecesOrdered)}</td><td class="r"><b>${money(o.totalAmount)}</b></td><td class="r mu">${ic.chev}</td></tr>`).join('')}</tbody></table>`;

const listA = frame('list', `<section class="cardw col" style="overflow:hidden">
<div class="ut">${tabs.map(([t, n], i) => `<span class="${i ? '' : 'on'}">${t}<em>${n}</em></span>`).join('')}</div>
<div class="rw sb tool">${search}<div class="rw" style="gap:10px">${select('All suppliers')}${select('Newest first')}</div></div>
${table(false)}${paging}</section>`);

/* ---------- version B: one road, a truck for each order ---------- */
const stops = ['Waiting for approval', 'With supplier', 'On the way', 'Finished'];
const counts = [1, 1, 3, 1];
const at = { WAITING_FOR_APPROVAL: 0, APPROVED: 1, ACCEPTED: 2, PARTLY_RECEIVED: 2, RECEIVED: 3 };
const lane = (o) => {
  const i = at[o.status];
  const need = i === 0;
  return `<div class="lane${need ? ' need' : ''}">
<div class="rw" style="gap:12px;min-width:0">${avatar(o.who, 36)}<div style="min-width:0"><p class="f1">${o.poNumber}<span class="mu" style="font-weight:400"> ${o.who}</span></p><p class="cs mu">${money(o.totalAmount)}, ${num(o.piecesOrdered)} pieces</p></div></div>
<div class="track">${stops.map((_, c) => `<span class="st4">${c === i ? `<span class="load${i === 3 ? ' shelf' : ''}">${i === 2 ? truck(72, { a: '#ff385c', b: '#222', wheel: '#222' }) : ''}<span class="rw" style="gap:3px;padding-bottom:2px">${o.items.map((x) => pack(x.k, i === 2 ? 26 : 32)).join('')}</span></span>` : ''}<u class="${c <= i ? 'been' : ''}"></u></span>`).join('')}</div>
<div class="when"><p class="cs">${day(o)}</p>${o.status === 'PARTLY_RECEIVED' ? '<p class="cs" style="color:#8a4b00;font-weight:600">Partly received</p>' : ''}</div><span class="mu">${ic.chev}</span></div>`;
};
const bannerB = `<div class="bn"><div class="bnr" style="height:112px;padding:0 24px"><div style="align-self:center"><p class="lb">On the way to Dhaka Main</p><p class="nr"><b>3</b><span>of 7 orders</span></p></div>
<div class="art" style="gap:22px">${whiteTruck(108)}${whiteTruck(108)}${whiteTruck(108)}<div style="zoom:.9">${house([['rice', 'flour', 'water', 'mango'], ['water', 'biscuit', 'mango', 'flour']])}</div></div></div><div class="road"></div></div>`;
const boardB = page({
  active: 'Purchase orders', title: 'Purchase orders', line: 'City Traders, Sunday 27 December',
  actions: draftsChip + actions('board'),
  body: `<section class="cardw col" style="overflow:hidden;flex:1">${bannerB}
<div class="lane head"><span>Order</span><div class="track">${stops.map((t, c) => `<span class="st4 hd4">${t}<em>${counts[c]}</em></span>`).join('')}</div><span></span><span></span></div>
${[4, 5, 7, 6, 1, 2].map((n) => lane(po(n))).join('')}</section>`,
});

const listB = frame('list', `<section class="cardw" style="display:grid;grid-template-columns:232px 1fr;flex:1;min-height:0;overflow:hidden">
<nav class="rail">${tabs.map(([t, n], i) => `<span class="${i ? '' : 'on'}">${t}<em>${n}</em></span>`).join('')}</nav>
<div class="col"><div class="rw sb tool">${search}<div class="rw" style="gap:10px">${select('All suppliers')}${select('Newest first')}</div></div>${table(true)}${paging}</div></section>`);

const css = `${pageCss}
h2,h3,p{margin:0}h3{font-size:16px;font-weight:600}em{font-style:normal}
.cardw{background:#fff;border-radius:14px;box-shadow:0 1px 6px rgba(0,0,0,.06);min-width:0}
.cs{font-size:13px}.f1{font-weight:600;line-height:1.3;white-space:nowrap}.clip{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.btn{height:40px;padding:0 18px;border-radius:99px;border:1px solid #c1c1c1;background:#fff;color:#222;display:inline-flex;align-items:center;gap:8px;font-size:14px;font-weight:500;white-space:nowrap}
.btn.p{background:#ff385c;border-color:#ff385c;color:#fff}.btn.open{align-self:center;border-color:#fff;margin-bottom:0}
.seg{display:flex;gap:2px;background:#f2f2f2;border-radius:99px;padding:3px}.seg span{display:flex;align-items:center;gap:6px;height:34px;padding:0 16px;border-radius:99px;font-size:14px;font-weight:500;color:#6a6a6a}.seg span.on{background:#fff;color:#222;box-shadow:0 1px 4px rgba(0,0,0,.08)}
.chip{height:40px;padding:0 16px;border-radius:99px;border:1px solid #ddd;display:inline-flex;align-items:center;gap:8px;font-size:14px}.chip em{color:#6a6a6a}
.lb{font-size:16px;font-weight:500}.nr b{font-size:40px}
.cols{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;flex:1;min-height:0}
.ch{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:600;padding:0 4px;white-space:nowrap}.ch i{width:10px;height:10px;border-radius:5px;flex:none}.ch em{margin-left:auto;font-size:14px;font-weight:400;color:#6a6a6a}
.oc{box-shadow:0 1px 8px rgba(0,0,0,.08);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:10px;flex:none;background:#fff}.need{background:#fdecf0}
.av{border-radius:99px;display:grid;place-items:center;font:600 11px Roboto;font-style:normal;flex:none}
.pks{display:flex;gap:10px}.pks>span{display:flex;align-items:center;gap:5px}.pks b{font-size:13px;font-weight:600}
.amt{font-size:20px;font-weight:600;line-height:1.3;white-space:nowrap}
.pill{display:inline-flex;align-items:center;height:24px;padding:0 10px;border-radius:99px;font-size:12px;font-weight:600;white-space:nowrap}.pill.n{background:#f2f2f2;color:#444}.pill.w{background:#fff3dc;color:#8a4b00}.pill.p{background:#e6f5fc;color:#1d5f86}.pill.d{background:#e9f6ed;color:#067647}
.ut{display:flex;gap:28px;padding:0 24px;border-bottom:1px solid #ebebeb;flex:none}.ut span{height:52px;display:flex;align-items:center;gap:8px;color:#6a6a6a;font-weight:500;border-bottom:2px solid transparent}.ut span.on{color:#222;border-bottom-color:#ff385c}.ut em,.rail em{font-size:12px;font-weight:400;color:#6a6a6a}
.tool{padding:14px 24px;flex:none}.search{width:340px;height:40px;border:1px solid #c1c1c1;border-radius:99px;display:flex;align-items:center;gap:8px;padding:0 16px;color:#6a6a6a}
.sel{height:40px;border:1px solid #c1c1c1;border-radius:99px;display:flex;align-items:center;gap:10px;padding:0 16px}
table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}th{font-size:13px;font-weight:500;color:#6a6a6a;text-align:left;padding:0 12px;height:36px;border-bottom:1px solid #ebebeb}td{padding:0 12px;height:62px;border-bottom:1px solid #ebebeb;white-space:nowrap}td b{font-weight:600}th:first-child,td:first-child{padding-left:24px}th:last-child,td:last-child{padding-right:20px;width:36px}.r{text-align:right}td.r svg{margin-left:auto}tr.need{background:#fdecf0}
.pg{margin-top:auto;display:flex;align-items:center;justify-content:space-between;padding:12px 24px;color:#6a6a6a;font-size:14px;flex:none}.ib{width:36px;height:36px;border:1px solid #ddd;border-radius:99px;display:grid;place-items:center;opacity:.5}
.rail{border-right:1px solid #ebebeb;padding:14px 12px;display:flex;flex-direction:column;gap:4px}.rail span{height:40px;padding:0 14px;border-radius:10px;display:flex;align-items:center;justify-content:space-between;font-weight:500}.rail span.on{background:#fdecf0;color:#c01240}
.lane{display:grid;grid-template-columns:270px 1fr 108px 16px;gap:14px;align-items:center;padding:0 20px;flex:1;min-height:0;border-top:1px solid #ebebeb}
.lane.head{flex:none;height:44px;border-top:0;font-size:13px;color:#6a6a6a}
.track{display:grid;grid-template-columns:repeat(4,1fr);height:100%}.st4{position:relative;display:flex;align-items:center;justify-content:center}
.hd4{gap:8px;font-weight:600;color:#222;white-space:nowrap}.hd4 em{font-weight:400;color:#6a6a6a}
.st4 u{position:absolute;left:0;right:0;bottom:12px;height:3px;background:#ebebeb;text-decoration:none}.st4 u.been{background:#ffb3c0}
.shelf{border-bottom:3px solid #e6e6e6;padding:0 8px}.tall{flex:1;min-height:0}.goods{flex:1;display:flex;flex-direction:column;justify-content:center;gap:28px;min-height:0}.good{display:flex;flex-direction:column;gap:14px}.grid{display:grid;grid-template-columns:repeat(7,22px);justify-content:space-between;row-gap:10px;border-bottom:1px solid #e6e6e6;padding-bottom:8px}
.load{display:flex;align-items:flex-end;gap:6px;margin-bottom:12px;position:relative;z-index:1}
`;

const noteA = 'A: from Purchase orders in the sidebar. A card or Open PO-4 opens the order. Drafts opens the list on that tab. Board and List switch the view.';
const noteB = 'B: same entry, a road row opens the order. New purchase order opens the new order page. In both lists, tabs, search, supplier and sort filter the rows.';

export default {
  ...shared,
  section: 'po-list',
  title: 'Purchase orders: version A and version B',
  note: `${noteA} ${noteB}`,
  variants: [
    { name: 'A. Board of four columns, the order that needs you on top', note: noteA, css, html: boardA },
    { name: 'A. List view (the switch)', note: noteA, css, html: listA },
    { name: 'B. One road: each order stands at its stage', note: noteB, css, html: boardB },
    { name: 'B. List view: stages on the left, goods drawn', note: noteB, css, html: listB },
  ],
};
