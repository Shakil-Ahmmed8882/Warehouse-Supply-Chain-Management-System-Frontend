// 12.1 Inventory, two versions. Controls follow InventorySection.tsx (search, warehouse, needs attention)
// and screens/12-stock-batches-and-reorder.md (list and detail, chips, Movements, Order more).
import { pageCss } from './page-kit.mjs';
import { banner, house } from './receive-window-kit.mjs';
import * as k from './stock-inv-kit.mjs';
const { S, stock, n } = k;

const count = [['All', 6], ['Low', 2], ['Expires soon', 3]];
const low = (r) => r.isLow || r.onHand === 0;
const orderWord = (r) => `Order ${r.name.replace(/ \d.*$/, '').split(' ').pop().toLowerCase()}`;

/* ---------- A: list beside one product ---------- */
const row = (r, on) => `<div class="irow${on ? ' on' : ''}">${k.tile(r.k, 40)}<div style="flex:1;min-width:0"><p class="f1">${r.name}</p><div class="rw" style="gap:5px;height:22px"><span class="cs mu">${r.sku}</span>${r.onHand === 0 ? k.tag('None left', 'am') : r.isLow ? k.tag('Low', 'am') : ''}${r.isExpiringSoon && !r.isLow ? k.tag(`Expires ${k.short(r.nextExpiryDate)}`, 'am') : ''}</div></div><div style="text-align:right"><p class="t16 num">${n(r.available)}</p><p class="cs mu">free</p></div></div>`;
const place = (r, p) => {
  const onShelf = p.shelf.type === 'SHELF';
  const free = onShelf ? p.onHand - p.reserved : 0;
  return `<tr><td><b>${onShelf ? p.shelf.code : p.shelf.type === 'RECEIVING' ? 'Receiving area' : `Quarantine ${p.shelf.code}`}</b></td><td>${p.batch.batchNumber}</td><td>${k.day(p.batch.expiryDate)}</td><td class="r">${n(p.onHand)}</td><td class="r">${n(p.reserved)}</td><td class="r"><b>${n(free)}</b></td></tr>`;
};
const art = (r) => r.places.map((p) => (p.shelf.type === 'SHELF'
  ? `<div class="onw" style="width:220px;margin-bottom:6px">${k.shelf(r.k, p.onHand, { per: p.onHand > 200 ? 40 : 10, size: 26, max: 7, code: p.shelf.code, right: `${n(p.onHand)} pieces` })}</div>`
  : p.shelf.type === 'RECEIVING'
    ? `<div class="onw" style="width:180px;margin-bottom:6px">${k.pallet(r.k, p.onHand, { size: 22 })}<p class="cs" style="text-align:center">Receiving, ${n(p.onHand)}</p></div>`
    : `<div class="onw" style="width:130px;margin-bottom:6px;text-align:center"><div class="rw" style="justify-content:center;gap:3px;height:34px">${k.pack(r.k, 24).repeat(3)}</div><p class="cs">Quarantine, ${n(p.onHand)}</p></div>`)).join('');

const detail = (r) => `<section class="pn det">
<header class="dh"><div class="rw" style="gap:14px">${k.tile(r.k, 48)}<div><h2 class="t22">${r.name}</h2><p class="mu">${r.sku}, ${r.category}, ${r.carton} in a carton</p></div></div><div class="rw" style="gap:6px">${k.statusTags(r)}</div></header>
<div class="hero in">${banner({ label: 'Free to sell', big: n(r.available), of: `of ${n(r.onHand)} pieces`, art: art(r) })}</div>
<div class="split4">${k.kinds.map(([f, t, c]) => `<div><p class="cs mu rw" style="gap:6px"><i class="dot" style="background:${c}"></i>${t}</p><p class="big">${n(r[f])}</p></div>`).join('')}</div>
<div style="padding:0 24px">${k.bar(r)}</div>
<div style="padding:16px 24px 0;flex:1"><table class="t"><tr><th>Where it sits</th><th>Batch</th><th>Expires</th><th class="r">On hand</th><th class="r">Held</th><th class="r">Free</th></tr>${r.places.map((p) => place(r, p)).join('')}</table></div>
<div style="padding:0 32px 14px"><p class="cs mu" style="padding-bottom:4px">Last changes</p>${k.moves.filter((m) => m.product.sku === r.sku).slice(0, 3).map((m) => `<div class="rw sb mv"><p>${m.movementType === 'DISPATCH' ? `Out for ${m.referenceNumber} from ${m.shelf.code}` : m.movementType === 'RECEIVE' ? `Received on ${m.referenceNumber}` : `Put away, ${m.quantityDelta > 0 ? `onto ${m.shelf.code}` : 'out of the receiving area'}`}</p><p class="mu">${k.short(m.createdAt)}, ${m.createdBy.name}</p><b class="num" style="width:56px;text-align:right">${m.quantityDelta > 0 ? '+' : ''}${n(m.quantityDelta)}</b></div>`).join('')}</div>
<div class="facts"><div><p class="cs mu">Order again at</p><p class="f1">${n(r.reorder)} pieces</p></div><div><p class="cs mu">Main supplier</p><p class="f1">${r.supplier}</p></div><div><p class="cs mu">Warehouse</p><p class="f1">Dhaka Main</p></div></div>
<footer class="ft">${k.btn(`${k.ic.swap}Movements`)}${k.btn('See it on the shelves')}${k.btn(orderWord(r), low(r) ? 'p' : '')}</footer></section>`;

