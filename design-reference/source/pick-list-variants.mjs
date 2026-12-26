// Screen 15.2, Orders to pick, in two arrangements. Controls follow PickingHomeLayout.tsx, NextPickCard.tsx,
// OtherPicks.tsx, useOpenPick.ts and screens/15-picking-packing-and-delivery.md. Signed in as warehouse staff.
// Records: assets/so-flow-data.json ('staff GET /pick-lists' and 'staff GET /sales-orders').
import fs from 'node:fs';
import { P } from './app-dash-kit.mjs';
import { pageCss } from './page-kit.mjs';
import { icon, pack, shared, truck, whiteTruck } from './receive-window-kit.mjs';

// The app's own colour for each product (lib/packArt toneOf).
const tint = (k, c, s) => Object.assign(P[k], { c, s });
tint('rice', '#f59e0b', '#fff3dc'); tint('flour', '#2b8fc0', '#e6f5fc'); tint('mango', '#d6457a', '#fde9ef');
tint('water', '#a32638', '#f9e8ea'); tint('biscuit', '#a8672b', '#f7ede3'); tint('soap', '#e8640c', '#ffecdd');

const data = JSON.parse(fs.readFileSync(new URL('../assets/so-flow-data.json', import.meta.url), 'utf8'));
const lines = data['staff GET /pick-lists?limit=50'];
const sales = data['staff GET /sales-orders?limit=50'];
const keyOf = (name) => ['soap', 'flour', 'rice', 'mango', 'biscuit', 'water'].find((k) => name.toLowerCase().includes(k));
const day = (iso) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const sum = (rows, field) => rows.reduce((total, row) => total + row[field], 0);

// One card per order; its stops in the order the shelves are walked.
const orders = [...new Set(lines.map((l) => l.salesOrder.id))].map((id) => {
  const own = lines.filter((l) => l.salesOrder.id === id).sort((a, b) => a.shelf.code.localeCompare(b.shelf.code));
  return { ...sales.find((o) => o.id === id), stops: own, qty: sum(own, 'quantity'), taken: sum(own, 'pickedQuantity') };
}).sort((a, b) => Number(a.soNumber.slice(3)) - Number(b.soNumber.slice(3)));
const all = sum(orders, 'qty');
const [first] = orders;
const statusOf = (o) => (o.status === 'PICKING' ? 'Picking' : 'Confirmed');
const doneProducts = (o) => o.stops.filter((s) => s.pickedQuantity >= s.quantity).length;

/* ---------- drawn pictures ---------- */
const tones = [['#f59e0b', '#fff3dc'], ['#e8640c', '#ffecdd'], ['#d6457a', '#fde9ef'], ['#2b8fc0', '#e6f5fc'], ['#2f8a53', '#e9f6ed'], ['#a8672b', '#f7ede3'], ['#a32638', '#f9e8ea'], ['#2d5fa8', '#e8eff8']];
const toneOf = (name) => tones[[...name].reduce((total, c) => (total * 31 + c.charCodeAt(0)) % 100003, 0) % tones.length];
// The shop of components/art/ShopArt.tsx: awning in the shop's colour, its goods in the window.
const shop = (o, w = 112, awning = toneOf(o.shop.name)[0]) => {
  const goods = o.stops.map((s) => keyOf(s.product.name)).slice(0, 3);
  return `<svg width="${w}" height="${(w * 104) / 150}" viewBox="0 0 150 104"><rect x="8" y="24" width="134" height="80" fill="#222"/><rect x="18" y="50" width="78" height="42" fill="#fff"/><rect x="104" y="50" width="28" height="54" fill="#fff"/>${goods.map((k, i) => `<svg x="${22 + i * 24 + [0, 24, 12, 0][goods.length]}" y="58" width="30" height="30" viewBox="0 0 30 30">${pack(k, 30)}</svg>`).join('')}${[0, 1, 2, 3, 4].map((i) => `<path d="M${i ? i * 30 : 6} 0H${i * 30 + (i === 4 ? 24 : 30)}L${i * 30 + 30} 26v8a15 10 0 0 1-30 0v-8z" fill="${i % 2 ? '#fff' : awning}" ${i % 2 ? 'stroke="#ebebeb"' : ''}/>`).join('')}</svg>`;
};
const packs = (k, n, shown, size) => `${Array.from({ length: Math.min(n, shown) }, () => pack(k, size)).join('')}${n > shown ? `<em>+${n - shown}</em>` : ''}`;

