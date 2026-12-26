// Supplier portal, "What arrived" (18.5), two arrangements and what each one opens.
// Frame and facts follow portal-shell/, OrderReceipt.tsx, ReceiptTable.tsx and ReceiptSums.tsx.
// PO-7 has two deliveries: GRN-3 (in flow-data.json) and GRN-4, the one the count window draws.
// The GRN-4 time is an example. The reason "Torn packs" is not in the portal answer, so it is not shown.
import { banner, icon, mark, mixedTorn, pack, packsBox, shared, truck } from './receive-window-kit.mjs';

const RICE = 'Miniket rice 5 kg';
const FLOUR = 'Wheat flour 2 kg';
const deliveries = {
  'GRN-3': { arrived: '26 December, 8:17 pm', good: 140, bad: 0 },
  'GRN-4': { arrived: '27 December, 4:12 pm', good: 138, bad: 2 },
};
const rows = [
  { k: 'rice', name: RICE, ordered: 80, good: 80, bad: 0 },
  { k: 'flour', name: FLOUR, ordered: 200, good: 198, bad: 2 },
];
const open = '2 are still open';
const openText = 'Bring 2 new ones, or City Traders closes the order with 278.';
const thisOne = (g) => `This delivery: ${deliveries[g].good} good, ${deliveries[g].bad} broken. The table and the sum count all 2 deliveries.`;

