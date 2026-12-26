// 12.3 Stock movements, two versions. Controls follow StockMovementsSection.tsx (search, warehouse, type,
// Download CSV, load more) and screens/12-stock-batches-and-reorder.md (from and to).
import { pageCss } from './page-kit.mjs';
import { banner, house, whiteTruck } from './receive-window-kit.mjs';
import * as k from './stock-inv-kit.mjs';
const { S, stock, moves, n } = k;

// The two ledger rows of one putaway (same movementGroupId) are one move.
const routes = moves.filter((m) => !(m.movementType === 'PUTAWAY' && m.quantityDelta < 0)).map((m) => {
  const size = Math.abs(m.quantityDelta);
  const place = (s) => (s.type === 'RECEIVING' ? ['Receiving area', ''] : s.type === 'QUARANTINE' ? ['Quarantine', s.code] : [`Shelf ${s.code}`, '']);
  const spot = place(m.shelf);
  if (m.movementType === 'DISPATCH') return { m, size, kind: 'out', word: 'Out for delivery', from: spot, to: [m.referenceNumber, 'Sales order'], link: 'to' };
  if (m.movementType === 'RECEIVE') return { m, size, kind: 'in', word: 'Received', from: [m.referenceNumber, 'Goods receipt'], to: spot };
  return { m, size, kind: 'move', word: 'Put away', from: ['Receiving area', ''], to: spot };
});
const sum = (kind) => routes.filter((r) => r.kind === kind).reduce((t, r) => t + r.size, 0);
const entries = (list) => list.reduce((t, r) => t + (r.kind === 'move' ? 2 : 1), 0);
const top = (active = 'Stock movements') => ({ active, title: 'Stock movements', line: 'Every change, never edited or deleted', actions: k.btn(`${k.ic.get}Download CSV`) });

/* ---------- A: from and to ---------- */
const flow = `<div class="hero">${banner({ label: 'Left for shops on 26 December', big: n(sum('out')), of: 'pieces', art: `<div class="rw" style="gap:22px;align-self:flex-end"><div class="step"><p class="cs">Received</p><p class="big">${n(sum('in'))}</p></div><span style="margin-bottom:22px">${k.ic.arrow}</span><div class="step"><p class="cs">Put on shelves</p><p class="big">${n(sum('move'))}</p></div><span style="margin-bottom:22px">${k.ic.arrow}</span>${house([['rice', 'flour', 'water', 'mango'], ['water', 'biscuit', 'mango', 'flour']])}${whiteTruck(132)}</div>` })}</div>`;
const end = ([a, b], link) => `<div class="end"><p class="f1${link ? ' ln' : ''}">${a}</p><p class="cs mu">${b}</p></div>`;
const route = (r) => `<div class="rt"><p class="cs mu num">${k.short(r.m.createdAt)}<br>${k.time(r.m.createdAt)}</p>
<div class="rw" style="gap:10px;min-width:0">${k.tile(k.keyOf(r.m.product.name), 36)}<div style="min-width:0"><p class="f1">${r.m.product.name}</p><p class="cs mu">Batch ${r.m.batch.batchNumber}</p></div></div>
${end(r.from)}<div class="go ${r.kind}"><span>${r.word}, <b>${n(r.size)}</b></span><i></i></div>${end(r.to, r.link)}<p class="cs">${r.m.createdBy.name}</p></div>`;
const tableA = (list, type, foot) => `<section class="pn led"><div class="rw" style="gap:12px;padding:12px 18px">${k.search('Product, shelf or reference', '320px')}${k.select('All warehouses')}${k.select(type)}</div>
<div class="rt hd"><p>When</p><p>Product</p><p>From</p><p style="text-align:center">Pieces</p><p>To</p><p>By</p></div>${list.map(route).join('')}<div class="more">${foot}</div></section>`;
const firstA = routes.slice(0, 9);
const outs = routes.filter((r) => r.kind === 'out');
const screenA = k.screen({ ...top(), body: `${flow}${tableA(firstA, 'All types', `<p class="cs mu">${entries(firstA)} of ${moves.length} entries</p>${k.btn('Show older', 'sm')}`)}` });
const screenA2 = k.screen({ ...top(), body: `${flow}${tableA(outs, 'Out for delivery', `<p class="cs mu">That is every one: ${outs.length} entries</p>${k.btn('Clear filters', 'sm')}`)}` });

