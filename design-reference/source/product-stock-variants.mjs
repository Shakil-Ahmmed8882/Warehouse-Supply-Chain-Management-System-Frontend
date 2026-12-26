// 12.2 Stock of one product by shelf and batch, two versions. Screen: screens/12-stock-batches-and-reorder.md;
// pick order as getPickOrder in inventory-calc.ts (soonest expiry first). Rack A as on the locked put-shelf drawing.
import { pageCss } from './page-kit.mjs';
import { banner } from './receive-window-kit.mjs';
import * as k from './stock-inv-kit.mjs';
const { S, n } = k;

const movesOf = (r) => k.moves.filter((m) => m.product.sku === r.sku);
const onShelf = (r) => r.places.find((p) => p.shelf.type === 'SHELF');
const waiting = (r) => r.places.find((p) => p.shelf.type === 'RECEIVING');
const held = (r) => r.places.find((p) => p.shelf.type === 'QUARANTINE');
const top = (r, extra = '') => ({ active: 'Inventory', title: r.name, line: `Inventory, ${r.sku}, Dhaka Main`, actions: `${k.btn(`${k.ic.back}Inventory`)}${k.btn(`${k.ic.swap}Movements`)}${extra}` });
const figures = (r) => `<div class="rw" style="gap:40px;align-self:center">${[['Held for orders', r.reserved], ['Waiting for a shelf', r.waiting], ['Quarantine', r.quarantined]].map(([t, v]) => `<div><p class="cs">${t}</p><p class="big">${n(v)}</p></div>`).join('')}</div>`;
const hero = (r) => `<div class="hero">${banner({ label: 'Free to sell', big: n(r.available), of: `of ${n(r.onHand)} pieces`, art: `${figures(r)}<div class="onw" style="margin:0 0 6px;width:200px">${k.shelf(r.k, r.available, { per: r.available > 100 ? 50 : 8, size: 26, max: 6, code: 'Free', right: `${n(r.available)} pieces` })}</div>` })}</div>`;

/* ---------- A: the rack and a side panel ---------- */
const level = (code, r, pick) => {
  const mine = onShelf(r).shelf.code === code;
  return `<div class="lv${mine && pick === 'shelf' ? ' pick' : ''}">${mine ? k.shelf(r.k, onShelf(r).onHand, { per: onShelf(r).onHand > 200 ? 30 : 5, size: 30, max: 12, code, right: `${n(onShelf(r).onHand)} pieces`, on: true }) : `<div class="sh"><div class="shp" style="height:38px"></div><div class="shb"><b>${code}</b><span></span></div></div>`}</div>`;
};
const rack = (r, codes, name, pick) => `<div class="col" style="gap:8px;flex:1"><p class="f1">${name}</p><div class="rack">${codes.map((c) => level(c, r, pick)).join('')}</div></div>`;
const zone = (title, p, r, on) => `<div class="zone${on ? ' on' : ''}"><div class="rw sb"><p class="f1">${title}</p><p class="cs mu">${p ? `${n(p.onHand)} pieces` : 'Nothing here'}</p></div>
<div class="zin">${!p ? '<span class="hole"></span><span class="hole"></span><span class="hole"></span>' : p.shelf.type === 'RECEIVING' ? `<div style="width:220px">${k.pallet(r.k, p.onHand, { size: 28 })}</div>` : `<div class="rw" style="gap:6px">${k.pack(r.k, 30).repeat(Math.min(6, p.onHand))}</div>`}</div></div>`;
const fact = (t, v) => `<div class="fr"><span class="mu">${t}</span><b>${v}</b></div>`;
const panel = (r, p, place, foot) => {
  const moved = movesOf(r).find((m) => m.shelf.code === p.shelf.code && m.quantityDelta > 0);
  const shelfed = p.shelf.type === 'SHELF';
  return `<section class="pn side"><header><p class="cs mu">${place}</p><p class="code">${shelfed ? p.shelf.code : 'Receiving area'}</p></header>
<div class="col" style="padding:0 20px">${fact('On hand', n(p.onHand))}${fact('Held for orders', n(p.reserved))}${fact('Free to sell', shelfed ? n(p.onHand - p.reserved) : 'Not on a shelf yet')}${fact('Batch', p.batch.batchNumber)}${fact('Expires', `${k.day(p.batch.expiryDate)}, ${k.daysLeft(p.batch.expiryDate)} days`)}${fact(shelfed ? 'Put here' : 'Received', `${moved.createdBy.name}, ${k.short(moved.createdAt)}`)}${moved.referenceNumber ? fact('Came on', moved.referenceNumber) : ''}</div>
<footer class="ft" style="margin-top:auto">${foot}</footer></section>`;
};
const plan = (r, codes, rackName, pick) => `<section class="pn plan"><div class="rw sb"><h2 class="t16">Where it is in Dhaka Main</h2><span class="rw cs mu" style="gap:6px"><i class="dot" style="background:#ff385c"></i>Holds this product. Other shelves are left blank</span></div>
<div class="floor">${rack(r, codes, rackName, pick)}<div class="col" style="width:300px;gap:14px">${zone('Receiving area', waiting(r), r, pick === 'rcv')}${zone(held(r) ? `Quarantine ${held(r).shelf.code}` : 'Quarantine', held(r), r)}</div></div></section>`;
const screenA = (r, codes, rackName, pick) => {
  const chosen = pick === 'rcv' ? waiting(r) : onShelf(r);
  const foot = pick === 'rcv' ? k.btn('Go to Put on a shelf', 'p') : k.btn('Movements of this product');
  return k.screen({ ...top(r), body: `${hero(r)}<div class="asplit">${plan(r, codes, rackName, pick)}${panel(r, chosen, pick === 'rcv' ? 'Not on a shelf yet' : `Zone ${chosen.shelf.code[0]}, rack ${chosen.shelf.code[0]}`, foot)}</div>` });
};