const top = { active: 'Inventory', title: 'Inventory', line: 'City Traders, 6 products', actions: k.select('Dhaka Main') };
const screenA = (chosen) => k.screen({ ...top, body: `<div class="isplit"><section class="pn ilist">${k.search('Search by name or SKU')}${k.chips(count)}<div class="col" style="gap:4px">${stock.map((r) => row(r, r.k === chosen)).join('')}</div></section>${detail(S[chosen])}</div>` });

/* ---------- B: every product on one board, a drawer for one ---------- */
const total = (f) => stock.reduce((sum, r) => sum + r[f], 0);
const stat = (t, v) => `<div><p class="cs">${t}</p><p class="big">${n(v)}</p></div>`;
const hero = `<div class="hero">${banner({ label: 'Free to sell in Dhaka Main', big: n(total('available')), of: `of ${n(total('onHand'))} pieces`, art: `<div class="rw" style="gap:40px;align-self:center;margin-right:30px">${stat('Held for orders', total('reserved'))}${stat('Waiting for a shelf', total('waiting'))}${stat('Quarantine', total('quarantined'))}</div>${house([['rice', 'flour', 'water', 'mango'], ['water', 'biscuit', 'mango', 'flour']])}` })}</div>`;
const card = (r) => `<div class="pc${r.onHand === 0 ? ' out' : ''}">
<div class="rw sb"><div class="rw" style="gap:10px;min-width:0">${k.tile(r.k, 40)}<div><p class="f1">${r.name}</p><p class="cs mu">${r.sku}</p></div></div><span class="mu">${k.ic.right}</span></div>
<div class="rw sb" style="align-items:flex-end"><p><span class="big">${n(r.available)}</span> <span class="mu">free of ${n(r.onHand)}</span></p><div class="rw" style="gap:5px">${k.statusTags(r)}</div></div>
${r.onHand ? k.shelf(r.k, r.available, { per: 40, size: 28, max: 10, code: `Shelf ${r.places.find((p) => p.shelf.type === 'SHELF').shelf.code}`, right: `${n(r.places.find((p) => p.shelf.type === 'SHELF').onHand)} on it` }) : `<div class="sh"><div class="shp" style="height:36px">${'<span class="hole"></span>'.repeat(8)}</div><div class="shb"><b>Not on a shelf</b><span>Order again at ${r.reorder}</span></div></div>`}
${k.bar(r, 8)}</div>`;
const legend = `<div class="rw" style="gap:16px">${k.kinds.map(([, t, c]) => `<span class="rw cs mu" style="gap:6px"><i class="dot" style="background:${c}"></i>${t}</span>`).join('')}</div>`;
const boardB = { ...top, actions: k.btn(`${k.ic.swap}Movements`), body: `${hero}<section class="pn board"><div class="rw sb"><div class="rw" style="gap:12px">${k.search('Search by name or SKU', '260px')}${k.select('Dhaka Main')}${k.chips(count)}</div>${legend}</div><div class="grid3">${stock.map(card).join('')}</div></section>` };