/* ---------- B: one product's story with the count after each step ---------- */
const picks = (on) => `<section class="pn pl2">${k.search('Product, shelf or reference')}${k.select('All types')}<div class="col" style="gap:4px">${stock.map((r) => { return `<div class="irow${r.k === on ? ' on' : ''}">${k.tile(r.k, 40)}<div style="flex:1;min-width:0"><p class="f1">${r.name}</p><p class="cs mu">${r.sku}</p></div><p class="t16 num">${n(r.onHand)}</p></div>`; }).join('')}</div></section>`;

// Stock on hand after each move, walked forward from nothing (the ledger starts at the first receipt).
const story = (r) => {
  let have = 0;
  return routes.filter((x) => x.m.product.sku === r.sku).reverse().map((x) => {
    have += x.kind === 'in' ? x.size : x.kind === 'out' ? -x.size : 0;
    return { ...x, have };
  }).reverse();
};
const sign = { in: '+', out: '-', move: '' };
const step = (x) => `<div class="tl2"><p class="cs mu num">${k.short(x.m.createdAt)}<br>${k.time(x.m.createdAt)}</p><i class="${x.kind}"></i><div style="min-width:0"><p class="f1">${x.word}</p><p class="cs mu">${x.from[0]} to ${x.link ? `<span class="ln">${x.to[0]}</span>` : [x.to[0], x.to[1]].join(' ').trim()}, batch ${x.m.batch.batchNumber}, ${x.m.createdBy.name}</p></div><p class="amt ${x.kind}">${sign[x.kind]}${n(x.size)}</p><p class="t16 num" style="text-align:right">${n(x.have)}</p></div>`;
const art = (r, list) => {
  const got = list.filter((x) => x.kind === 'in').reduce((t, x) => t + x.size, 0);
  const gone = list.filter((x) => x.kind === 'out').reduce((t, x) => t + x.size, 0);
  return `<div class="rw" style="gap:36px;align-self:center"><div><p class="cs">Came in</p><p class="big">${n(got)}</p></div><div><p class="cs">Went out</p><p class="big">${n(gone)}</p></div></div><div class="onw" style="width:210px;margin-bottom:6px">${k.shelf(r.k, r.onHand, { per: r.onHand > 200 ? 50 : 20, size: 26, max: 7, code: r.places.find((p) => p.shelf.type === 'SHELF').shelf.code, right: `${n(r.places.find((p) => p.shelf.type === 'SHELF').onHand)} now` })}</div>${gone ? whiteTruck(132) : ''}`;
};
const one = (r) => {
  if (!r.onHand) return `<section class="pn run"><header class="rw" style="gap:14px;padding:16px 22px">${k.tile(r.k, 48)}<div><h2 class="t22">${r.name}</h2><p class="mu">${r.sku}</p></div></header><div class="empty"><div class="rw" style="gap:8px">${'<span class="hole"></span>'.repeat(5)}</div><p class="t16">Nothing moved yet</p><p class="mu">Its first receipt will show here.</p></div></section>`;
  const list = story(r);
  return `<section class="pn run"><header class="rw sb" style="padding:14px 22px"><div class="rw" style="gap:14px">${k.tile(r.k, 48)}<div><h2 class="t22">${r.name}</h2><p class="mu">${r.sku}, Dhaka Main</p></div></div>${k.btn('See it on the shelves')}</header>
<div class="hero in">${banner({ label: 'On hand now', big: n(r.onHand), of: 'pieces', art: art(r, list) })}</div>
<div class="tl2 hd"><p>When</p><i></i><p>What happened</p><p style="text-align:right">Pieces</p><p style="text-align:right">On hand after</p></div>
<div style="flex:1">${list.map(step).join('')}</div>
<div class="more"><p class="cs mu">That is every movement</p></div></section>`;
};
const screenB = (key) => k.screen({ ...top(), actions: `${k.select('All warehouses')}${top().actions}`, body: `<div class="bsplit">${picks(key)}${one(S[key])}</div>` });