/* ---------- B: batch by batch, the one that leaves first on top ---------- */
const rank = (p) => (p.shelf.type === 'QUARANTINE' ? 1 : 0);
const order = (r) => [...r.places].sort((a, b) => rank(a) - rank(b) || a.batch.expiryDate.localeCompare(b.batch.expiryDate));
const lane = (r, p) => {
  const type = p.shelf.type;
  const word = { SHELF: k.tag('Picked first', 'gr'), RECEIVING: k.tag('Cannot be sold yet', 'am'), QUARANTINE: k.tag('Not for sale', 'am') }[type];
  const picture = type === 'SHELF' ? k.shelf(r.k, p.onHand, { per: p.onHand > 200 ? 30 : 5, size: 30, max: 12, code: `Shelf ${p.shelf.code}`, right: `${n(p.onHand)} on it` })
    : type === 'RECEIVING' ? k.pallet(r.k, p.onHand, { size: 24, cols: 10, max: 10 })
      : k.shelf(r.k, p.onHand, { per: 1, size: 30, code: `Quarantine ${p.shelf.code}`, right: `${n(p.onHand)} in it` });
  const line = type === 'SHELF' ? `${n(p.onHand)} on hand, ${n(p.reserved)} held, ${n(p.onHand - p.reserved)} free` : type === 'RECEIVING' ? `${n(p.onHand)} pieces in the receiving area` : `${n(p.onHand)} pieces kept apart`;
  return `<div class="lane"><div class="when"><p class="cs mu">Expires</p><p class="t22">${k.short(p.batch.expiryDate)}</p><p class="cs mu">${p.batch.expiryDate.slice(0, 4)}, ${k.daysLeft(p.batch.expiryDate)} days left</p></div>
<div class="col" style="flex:1;gap:8px"><div class="rw sb"><p class="f1">Batch ${p.batch.batchNumber}</p>${word}</div>
<div style="height:62px;display:flex;align-items:flex-end"><div style="width:100%">${picture}</div></div>
<div class="rw sb"><p class="cs mu">${line}</p>${type === 'RECEIVING' ? k.btn('Put on a shelf', 'p sm') : ''}</div></div></div>`;
};
const story = (r) => {
  const list = movesOf(r).filter((m) => m.movementType !== 'PUTAWAY' || m.quantityDelta > 0).slice(0, 6);
  const words = (m) => (m.movementType === 'DISPATCH' ? [`Out for ${m.referenceNumber}`, `from ${m.shelf.code}`, '#8a4b00'] : m.movementType === 'RECEIVE' ? [`Received on ${m.referenceNumber}`, m.shelf.type === 'QUARANTINE' ? `into quarantine ${m.shelf.code}` : 'into the receiving area', '#12a05c'] : [`Put on ${m.shelf.code}`, 'from the receiving area', '#2d5fa8']);
  return `<section class="pn story"><h2 class="t16">What happened to it</h2><div class="col">${list.map((m) => { const [a, b, c] = words(m); return `<div class="ev"><i style="background:${c}"></i><div style="flex:1;min-width:0"><p class="f1">${a}</p><p class="cs mu">${b}, batch ${m.batch.batchNumber}</p><p class="cs mu">${k.short(m.createdAt)} ${k.time(m.createdAt)}, ${m.createdBy.name}</p></div><b class="num">${m.movementType === 'PUTAWAY' ? '' : m.quantityDelta > 0 ? '+' : ''}${n(m.quantityDelta)}</b></div>`; }).join('')}</div>
<footer class="ft" style="margin-top:auto;padding:14px 0 0">${k.btn('All its movements')}</footer></section>`;
};
const screenB = (r) => k.screen({ ...top(r), body: `${hero(r)}<div class="bsplit"><section class="pn lanes"><div class="rw sb"><h2 class="t16">By batch, soonest expiry first</h2><p class="cs mu">Dhaka Main</p></div>${order(r).map((p) => lane(r, p)).join('')}</section>${story(r)}</div>` });

