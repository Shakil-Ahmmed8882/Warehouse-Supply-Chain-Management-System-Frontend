// Reorder planner (12.6). Records: mock-data/api/reorder-suggestions.json (first 20 of 98 lines; the
// lines to order come first, so there are two). The records carry no buying price.
import { btn, css, data, dim, done, icon, key, mk, n, pack, pill, row, screen, shared, split, truck, win } from './stock-batch-kit.mjs';

const all = data('reorder-suggestions');
const order = all.filter((i) => i.orderNow);
const fine = all.filter((i) => !i.orderNow);
const [toast, book] = order;
const name = (i) => i.product.name;
const cartons = (i) => i.suggestedQuantity / i.cartonSize;
const total = order.reduce((a, i) => a + i.suggestedQuantity, 0);
const pieces = (i) => `${n(i.suggestedQuantity)} pieces`;

const carton = (i, w = 34) => `<span style="width:${w}px;height:${w}px;border-radius:6px;background:#c98a4b;display:grid;place-items:center;flex:none"><span style="background:#fff;border-radius:4px;display:grid;place-items:center;width:${w - 10}px;height:${w - 10}px">${pack(key(name(i)), w - 14)}</span></span>`;
const cartonStack = (i, size = 26, cols = 7) => `<div style="display:grid;grid-template-columns:repeat(${Math.min(cols, cartons(i))},${size}px);gap:4px">${Array.from({ length: cartons(i) }, () => carton(i, size)).join('')}</div>`;
const stepper = (i) => `<div style="display:flex;align-items:center;gap:6px"><span class="b" style="width:34px;height:34px;padding:0">&minus;</span><span class="b num" style="width:96px;height:34px;padding:0">${cartons(i)} cartons</span><span class="b" style="width:34px;height:34px;padding:0">+</span></div>`;
const check = `<span style="width:22px;height:22px;border-radius:6px;background:#ff385c;color:#fff;display:grid;place-items:center">${icon.tick(15)}</span>`;
const filters = `<div style="display:flex;gap:10px"><span class="inp">All warehouses</span><span class="inp">All statuses</span></div>`;

/* ---------- A: days left as bars ---------- */
const DAYS = 40;
const pct = (d) => `${(Math.min(d, DAYS) / DAYS) * 100}%`;
const COLS = '22px 36px 210px 1fr 250px';
const scale = `<div style="display:grid;grid-template-columns:${COLS};gap:14px;padding:0 12px"><span></span><span></span><span class="cs mu">Product, sold a day</span><div style="position:relative;height:18px">${[0, 10, 20, 30, 40].map((d) => `<span class="cs mu" style="position:absolute;left:${pct(d)};transform:translateX(${d === 0 ? '0' : d === 40 ? '-100%' : '-50%'});white-space:nowrap">${d === 0 ? 'Today' : d === 40 ? '40 days' : d}</span>`).join('')}</div><span class="cs mu" style="text-align:right">To order</span></div>`;
const barRow = (i, h) => `<div style="display:grid;grid-template-columns:${COLS};gap:14px;align-items:center;padding:0 12px;height:${h}px;border-radius:12px;${i.orderNow ? 'background:#fdecf0' : ''}">
<span>${i.orderNow ? check : ''}</span>${mk(name(i), 36)}<div style="min-width:0"><p style="font-weight:600;font-size:13px;white-space:nowrap">${name(i)}</p><p class="cs mu">${i.averageDailySales} a day, ${i.warehouse.name}</p></div>
<div style="position:relative;height:22px"><span style="position:absolute;left:0;right:0;top:7px;height:8px;border-radius:9px;background:${i.orderNow ? '#fff' : '#f2f2f2'}"></span><span style="position:absolute;left:0;width:${pct(i.daysLeft)};top:5px;height:12px;border-radius:9px;background:${i.orderNow ? '#ff385c' : '#c1c1c1'}"></span>
<span style="position:absolute;left:${pct(i.leadTimeDays)};top:-6px;transform:translateX(-50%)">${truck(30, { a: '#ff385c', b: '#222', wheel: '#222' })}</span><span class="cs" style="position:absolute;left:calc(${pct(Math.max(i.daysLeft, i.leadTimeDays))} + ${i.leadTimeDays > i.daysLeft - 2 ? 20 : 8}px);top:2px;font-weight:600;white-space:nowrap;${i.daysLeft > 34 ? 'display:none' : ''}">${i.daysLeft} days</span></div>
<div style="display:flex;justify-content:flex-end;align-items:center;gap:10px">${i.orderNow ? `${stepper(i)}<b class="num" style="width:54px;text-align:right">${n(i.suggestedQuantity)}</b>` : '<span class="mu">Enough</span>'}</div></div>`;
const legend = `<div class="sep" style="display:flex;gap:24px;padding:10px 12px 0;margin-top:auto;align-items:center"><span class="cs mu">Bar: days the stock lasts</span><span class="cs mu" style="display:flex;gap:6px;align-items:center">${truck(26, { a: '#ff385c', b: '#222', wheel: '#222' })}A new delivery would arrive</span><span class="cs mu">Order when the days left are the delivery days plus 7, or fewer</span></div>`;
const pageA = screen({
  active: 'Reorder planner',
  title: 'Reorder planner',
  line: 'From the last 30 days of sales. It never orders by itself.',
  actions: filters + btn('Make 2 purchase orders', 'p'),
  body: `<section class="card" style="flex:1;padding:16px;gap:4px">${scale}${order.map((i) => barRow(i, 62)).join('')}${fine.slice(0, 10).map((i) => barRow(i, 50)).join('')}<p class="cs mu" style="padding:0 12px">Showing 12 of 98 lines.</p>${legend}</section>`,
});

