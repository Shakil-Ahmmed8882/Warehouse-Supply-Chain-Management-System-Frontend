// 14.1 Invoices. A: the paper wall under "Invoices by day". B: the money to collect, then the list by day.
// Records: assets/shops-money-data.json (owner: invoices, one by one, and sales orders). Today is 27 December.
import fs from 'node:fs';
import { page } from './page-kit.mjs';
import { pack, shared, whiteTruck } from './receive-window-kit.mjs';
import { shopFront, soCss } from './so-order-kit.mjs';
import { count, kindOf, money } from './po-order-kit.mjs';

const data = JSON.parse(fs.readFileSync(new URL('../assets/shops-money-data.json', import.meta.url), 'utf8'));
const orders = data['owner GET /sales-orders?limit=50'];
const invoices = data['owner GET /invoices?limit=50'].map((row) => {
  const invoice = data[`owner GET /invoices/${row.id}`];
  const order = orders.find((o) => o.id === row.salesOrder.id);
  const delivered = order.status === 'DELIVERED';
  const paid = Number(order.amountPaid);
  const total = Number(row.totalAmount);
  const state = order.paymentStatus === 'PAID' ? 'Paid'
    : !delivered ? (order.status === 'OUT_FOR_DELIVERY' ? 'On the way' : 'Not delivered')
      : order.paymentStatus === 'PARTLY_PAID' ? 'Partly paid' : 'To pay';
  return { ...invoice, no: row.invoiceNumber, shop: row.shopName, so: order.soNumber, paid, total, delivered, state, open: total - paid };
});
const sum = (rows, key) => rows.reduce((a, r) => a + r[key], 0);
const all = sum(invoices, 'total');
const paid = sum(invoices, 'paid');
const toCollect = sum(invoices.filter((r) => r.delivered), 'open');
const onTheirWay = sum(invoices.filter((r) => !r.delivered), 'open');
const deliveredTotal = sum(invoices.filter((r) => r.delivered), 'total');

const tone = { Paid: 'ok', 'Partly paid': 'wn', 'To pay': 'wn', 'On the way': 'grey', 'Not delivered': 'grey' };
const stamp = (r) => `<span class="stamp ${tone[r.state]}">${r.state}</span>`;
const search = `<span class="search">Invoice, order or shop</span>`;
const chips = (on = 'All') => `<div class="chips">${[['All', 5], ['Not delivered', 3], ['To pay', 1], ['Late', 0], ['Paid', 1]].map(([t, n]) => `<span class="chip${t === on ? ' on' : ''}">${t}<b>${n}</b></span>`).join('')}</div>`;
const view = (body) => page({ active: 'Invoices', title: 'Invoices', line: 'City Traders, Sunday 27 December', body });

/* =============== A: chart, then the paper wall =============== */
const days = Array.from({ length: 12 }, (_, i) => 16 + i);
const H = 120;
const column = (d) => {
  const has = d === 26;
  return `<div class="day${has ? ' has' : ''}"><div class="plot">${has ? `<span class="tip">${money(all)}</span><i style="height:${Math.round(((all - paid) / all) * H)}px;background:#ffb3c0;border-radius:6px 6px 0 0"></i><i style="height:${Math.round((paid / all) * H)}px;background:#2f8a53"></i>` : ''}</div><span>${d === 27 ? 'Today' : `${d} Dec`}</span></div>`;
};
const figure = (label, value, cls = '') => `<div class="fig"><span class="mu">${label}</span><b class="num ${cls}">${money(value)}</b></div>`;
const chart = `<section class="po-card chart"><div style="min-width:0"><div class="rw sb"><div><h3>Invoices by day</h3><p class="cs mu">Tap a day to see its invoices</p></div>
<div class="rw cs mu" style="gap:16px"><span class="key"><i style="background:#2f8a53"></i>Paid ${money(paid)}</span><span class="key"><i style="background:#ffb3c0"></i>Still to pay ${money(all - paid)}</span></div></div>
<div class="days">${days.map(column).join('')}</div></div>
<div class="figs">${figure('To collect now', toCollect, 'pink')}${figure('On orders not delivered yet', onTheirWay)}${figure('Invoiced in 12 days', all)}</div></section>`;