/* ---------- the staff frame (workspace-nav.ts: no dashboard, purchase orders, suppliers or company) ---------- */
const nav = [
  ['Buying', [['Arrivals', 2], ['Put on a shelf']]],
  ['Selling', [['Sales orders'], ['Pick and pack'], ['Dispatch'], ['Invoices'], ['Shops and dues']]],
  ['Stock', [['Products']]],
];
const side = `<aside class="pk-side"><div class="pk-co">${truck(40, { a: '#ff385c', b: '#222', wheel: '#222' })}<div><strong>City Traders</strong><span>StockFlow</span></div></div>
${nav.map(([g, rows]) => `<div class="pk-g">${g}</div><div class="pk-sub">${rows.map(([n, w]) => `<div class="pk-i${n === 'Pick and pack' ? ' on' : ''}">${n}${w ? `<b>${w}</b>` : ''}</div>`).join('')}</div>`).join('')}
<div class="pk-me"><i>RH</i><div><strong>Rana Hossain</strong><span>Warehouse staff</span></div></div></aside>`;
const frame = (body) => `<div class="pk">${side}<main class="pk-main"><header class="pk-bar"><div><h1>Pick and pack</h1><p>Dhaka Main, Sunday 27 December</p></div></header><div class="pk-body">${body}</div></main></div>`;

/* ---------- version A: one card, a drawn rack for each order ---------- */
const level = (s) => {
  const k = keyOf(s.product.name);
  return `<div class="lv"><div class="on-shelf">${packs(k, s.quantity, s.quantity > 24 ? 23 : 24, 30)}</div><div class="board"></div>
<div class="rw sb" style="gap:10px"><span class="code">${s.shelf.code}</span><div style="min-width:0;flex:1"><p class="f1 clip">${s.product.name}</p><p class="cs mu clip">Batch ${s.batch.batchNumber}</p></div><div class="r"><p class="qt">${s.quantity}</p><p class="cs mu">pieces</p></div></div></div>`;
};
const rackCard = (o, i) => `<div class="oc${i === 0 ? ' need' : ''}">
<div class="rw" style="gap:14px;align-items:flex-start">${shop(o, 108)}<div style="min-width:0;flex:1"><h3 class="clip">${o.shop.name}</h3><p class="cs mu">${o.soNumber}, ${o.area}</p><p class="amt">${o.qty} pieces</p></div></div>
<div class="rw sb"><p class="cs" style="font-weight:600">${statusOf(o)}</p><p class="cs mu">Wanted today</p></div>
<div class="col" style="gap:14px;flex:1">${o.stops.map(level).join('')}</div>
<div class="col" style="gap:8px"><div class="bar">${o.stops.map(() => '<u></u>').join('')}</div><p class="cs mu">${doneProducts(o)} of ${o.stops.length} ${o.stops.length === 1 ? 'product' : 'products'} picked</p></div>
<div class="acts">${i === 0 ? `<span class="btn">${icon.print(16)}Print the list</span><span class="btn p">Start picking</span>` : '<span class="btn">Start picking</span>'}</div></div>`;
const versionA = frame(`<section class="cardw col" style="flex:1;padding:18px 20px 20px;gap:16px">
<div class="rw sb"><div><h2 class="h">What do you pick next?</h2><p class="mu">3 orders, ${all} pieces, all wanted today</p></div></div>
<div class="racks">${orders.map(rackCard).join('')}</div></section>`);