const draftLine = (i) => `<div class="ch" style="padding:14px 16px">${mk(name(i))}<div style="flex:1;min-width:0"><p style="font-weight:600">${i.supplier.name}</p><p class="cs mu">${name(i)}, arrives in ${i.leadTimeDays} days</p></div><p style="text-align:right"><b class="num" style="font-size:18px">${cartons(i)}</b> <span class="cs mu">cartons</span><br><span class="cs mu">${pieces(i)}</span></p></div>`;
const bannerA = (label, big, of) => `<div class="bn"><div class="bnr"><div style="padding-bottom:14px"><p class="lb">${label}</p><p class="nr"><b>${big}</b><span>${of}</span></p></div><div style="display:flex;gap:14px;align-items:flex-end">${truck(150, { a: '#fff', b: '#222', wheel: '#222' })}<div class="tile" style="display:flex;gap:4px;margin-bottom:8px">${order.map((i) => carton(i, 34) + carton(i, 34)).join('')}</div></div></div><div class="road"></div></div>`;
const askA = dim(pageA, win({ title: 'Make 2 purchase orders?', line: 'One draft for each supplier, for Dhaka', banner: bannerA('To order', n(total), 'pieces'),
  body: `${order.map(draftLine).join('')}<p class="mu">Each draft still goes through approval, like any purchase order.</p>`, foot: btn('Cancel') + btn('Make 2 drafts', 'p') }));
const madeLine = (i) => `<div class="ch" style="padding:14px 16px;text-align:left">${mk(name(i))}<div style="flex:1"><p style="font-weight:600">${i.supplier.name}</p><p class="cs mu">${name(i)}, ${pieces(i)}</p></div>${btn('Open draft')}</div>`;
const madeA = dim(pageA, win({ title: 'Drafts made', line: 'Nothing is sent to a supplier yet', banner: bannerA('Saved as drafts', 2, 'purchase orders'),
  body: `${done('2 drafts are saved', 'Open each one and send it for approval.')}${order.map(madeLine).join('')}`, foot: btn('Close', 'p') }));