const paper = (r) => `<article class="paper"><header class="rw sb"><span class="rw" style="gap:8px"><span class="co">CT</span><b class="f6">${r.no}</b></span><span class="cs mu">${r.so}</span></header>
<div><p class="f6">${r.shop}</p><p class="cs mu">26 December, ${r.lineCount === 1 ? '1 product' : `${r.lineCount} products`}</p></div>
<div class="plines">${r.items.map((item) => `<div class="rw" style="gap:8px">${pack(kindOf(item), 28)}<span class="col" style="flex:1"><span class="cs">${item.productName}</span><span class="cs mu num">${count(item.quantity)} pieces</span></span></div>`).join('')}</div>
<div class="st-row">${stamp(r)}</div>
<footer class="col" style="gap:6px"><div class="meter"><i style="width:${Math.round((r.paid / r.total) * 100)}%"></i></div>
<div class="rw sb" style="align-items:baseline;gap:6px"><span class="cs mu">${r.state === 'Paid' ? 'Total' : 'To pay'}</span><b class="num amt">${money(r.state === 'Paid' ? r.total : r.open)}</b></div>
<p class="cs mu">${r.state === 'Partly paid' ? `of ${money(r.total)}, by 10 January` : r.state === 'Paid' ? 'Paid in cash' : 'Pay day set at delivery'}</p></footer></article>`;
const wallCard = (chosen, inner) => `<section class="po-card" style="flex:1"><div class="bar">${chips(chosen)}${search}</div>${inner}</section>`;
const wall = view(`${chart}${wallCard('All', `<div class="wall">${invoices.map(paper).join('')}</div>`)}`);

const blank = `<div style="width:112px;height:144px;border-radius:10px;background:#fff;box-shadow:0 2px 12px rgba(0,0,0,.09);padding:16px;display:flex;flex-direction:column;gap:12px"><i style="height:10px;width:60%;border-radius:5px;background:#fdecf0"></i>${[80, 64, 72].map((w) => `<i style="height:8px;width:${w}%;border-radius:4px;background:#f2f2f2"></i>`).join('')}</div>`;
const nothing = (title, line, action = '') => `<div class="empty">${blank}<div><p class="f6">${title}</p><p class="mu">${line}</p></div>${action}</div>`;
const lateEmpty = view(`${chart}${wallCard('Late', nothing('No late invoices', 'The first day to pay is Sunday 10 January.', '<span class="b">Show all invoices</span>'))}`);

/* =============== B: the money first, then the list by day =============== */
const hero = `<section class="po-card"><div class="bn"><div class="bnr" style="height:132px"><div style="padding-bottom:16px"><p class="lb">Still to collect from delivered orders</p><p class="nr"><b>${money(toCollect)}</b><span>of ${money(deliveredTotal)}</span></p></div>
<div class="art" style="gap:18px">${whiteTruck(132)}${shopFront(104, { goods: ['biscuit', 'rice', 'water'] })}</div></div><div class="road"></div></div></section>`;
const row = (r) => `<div class="row"><span class="leaf"><i></i><i></i><i></i></span><div><p class="f6">${r.no}</p><p class="cs mu">${r.so}</p></div>
<div><p class="f6">${r.shop}</p><p class="cs mu">${r.state === 'Partly paid' ? 'Pay by 10 January' : r.state === 'Paid' ? 'Paid in cash' : 'Pay day set at delivery'}</p></div>
<div class="rw" style="gap:6px">${r.items.map((item) => `<span class="mk" style="width:38px;height:38px;background:#f7f7f7">${pack(kindOf(item), 28)}</span>`).join('')}<span class="cs mu num" style="margin-left:6px">${count(r.items.reduce((a, i) => a + i.quantity, 0))} pieces</span></div>
<div>${stamp(r)}</div>
<div class="col" style="gap:6px;text-align:right"><b class="num amt">${money(r.state === 'Paid' ? r.total : r.open)}</b><div class="meter"><i style="width:${Math.round((r.paid / r.total) * 100)}%"></i></div><span class="cs mu">${r.state === 'Paid' ? 'paid in full' : r.paid ? `open of ${money(r.total)}` : 'open, nothing paid'}</span></div></div>`;
const list = view(`${hero}<section class="po-card" style="flex:1"><div class="bar">${chips()}${search}</div>
<div class="dayhead"><b class="f6">Saturday 26 December</b><span class="mu">5 invoices, ${money(all)}</span></div>${invoices.map(row).join('')}</section>`);
const emptyHero = `<section class="po-card"><div class="bn"><div class="bnr" style="height:132px"><div style="padding-bottom:16px"><p class="lb">Still to collect from delivered orders</p><p class="nr"><b>BDT 0</b></p></div>
<div class="art" style="gap:18px">${whiteTruck(132)}${shopFront(104)}</div></div><div class="road"></div></div></section>`;
const listEmpty = view(`${emptyHero}<section class="po-card" style="flex:1">${nothing('No invoices yet', 'The first one comes when an order is packed.')}</section>`);