const css = `${pageCss}${k.css}
.f1{font-weight:600;line-height:1.3}.ln{color:#c01240}
.step{margin-bottom:8px}
.led{flex:1;min-height:0;display:flex;flex-direction:column;overflow:hidden}
.rt{display:grid;grid-template-columns:62px 230px 128px 1fr 128px 100px;gap:14px;align-items:center;padding:0 18px;height:52px;flex:none;border-top:1px solid #ebebeb}
.rt.hd{height:30px;font-size:12px;color:#6a6a6a}.rt .f1{font-size:13px}.rt .cs{font-size:12px}
.go{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:12px}.go i{position:relative;width:100%;height:2px;background:currentColor;border-radius:2px}.go i::after{content:'';position:absolute;right:0;top:-4px;border-left:8px solid currentColor;border-top:5px solid transparent;border-bottom:5px solid transparent}.go b{font-size:14px;font-weight:600}
.go.in{color:#067647}.go.move{color:#2d5fa8}.go.out{color:#8a4b00}
.more{margin-top:auto;display:flex;justify-content:flex-end;align-items:center;gap:14px;padding:10px 18px;border-top:1px solid #ebebeb;min-height:54px}
.bsplit{display:grid;grid-template-columns:300px 1fr;gap:16px;flex:1;min-height:0}.pl2{padding:14px;display:flex;flex-direction:column;gap:12px}.pl2 .sel{justify-content:space-between}
.irow{display:flex;align-items:center;gap:10px;padding:11px 10px;border-radius:12px}.irow.on{background:#fdecf0}
.run{display:flex;flex-direction:column;overflow:hidden;min-height:0}.hero.in{border-radius:0}.run .hero .bnr{height:108px}
.tl2{display:grid;grid-template-columns:62px 14px 1fr 80px 100px;gap:14px;align-items:center;padding:0 22px;height:64px;border-bottom:1px solid #ebebeb}
.tl2.hd{height:34px;font-size:12px;color:#6a6a6a}.tl2 i{width:12px;height:12px;border-radius:6px}.tl2 i.in{background:#12a05c}.tl2 i.move{background:#2d5fa8}.tl2 i.out{background:#f59e0b}
.amt{text-align:right;font-weight:600}.amt.in{color:#067647}.amt.out{color:#8a4b00}.amt.move{color:#2d5fa8}
.empty{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;border-top:1px solid #ebebeb}.hole{width:36px;height:36px;border:1px dashed #c1c1c1;border-radius:8px}
`;
const noteA = 'A: from Stock movements in the sidebar, or Movements in Inventory (search already filled). A sales order number opens that order; goods receipts have no page. Search, warehouse and type filter the rows, Show older loads more, Download CSV saves the rows shown.';
const noteB = 'B: same entry. A product on the left shows its own ledger with the stock after each step. See it on the shelves opens screen 12.2, a sales order number opens the order.';
export default k.spec('movements', '12.3 Stock movements: version A and version B', 'From the sidebar or Inventory. A: every move from one place to another. B: one product at a time with the stock after each step. A sales order number opens the order.', [
  { name: 'A. From and to, newest first', note: noteA, css, html: screenA },
  { name: 'A. Type set to Out for delivery', note: noteA, css, html: screenA2 },
  { name: 'B. One product and its running stock', note: noteB, css, html: screenB('mango') },
  { name: 'B. Press Dish soap: nothing moved yet', note: noteB, css, html: screenB('soap') },
]);