const css = `${pageCss}${k.css}
.f1{font-weight:600;line-height:1.3}
.asplit{display:grid;grid-template-columns:1fr 330px;gap:16px;flex:1;min-height:0}
.plan{padding:18px 20px;display:flex;flex-direction:column;gap:14px}.floor{display:flex;gap:28px;flex:1;min-height:0}
.rack{flex:1;display:flex;flex-direction:column-reverse;justify-content:space-around;border-left:4px solid #e6e6e6;border-right:4px solid #e6e6e6;padding:6px 8px}
.lv{border-radius:8px;padding:6px}.lv.pick{background:#fdecf0}
.zone{flex:1;border-radius:14px;box-shadow:0 1px 8px rgba(0,0,0,.08);padding:14px;display:flex;flex-direction:column;gap:8px}.zone.on{background:#fdecf0}.zin{flex:1;display:flex;align-items:center;justify-content:center;gap:6px}
.hole{width:30px;height:30px;border:1px dashed #c1c1c1;border-radius:6px}
.side{display:flex;flex-direction:column;overflow:hidden}.side header{padding:16px 20px 10px}.code{font-size:40px;font-weight:600;line-height:1.15;color:#c01240}.side .code{white-space:nowrap;font-size:32px}
.fr{display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-top:1px solid #ebebeb;font-size:13px}.fr b{font-weight:600;text-align:right}
.side .ft{padding:14px 20px}
.bsplit{display:grid;grid-template-columns:1fr 350px;gap:16px;flex:1;min-height:0}
.lanes{padding:18px 20px;display:flex;flex-direction:column;gap:14px}
.lane{flex:1;display:flex;gap:20px;border-radius:14px;box-shadow:0 1px 8px rgba(0,0,0,.08);padding:16px 20px;align-items:center}.when{width:130px;flex:none}
.story{padding:18px 20px;display:flex;flex-direction:column;gap:10px}.ev{display:flex;gap:10px;padding:9px 0;border-top:1px solid #ebebeb;align-items:flex-start}.ev i{width:10px;height:10px;border-radius:5px;margin-top:5px;flex:none}
`;
const noteA = 'A: from See it on the shelves or a product in Inventory. Press a shelf or an area to read it in the side panel; the receiving area leads to Put on a shelf. Inventory goes back, Movements opens the ledger for this product.';
const noteB = 'B: same entry. One lane for each batch, in the order picking takes them. Put on a shelf opens that page, All its movements opens the ledger for this product.';
export default k.spec('product-stock', '12.2 Stock of one product by shelf and batch: version A and version B', 'From Inventory. A: the rack drawn, press a place to read it beside. B: one lane for each batch, first to leave on top, with what happened. Both lead to Movements and Put on a shelf.', [
  { name: 'A. Wheat flour on rack A, shelf A-01 chosen', note: noteA, css, html: screenA(S.flour, ['A-01', 'A-02', 'A-03', 'A-04'], 'Rack A', 'shelf') },
  { name: 'A. Press the receiving area', note: noteA, css, html: screenA(S.flour, ['A-01', 'A-02', 'A-03', 'A-04'], 'Rack A', 'rcv') },
  { name: 'B. Wheat flour, batch by batch', note: noteB, css, html: screenB(S.flour) },
  { name: 'B. Mango juice: its shelf, and 6 in quarantine', note: noteB, css, html: screenB(S.mango) },
]);