/* ---------- version B: the orders beside one order's walk along the shelves ---------- */
const pick = (o, i) => `<div class="it${i === 0 ? ' need' : ''}">${shop(o, 84)}<div style="min-width:0;flex:1"><h3 class="clip">${o.shop.name}</h3><p class="cs mu">${o.soNumber}, ${o.area}</p><p class="cs" style="margin-top:6px"><b>${o.qty} pieces</b></p><p class="cs mu">${statusOf(o)}</p></div></div>`;
const rackArt = `<div class="art-rack">${first.stops.map((s) => `<div><div class="rw" style="gap:3px;align-items:flex-end">${packs(keyOf(s.product.name), s.quantity, 8, 22)}</div><u></u></div>`).join('')}</div>`;
const fact = (ic, a, b) => `<div class="fact"><span class="fi">${ic}</span><div><p class="f1">${a}</p><p class="cs mu">${b}</p></div></div>`;
const s = (d) => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const stopCard = (st, i) => {
  const k = keyOf(st.product.name);
  return `<div class="stop"><div class="rw" style="gap:12px"><span class="code big">${st.shelf.code}</span><div style="min-width:0;flex:1"><h3 class="clip">${st.product.name}</h3><p class="cs mu">Stop ${i + 1} of ${first.stops.length}, ${st.product.sku}</p></div></div>
<div class="heap">${packs(k, st.quantity, 40, 26)}</div>
<div class="fields"><div><p class="cs mu">Pieces</p><p class="qt">${st.quantity}</p></div><div><p class="cs mu">Batch</p><p class="qt">${st.batch.batchNumber}</p></div><div><p class="cs mu">Expiry</p><p class="qt">${day(st.batch.expiryDate)}</p></div></div></div>`;
};
const versionB = frame(`<div class="split">
<section class="cardw col" style="padding:16px;gap:12px"><div><h2 class="h" style="font-size:18px">What do you pick next?</h2><p class="cs mu">3 orders, ${all} pieces</p></div>${orders.map(pick).join('')}
<div class="sum rw sb"><span class="mu">Wanted today</span><b>${all} pieces</b></div></section>
<section class="cardw col" style="overflow:hidden">
<div style="padding:16px 24px"><h2 class="h">${first.shop.name}</h2><p class="mu">${first.soNumber}, ${first.area}, ${first.stops.length} products, ${first.qty} pieces, wanted today</p></div>
<div class="bn"><div class="bnr" style="height:116px;padding:0 24px"><div style="align-self:center"><p class="lb">Still to pick</p><p class="nr"><b>${first.qty - first.taken}</b><span>of ${first.qty} pieces</span></p></div>
<div class="art" style="gap:22px">${rackArt}${whiteTruck(118)}<div style="display:flex">${shop(first, 122, '#222')}</div></div></div><div class="road"></div></div>
<div class="facts">${fact(s('M4 3v18M20 3v18M4 9h16M4 17h16'), `${first.stops.length} shelves`, first.stops.map((x) => x.shelf.code).join(', then '))}${fact(s('M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8'), `${doneProducts(first)} of ${first.stops.length} products picked`, `${first.taken} of ${first.qty} pieces taken`)}${fact(s('M4 6h16v15H4zM4 10h16M8 3v5M16 3v5'), 'Wanted today', day(first.requestedDeliveryDate))}</div>
<div class="stops">${first.stops.map(stopCard).join('')}</div>
<div class="acts foot"><span class="btn">${icon.print(16)}Print the list</span><span class="btn p">Start picking</span></div></section></div>`);