/* ---------- B: one card for each thing to order, with the sum ---------- */
const sumLine = (k, v, strong) => `<div style="display:flex;justify-content:space-between;${strong ? 'font-weight:600' : ''}"><span class="${strong ? '' : 'mu'}">${k}</span><span class="num">${v}</span></div>`;
const sums = (i) => `<div style="display:flex;flex-direction:column;gap:5px">${sumLine('30 days of sales', n(Math.round(i.averageDailySales * 30)))}${sumLine(`Sales in the ${i.leadTimeDays} delivery days`, `+ ${Math.round(i.averageDailySales * i.leadTimeDays)}`)}${sumLine('Stock you can sell', `− ${i.available}`)}${sumLine('Already ordered', `− ${i.onOrder}`)}<div class="sep" style="padding-top:6px">${sumLine(`In cartons of ${i.cartonSize}`, pieces(i), 1)}</div></div>`;
const orderCard = (i, first) => `<section class="card" style="padding:0;gap:0;overflow:hidden"><div style="background:#ff385c;color:#fff;height:132px;display:flex;justify-content:space-between;align-items:flex-end;padding:0 20px"><div style="padding-bottom:14px"><p style="font-weight:500">Runs out in</p><p style="font-size:44px;font-weight:600;line-height:1.15">${i.daysLeft} <span style="font-size:16px">days</span></p><p class="cs" style="white-space:nowrap">Delivery takes ${i.leadTimeDays} days</p></div><div style="display:flex;gap:10px;align-items:flex-end">${truck(80, { a: '#fff', b: '#222', wheel: '#222' })}<div class="tile" style="margin-bottom:6px;padding:8px">${cartonStack(i, 24, 5)}</div></div></div><div class="road"></div>
<div style="padding:16px 20px;display:flex;flex-direction:column;gap:14px;flex:1"><div style="display:flex;gap:12px;align-items:center">${mk(name(i))}<div><h3>${name(i)}</h3><p class="cs mu">${i.supplier.name}, ${i.warehouse.name}</p></div></div>${sums(i)}
<div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto">${stepper(i)}${btn('Make the draft', first ? 'p' : '')}</div></div></section>`;
const fineRow = (i) => `<div style="display:flex;align-items:center;gap:10px;height:42px">${mk(name(i), 32)}<div style="flex:1;min-width:0"><p style="font-size:13px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${name(i)}</p><p class="cs mu">${i.warehouse.name}</p></div>${pill(`${i.daysLeft} days`, 'grey')}</div>`;
const pageB = screen({
  active: 'Reorder planner',
  title: 'Reorder planner',
  line: 'From the last 30 days of sales. It never orders by itself.',
  actions: filters,
  body: `<div style="display:grid;grid-template-columns:1fr 1fr 300px;gap:16px;flex:1;min-height:0">${orderCard(toast, 1)}${orderCard(book)}<section class="card" style="padding:16px;gap:4px;overflow:hidden"><h3>Enough stock</h3><p class="cs mu">Soonest to run out first</p>${fine.slice(0, 14).map(fineRow).join('')}<p class="cs mu" style="margin-top:auto">Showing 14 of the other 96 lines.</p></section></div>`,
});
const left = (i, label, big, of) => `<div><p style="font-weight:500">${label}</p><p style="font-size:48px;font-weight:600;line-height:1.15">${big}</p><p>${of}</p></div><div style="display:flex;flex-direction:column;align-items:center;gap:14px"><div class="tile">${cartonStack(i, 36, 5)}</div>${truck(230, { a: '#fff', b: '#222', wheel: '#222' })}</div>`;
const fact = (k, v) => `<div style="display:flex;justify-content:space-between;gap:12px"><span class="mu">${k}</span><b>${v}</b></div>`;
const askB = dim(pageB, split({ left: left(toast, 'To order', cartons(toast), `cartons of ${toast.cartonSize}`), title: `Order from ${toast.supplier.name}?`, line: name(toast), height: 500,
  body: `<div style="display:flex;justify-content:space-between;align-items:center"><span class="mu">How many</span>${stepper(toast)}</div>${fact('Pieces', n(toast.suggestedQuantity))}${fact('Deliver to', toast.warehouse.name)}${fact('Usually arrives in', `${toast.leadTimeDays} days`)}<p class="mu sep" style="padding-top:12px">This makes a draft. It still goes through approval.</p>`, foot: btn('Cancel') + btn('Make the draft', 'p') }));
const madeB = dim(pageB, split({ left: left(toast, 'In the draft', n(toast.suggestedQuantity), 'pieces'), title: 'Draft saved', line: `${toast.supplier.name}, ${name(toast)}`, height: 500,
  body: `<div style="margin:auto 0">${done('The draft is ready', 'Open it and send it for approval.')}</div>`, foot: btn('Close') + btn('Open draft', 'p') }));

export default {
  ...shared,
  base: css,
  title: 'Reorder planner (12.6)',
  note: 'Sample records: no backend yet. Comes from the menu, Buying, Reorder planner. A: untick a row or change its cartons, then Make 2 purchase orders asks once and saves one draft for each supplier; Open draft goes to that purchase order. B: each card shows how the number was worked out and makes its own draft. Both filters narrow the lines.',
  variants: [
    { name: 'A: days left as bars', html: pageA },
    { name: 'A opens: Make 2 purchase orders, the question', html: askA },
    { name: 'A: the result', html: madeA },
    { name: 'B: a card for each thing to order, with the sum', html: pageB },
    { name: 'B opens: Make the draft, the question', html: askB },
    { name: 'B: the result', html: madeB },
  ],
};