const f = S.flour;
const drawer = `<div class="dim"></div><aside class="dr">
<header class="drh"><div class="rw" style="gap:14px">${k.tile(f.k, 48)}<div><h2 class="t22">${f.name}</h2><p class="mu">${f.sku}, ${f.category}, ${f.carton} in a carton</p></div></div><span class="cl">${k.ic.x}</span></header>
<div class="hero in">${banner({ label: 'Free to sell', big: n(f.available), of: `of ${n(f.onHand)} pieces`, art: `<div class="onw" style="width:200px;margin-bottom:6px">${k.shelf(f.k, 50, { size: 26, max: 5, code: 'A-01', right: '50 pieces' })}</div>` })}</div>
<div class="drb"><div class="split4" style="padding:0">${k.kinds.map(([x, t]) => `<div><p class="cs mu">${t}</p><p class="big" style="font-size:24px">${n(f[x])}</p></div>`).join('')}</div>${k.bar(f)}
${f.places.map((p) => `<div class="plc"><div><p class="f1">${p.shelf.type === 'SHELF' ? `Shelf ${p.shelf.code}` : 'Receiving area'}</p><p class="cs mu">Batch ${p.batch.batchNumber}, expires ${k.day(p.batch.expiryDate)}</p></div><div style="text-align:right"><p class="t16">${n(p.onHand)}</p><p class="cs mu">${p.shelf.type === 'SHELF' ? `${p.reserved} held` : 'not on a shelf'}</p></div></div>`).join('')}
<div class="plc"><div><p class="cs mu">Order again at</p><p class="f1">${f.reorder} pieces</p></div><div style="text-align:right"><p class="cs mu">Main supplier</p><p class="f1">${f.supplier}</p></div></div></div>
<footer class="ft">${k.btn('Movements')}${k.btn('See it on the shelves')}${k.btn('Order flour', 'p')}</footer></aside>`;

const css = `${pageCss}${k.css}
.f1{font-weight:600;line-height:1.3}
.isplit{display:grid;grid-template-columns:340px 1fr;gap:16px;flex:1;min-height:0}.ilist{padding:14px;display:flex;flex-direction:column;gap:12px}
.irow{display:flex;align-items:center;gap:10px;padding:13px 10px;border-radius:12px}.irow.on{background:#fdecf0}
.mv{font-size:13px;padding:6px 0;border-top:1px solid #ebebeb}.mv p:first-child{flex:1}
.det{display:flex;flex-direction:column;overflow:hidden}.dh{display:flex;justify-content:space-between;align-items:center;padding:14px 24px}
.hero.in{border-radius:0}
.split4{display:grid;grid-template-columns:repeat(4,1fr);padding:14px 24px 10px;gap:12px}
.facts{display:grid;grid-template-columns:repeat(3,1fr);padding:12px 32px;border-top:1px solid #ebebeb}
.det .ft,.dr .ft{padding:14px 24px}
.board{flex:1;min-height:0;padding:14px;display:flex;flex-direction:column;gap:14px}
.grid3{flex:1;min-height:0;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:1fr 1fr;gap:14px}
.pc{border-radius:14px;box-shadow:0 1px 8px rgba(0,0,0,.08);padding:16px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;min-width:0}.pc.out{background:#fff9ee}
.hole{width:28px;height:28px;border:1px dashed #c1c1c1;border-radius:6px}
.dim{position:absolute;inset:0;background:rgba(0,0,0,.5)}
.dr{position:absolute;right:0;top:0;bottom:0;width:560px;background:#fff;border-radius:20px 0 0 20px;display:flex;flex-direction:column;overflow:hidden}
.drh{display:flex;justify-content:space-between;align-items:center;padding:18px 24px}.drh .cl{position:static}
.drb{flex:1;padding:16px 24px;display:flex;flex-direction:column;gap:12px}
.plc{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:10px 16px;border-radius:14px;box-shadow:0 1px 8px rgba(0,0,0,.07)}
`;
const noteA = 'A: from Inventory in the sidebar. A row shows that product on the right. Movements opens Stock movements for it, See it on the shelves opens screen 12.2, Order flour opens a new purchase order (owner and manager). Search, chips and warehouse filter the list.';
const noteB = 'B: same entry. A card opens a side drawer; close or Escape returns to the board. The drawer buttons lead to the same three places. Movements at the top opens the whole ledger.';
export default k.spec('inventory', '12.1 Inventory: version A and version B', 'From Inventory in the sidebar. A: a row shows the product beside the list. B: a card opens a side drawer. Both lead to Stock movements, screen 12.2 and a new purchase order.', [
  { name: 'A. List beside one product (wheat flour: low, expires soon)', note: noteA, css, html: screenA('flour') },
  { name: 'A. Press Mango juice: the same page, with quarantine', note: noteA, css, html: screenA('mango') },
  { name: 'B. Every product on one board, its shelf drawn', note: noteB, css, html: k.screen(boardB) },
  { name: 'B. Press Wheat flour: side drawer', note: noteB, css, html: k.screen({ ...boardB, overlay: drawer }) },
]);