/* ---------- the portal frame ---------- */
const line = (d, s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const houseIcon = line('M3 10.500L12 3l9 7.500V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM9 21v-7h6v7');
const orderIcon = line('M5 3v18l2.500-1.500L10 21l2-1.500 2 1.500 2.500-1.500L19 21V3l-2.500 1.500L14 3l-2 1.500L10 3 7.500 4.500zM9 9h6M9 13h6');
const chevrons = line('M8 9l4-4 4 4M8 15l4 4 4-4', 16);
const ct = (size = 40) => `<span class="ct" style="width:${size}px;height:${size}px">CT</span>`;
const side = `<aside class="sd"><span class="rw" style="gap:8px;padding:0 8px">${truck(56, { a: '#ff385c', b: '#222', wheel: '#222' })}<b style="font-size:20px;font-weight:700;letter-spacing:-.02em">StockFlow</b></span>
<div class="co">${ct()}<div style="flex:1;min-width:0"><p style="font-weight:600">City Traders</p><p class="cs mu">Buys from you</p></div><span class="mu">${chevrons}</span></div>
<nav class="col" style="gap:4px"><span class="ni">${houseIcon}Home</span><span class="ni on">${orderIcon}Purchase orders</span></nav>
<div class="rw" style="gap:12px;margin-top:auto;padding:4px"><span class="av">GG</span><b style="flex:1;font-weight:600">Golden Grain Mills</b><span class="mu">${line('M5 12h.01M12 12h.01M19 12h.01', 18)}</span></div></aside>`;
const app = (main) => `<div class="ap">${side}<main class="mn">${main}</main></div>`;

const back = `<span class="b">All purchase orders</span>`;
const print = `<span class="b p">${icon.print(20)}Print or save as PDF</span>`;
const fact = (k, v) => `<div style="min-width:0"><p class="cs mu">${k}</p><p style="font-weight:600;white-space:nowrap">${v}</p></div>`;
const facts = (g) => `<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px">${fact('From', 'Golden Grain Mills')}${fact('Promised', '27 December')}${fact('Arrived', deliveries[g].arrived)}</div>`;

const sumRow = (k, v) => `<div class="rw sb"><span class="mu">${k}</span><span class="num">${v}</span></div>`;
const sums = (style = '') => `<div class="col" style="gap:10px;${style}">${sumRow('Ordered, 280 pieces', 'BDT 45,600')}${sumRow('Broken, 2 pieces', '− BDT 184')}
<div class="rw sb" style="border-top:1px solid #ddd;padding-top:12px;margin-top:2px"><b style="font-size:16px;font-weight:600">City Traders owes you</b><b class="num" style="font-size:22px;font-weight:600">BDT 45,416</b></div></div>`;

const table = (h = 64, packs = false) => `<table><thead><tr class="cs mu"><th style="text-align:left">Product</th><th>Ordered</th><th>Good</th><th>Broken</th></tr></thead><tbody>${rows.map((r) => `<tr style="height:${h}px"><th style="text-align:left"><span class="rw" style="gap:12px">${mark(r.k, 44)}<span class="col" style="gap:6px"><b style="font-weight:600">${r.name}</b>${packs ? `<span style="display:flex;flex-wrap:wrap;align-items:center;gap:4px 3px;width:336px">${drawn(r, 18, r.bad ? 28 : 30)}</span>` : ''}</span></span></th><td>${r.ordered}</td><td style="font-weight:600;color:#067647">${r.good}</td><td style="${r.bad ? 'font-weight:600;color:#c50000' : ''}">${r.bad}</td></tr>`).join('')}</tbody></table>`;

/* ---------- A: deliveries as tabs, one card for each product ---------- */
const tabs = `<div class="rw" style="gap:4px;"><span class="cs mu" style="margin-right:12px">Deliveries</span><span class="tab">GRN-3</span><span class="tab on">GRN-4</span></div>`;
const redPack = `<span style="width:18px;height:18px;flex:none;border-radius:4px;background:#c50000;color:#fff;display:grid;place-items:center">${icon.x(11)}</span>`;
const drawn = (r, size, count) => `${Array.from({ length: count }, () => pack(r.k, size)).join('')}<span class="cs mu">+${r.good - count}</span>${r.bad ? redPack.repeat(r.bad) : ''}`;
const packLine = (r) => `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px 4px;border-bottom:1px solid #e6e6e6;padding-bottom:6px">${drawn(r, 22, r.bad ? 50 : 52)}</div>`;
const figure = (k, v, color = '#222') => `<div><p class="cs mu">${k}</p><p class="num" style="font-size:20px;font-weight:600;line-height:1.3;color:${color}">${v}</p></div>`;
const product = (r) => `<section class="cd"><div class="rw" style="gap:12px">${mark(r.k, 44)}<h3>${r.name}</h3></div>
<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px">${figure('Ordered', r.ordered)}${figure('Good', r.good, '#067647')}${figure('Broken', r.bad, r.bad ? '#c50000' : '#222')}</div>${packLine(r)}
${r.bad ? `<p class="st wn">${icon.warn(16)}2 broken and not taken</p>` : `<p class="st ok">${icon.tick(16)}All 80 taken as good</p>`}</section>`;

const screenA = app(`<section class="pn a"><header class="rw sb ah"><div><h2>Receipt GRN-4</h2><p class="mu">Order PO-7 from City Traders, Dhaka Main</p></div>${tabs}</header>${banner({ label: 'Good pieces City Traders took', big: '278', of: 'of 280 pieces', art: `<div class="rw" style="gap:20px;align-items:flex-end">${truck(200, { a: '#fff', b: '#222', wheel: '#222' })}<div style="margin-bottom:6px">${packsBox(mixedTorn, 30)}</div></div>` })}
<div class="bd" style="padding:24px"><div class="two">${rows.map(product).join('')}</div>
<div class="two" style="flex:1">
<section class="cd" style="justify-content:space-between"><h3>Money</h3>${sums('gap:12px')}</section>
<section class="cd" style="justify-content:space-between"><div><h3 style="color:#c01240">${open}</h3><p class="mu" style="margin-top:4px">${openText}</p></div><div style="border-top:1px solid #ddd;padding-top:12px">${facts('GRN-4')}</div><p class="cs mu">${thisOne('GRN-4')}</p></section></div></div>
<footer class="ft" style="padding:16px 24px">${back}${print}</footer></section>`);

/* ---------- the printed paper, A's "Print or save as PDF" ---------- */
const paperHead = (g) => `<header class="rw sb" style="align-items:flex-start"><div><h2>Receipt ${g}</h2><p class="mu">Order PO-7</p></div><div class="rw" style="gap:12px">${ct(48)}<div><p style="font-size:16px;font-weight:600">City Traders</p><p class="mu">Dhaka Main</p></div></div></header>`;
const printed = `<div class="pv"><div class="pvs"><article class="a4">${paperHead('GRN-4')}${facts('GRN-4')}<p>${thisOne('GRN-4')}</p>${table(60)}${sums()}</article></div>
<aside class="pvp"><div class="rw sb"><h2>Print</h2><span class="mu">1 page</span></div>
<label class="fd"><span>Destination</span><i>Save as PDF</i></label><label class="fd"><span>Pages</span><i>All</i></label>
<p class="cs mu">This is the browser's own print window. Only the paper prints: no menu, tabs or buttons.</p>
<div class="rw" style="gap:12px;justify-content:flex-end;margin-top:auto;border-top:1px solid #ebebeb;padding-top:20px"><span class="b">Cancel</span><span class="b p">Save</span></div></aside></div>`;

/* ---------- B: the paper in the middle, deliveries as cards beside it ---------- */
const dashed = `<span style="width:30px;height:34px;border:1px dashed #fff;border-radius:6px"></span>`;
const delivery = (g, on) => {
  const d = deliveries[g];
  return `<section class="cd dl${on ? ' on' : ''}"><div class="rw sb"><h3>${g}</h3>${on ? '<span class="tg">On the paper</span>' : '<span class="lk">Show</span>'}</div><p class="cs mu">Arrived ${d.arrived}</p>
<div style="display:flex;flex-wrap:wrap;gap:4px 3px">${['rice', 'flour'].map((k) => Array.from({ length: d.bad ? 13 : 14 }, () => pack(k, 18)).join('')).join('')}${d.bad ? redPack.repeat(d.bad) : ''}</div><div class="rw sb"><p class="st ${d.bad ? 'wn' : 'ok'}">${d.bad ? icon.warn(16) : icon.tick(16)}${d.good} good, ${d.bad} broken</p></div></section>`;
};
const screenB = (g) => app(`<div style="display:grid;grid-template-columns:1fr 372px;gap:16px;flex:1;min-height:0">
<article class="pn" style="padding:28px 32px;gap:28px">${paperHead(g)}${facts(g)}<p class="mu" style="border-top:1px solid #ebebeb;padding-top:16px">${thisOne(g)}</p>${table(150, true)}${sums('margin-top:auto')}</article>
<aside class="col" style="gap:16px">
<section class="pn open" style="flex:none">${banner({ label: 'Still open', big: '2', of: 'of 280 pieces', art: `<div class="rw" style="gap:8px;align-items:flex-end">${truck(180, { a: '#fff', b: '#222', wheel: '#222' })}<span class="rw" style="gap:4px;margin-bottom:6px">${dashed}${dashed}</span></div>` })}
<div style="padding:16px 20px"><h3>${open}</h3><p class="mu" style="margin-top:4px">${openText}</p></div></section>
<section class="pn dls"><h3>Deliveries</h3>${delivery('GRN-4', g === 'GRN-4')}${delivery('GRN-3', g === 'GRN-3')}</section></aside></div>
<footer class="ft bar">${back}${print}</footer>`);

const css = `.ap{width:1440px;height:900px;display:flex;background:#f7f7f7}h2{font-weight:600}h3{font-weight:600}
.sd{width:272px;flex:none;background:#fff;border-right:1px solid #ddd;padding:20px 16px;display:flex;flex-direction:column;gap:16px}
.co{display:flex;align-items:center;gap:12px;border:1px solid #ddd;border-radius:14px;padding:12px}.ct{border-radius:8px;background:#fdecf0;color:#c01240;display:grid;place-items:center;font-size:13px;font-weight:600;flex:none}
.ni{display:flex;align-items:center;gap:12px;height:44px;padding:0 12px;border-radius:8px;font-weight:500}.ni.on{background:#ff385c;color:#fff;font-weight:600}.av{width:40px;height:40px;border-radius:99px;background:#ebebeb;display:grid;place-items:center;font-size:13px;font-weight:600;flex:none}
.mn{flex:1;min-width:0;padding:20px 32px 24px;display:flex;flex-direction:column;gap:16px}
.pn{background:#fff;border:1px solid #ddd;border-radius:14px;overflow:hidden;display:flex;flex-direction:column;min-height:0;flex:1}
.pn .bn .bnr{padding:0 24px;gap:12px}.a .bnr{height:168px}.ah{flex:none;padding:14px 24px}.open .bnr{height:224px;flex-direction:column;align-items:flex-start;justify-content:flex-end;gap:8px}.open .bnr>div{padding:0}.nr span{white-space:nowrap}.two .st{margin-top:auto}.tab{height:36px;padding:0 16px;display:flex;align-items:center;font-weight:500;color:#6a6a6a;border-radius:99px}.tab.on{color:#222;background:#fdecf0;box-shadow:0 1px 8px rgba(0,0,0,.07)}
.b{height:44px}.bar{margin:0 -32px -24px;background:#fff;padding:16px 32px}
table{width:100%;border-collapse:collapse;border-top:1px solid #e6e6e6;border-bottom:1px solid #e6e6e6}th,td{text-align:right;font-weight:400;padding:0 0 0 12px;font-variant-numeric:tabular-nums}th:first-child{padding-left:0}thead tr{height:40px;border-bottom:1px solid #ddd}
.pn .cd{border:0;box-shadow:0 1px 8px rgba(0,0,0,.07)}.dls{padding:16px;gap:12px}.dl{flex:1;justify-content:center;gap:10px;background:#fff;padding:16px 20px}.dl.on{background:#fdecf0}.dl.on .tg{background:#fff}.tg{height:26px;padding:0 12px;border-radius:99px;background:#fdecf0;color:#c01240;font-size:12px;font-weight:600;display:flex;align-items:center}.lk{font-weight:600;text-decoration:underline;text-underline-offset:3px}
.pv{width:1440px;height:900px;display:flex;background:#525659}.pvs{flex:1;display:grid;place-items:center}.a4{width:600px;height:848px;background:#fff;padding:48px 44px;display:flex;flex-direction:column;gap:28px}
.pvp{width:380px;background:#fff;padding:28px 28px 24px;display:flex;flex-direction:column;gap:20px}`;

export default {
  ...shared,
  base: shared.base + css,
  title: 'Supplier portal: what arrived (18.5), PO-7',
  note: 'Comes from Home, Purchase orders (Open) and Money owed (PO-7). Goes to Print or save as PDF, All purchase orders, delivery GRN-3, Home, the company menu, Log out.',
  variants: [
    { name: 'A: tabs for deliveries, one card for each product', html: screenA },
    { name: 'A opens: Print or save as PDF', html: printed },
    { name: 'B: the paper, with deliveries as cards beside it', html: screenB('GRN-4') },
    { name: 'B opens: "Show" on the first delivery, GRN-3', html: screenB('GRN-3') },
  ],
};