const css = `${soCss}
.bar{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 20px;border-bottom:1px solid #ebebeb}
.chips{display:flex;gap:8px}.chip{height:36px;padding:0 14px;border-radius:99px;background:#f7f7f7;display:flex;align-items:center;gap:8px;font-weight:500}.chip b{font-weight:600;color:#6a6a6a}.chip.on{background:#fdecf0;color:#c01240}.chip.on b{color:#c01240}
.search{height:40px;width:300px;border:1px solid #c1c1c1;border-radius:99px;display:flex;align-items:center;padding:0 18px;color:#929292}
.chart{display:grid;grid-template-columns:1fr 248px;gap:28px;padding:18px 24px}
.days{display:grid;grid-template-columns:repeat(12,1fr);margin-top:8px}.day{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:12px;color:#6a6a6a;border-radius:10px;padding-bottom:4px}.day.has{color:#222;font-weight:600}
.plot{height:146px;width:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;border-bottom:1px solid #ebebeb}.plot i{width:36px;display:block}.tip{font-size:12px;font-weight:600;margin-bottom:4px;white-space:nowrap}
.key{display:flex;align-items:center;gap:6px}.key i{width:10px;height:10px;border-radius:3px}
.figs{display:flex;flex-direction:column;justify-content:center;border-left:1px solid #ebebeb;padding-left:24px}.fig{display:flex;flex-direction:column;padding:8px 0}.fig+.fig{border-top:1px solid #ebebeb}.fig b{font-size:22px;font-weight:600}.pink{color:#c01240}
.wall{display:grid;grid-template-columns:repeat(5,1fr);gap:14px;padding:18px 20px;flex:1;min-height:0}
.paper{border-radius:10px;background:#fff;box-shadow:0 2px 12px rgba(0,0,0,.09);padding:16px;display:flex;flex-direction:column;gap:12px;min-width:0}
.paper header{border-bottom:1px solid #ebebeb;padding-bottom:10px}.co{width:28px;height:28px;border-radius:8px;background:#fdecf0;color:#c01240;display:grid;place-items:center;font:600 11px Roboto}
.plines{display:flex;flex-direction:column;gap:10px;flex:1}.plines .cs{white-space:nowrap}.st-row{display:flex;justify-content:flex-end}
.stamp{display:inline-flex;align-items:center;height:28px;padding:0 12px;border-radius:8px;font-weight:600;font-size:13px;white-space:nowrap}.stamp.ok{background:#e9f6ed;color:#067647}.stamp.wn{background:#fff3dc;color:#8a4b00}.stamp.grey{background:#f2f2f2;color:#6a6a6a}
.paper .stamp{transform:rotate(-7deg);text-transform:uppercase;font-size:12px}
.meter{height:6px;border-radius:3px;background:#f2f2f2;overflow:hidden}.meter i{display:block;height:6px;background:#2f8a53}
.amt{font-size:20px;font-weight:600;white-space:nowrap}
.empty{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;text-align:center}
.dayhead{display:flex;align-items:baseline;gap:12px;padding:12px 20px 4px}
.row{display:grid;grid-template-columns:34px 84px 210px 1fr 130px 180px;gap:16px;align-items:center;padding:0 20px;height:96px}.row+.row{border-top:1px solid #f0f0f0}
.leaf{width:34px;height:44px;border-radius:6px;box-shadow:0 1px 8px rgba(0,0,0,.12);padding:8px 6px;display:flex;flex-direction:column;gap:5px}.leaf i{height:4px;border-radius:2px;background:#f2f2f2}.leaf i:first-child{background:#ffc2cd;width:60%}
`;

const from = 'Comes from: the sidebar, "Invoices" (owner and manager; staff see only their own).';
const open = 'An invoice opens 14.2. Chips and search filter the list.';
const f = (name, note, html) => ({ name, note, css, html });
export default {
  ...shared,
  section: 'invoices',
  title: '14.1 Invoices. A: the paper wall under "Invoices by day". B: the money to collect, then the list by day',
  note: `${from} A (01, 02): pressing a day in the chart shows only that day's papers; pressing a paper opens 14.2; chips and search filter; more papers load while scrolling. B (03, 04): pressing a row opens 14.2; chips and search filter; days are headings, newest first. Stamps, state chips and paid parts need API-14-1.`,
  variants: [
    f('A: the paper wall', `${from} ${open} A day in the chart filters the papers.`, wall),
    f('A: nothing late (chip "Late")', '"Show all invoices" goes back to All.', lateEmpty),
    f('B: money first, list by day', `${from} ${open}`, list),
    f('B: a company with no invoice yet', 'Nothing to press. The first invoice comes when an order is packed.', listEmpty),
  ],
};