const css = `${pageCss}
h2,h3,p{margin:0}h3{font-size:16px;font-weight:600;line-height:1.3}.h{font-size:22px;font-weight:600;line-height:1.25}
.cardw{background:#fff;border-radius:14px;box-shadow:0 1px 6px rgba(0,0,0,.06);min-width:0;min-height:0}
.cs{font-size:13px;line-height:1.35}.f1{font-weight:600;line-height:1.3}.clip{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.r{text-align:right}
.btn{height:44px;padding:0 20px;border-radius:99px;border:1px solid #c1c1c1;background:#fff;color:#222;display:inline-flex;align-items:center;gap:8px;font-size:14px;font-weight:500;white-space:nowrap}
.btn.p{background:#ff385c;border-color:#ff385c;color:#fff}
.acts{display:flex;justify-content:flex-end;gap:10px}
.amt{font-size:20px;font-weight:600;line-height:1.3;margin-top:4px;font-variant-numeric:tabular-nums}
.qt{font-size:20px;font-weight:600;line-height:1.25;font-variant-numeric:tabular-nums;white-space:nowrap}
.code{display:inline-grid;place-items:center;height:32px;padding:0 10px;border-radius:8px;background:#fdecf0;color:#c01240;font-weight:600;white-space:nowrap;flex:none}
.code.big{height:44px;padding:0 14px;font-size:20px}
em{font-size:13px;color:#6a6a6a;font-style:normal;margin-left:2px}
.racks{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;flex:1;min-height:0}
.oc{border-radius:14px;box-shadow:0 1px 8px rgba(0,0,0,.08);padding:16px;display:flex;flex-direction:column;gap:14px;min-width:0;background:#fff}
.oc.need{background:#fdecf0}.oc.need .code{background:#fff}
.lv{display:flex;flex-direction:column}.on-shelf{display:grid;grid-template-columns:repeat(8,30px);justify-content:space-between;align-items:end;justify-items:center;row-gap:8px;padding:0 8px 4px}.on-shelf em{align-self:center}
.board{height:4px;border-radius:2px;background:#e6e6e6;margin-bottom:10px}.oc.need .board{background:#f6ccd5}
.bar{display:flex;gap:4px}.bar u{flex:1;height:6px;border-radius:3px;background:#ebebeb}.oc.need .bar u{background:#fff}
.split{display:grid;grid-template-columns:300px minmax(0,1fr);gap:16px;flex:1;min-height:0}
.it{display:flex;align-items:flex-start;gap:12px;border-radius:14px;box-shadow:0 1px 8px rgba(0,0,0,.08);padding:14px}.it.need{background:#fdecf0}
.sum{margin-top:auto;border-top:1px solid #ebebeb;padding:12px 4px 0}
.art-rack{display:flex;flex-direction:column;gap:6px;background:#fff;border-radius:10px;padding:8px 12px}.art-rack u{display:block;height:3px;background:#e6e6e6;border-radius:2px}.art-rack em{line-height:22px}
.facts{display:grid;grid-template-columns:repeat(3,1fr);border-bottom:1px solid #ebebeb}.fact{display:flex;align-items:center;gap:12px;padding:12px 16px}.fact+.fact{border-left:1px solid #ebebeb}
.fi{width:40px;height:40px;border-radius:10px;background:#fdecf0;color:#c01240;display:grid;place-items:center;flex:none}
.stops{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:16px 24px;flex:1;min-height:0}
.stop{border-radius:14px;box-shadow:0 1px 8px rgba(0,0,0,.08);padding:16px;display:flex;flex-direction:column;gap:12px;min-width:0}
.heap{display:flex;flex-wrap:wrap;align-content:center;align-items:flex-end;gap:5px 6px;flex:1;min-height:0}
.fields{display:grid;grid-template-columns:.7fr 1fr 1.2fr;gap:12px;border-top:1px solid #ebebeb;padding-top:12px}.fields>div+div{border-left:1px solid #ebebeb;padding-left:12px}
.foot{padding:14px 24px;border-top:1px solid #ebebeb}
`;

const noteA = 'A: from Pick and pack in the sidebar. Start picking opens the pick page of that order (SO-7 and SO-8 turn to Picking first). Print the list prints SO-6 shelf by shelf.';
const noteB = 'B: same entry. A card on the left shows its shelf walk on the right. Start picking opens the pick page of that order; Print the list prints it shelf by shelf.';

export default {
  ...shared,
  section: 'pick-list',
  title: 'Orders to pick: version A and version B',
  note: `${noteA} ${noteB}`,
  variants: [
    { name: 'A. Three racks: every order with its shelves', note: noteA, css, html: versionA },
    { name: 'B. One walk: the orders beside the shelves of one', note: noteB, css, html: versionB },
  ],
};
