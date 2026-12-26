// Screen 10.2, New purchase order ("shop from the supplier"), in two arrangements. Controls follow
// OrderForm.tsx, ProductShelf.tsx, OrderBasket.tsx and SupplierDrawer.tsx. Records are from
// po-flow-data.json; the filled order is what PO-5 holds (Fresh Foods, 440 pieces, BDT 10,720).
import { P } from './app-dash-kit.mjs';
import { page, pageCss } from './page-kit.mjs';
import { btn, icon, pack, rack, shared, whiteTruck } from './receive-window-kit.mjs';

// Names, kinds and colours as lib/packArt gives them.
Object.assign(P.mango, { c: '#d6457a', s: '#fde9ef' });
P.water = { name: 'Mineral water 500 ml', kind: 'bottle', c: '#a32638', s: '#f9e8ea' };
P.biscuit = { name: 'Butter biscuit 200 g', kind: 'pouch', c: '#a8672b', s: '#f7ede3' };

const s = (d, z = 16) => `<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const ic = {
  search: s('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4'),
  down: s('M6 9l6 6 6-6'),
  cal: s('M4 6h16v15H4zM4 10h16M8 3v4M16 3v4'),
  trash: s('M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6'),
  back: s('M15 6l-6 6 6 6', 14),
};

const items = [
  { k: 'mango', price: '18', free: 306, carton: 24, cartons: 10, pieces: 240, total: 'BDT 4,320' },
  { k: 'biscuit', price: '32', free: 200, carton: 20, cartons: 10, pieces: 200, total: 'BDT 6,400' },
  { k: 'water', price: '11', free: 384, carton: 24 },
];
const [mango, biscuit, water] = items;
const added = [mango, biscuit];
const load = ['mango', 'mango', 'mango', 'mango', 'mango', 'biscuit', 'biscuit', 'biscuit', 'biscuit', 'biscuit'];

/* ---------- small parts ---------- */
const search = (w) => `<span class="in mu" style="width:${w}px">${ic.search}Search</span>`;
const field = (label, value, w, end = '', quiet = false) => `<label class="lf" style="width:${w}px"><span>${label}</span><i class="in${quiet ? ' mu' : ''}"><em>${value}</em>${end}</i></label>`;
const stepper = (n, w = 190) => `<div class="stp" style="width:${w}px"><span>−</span><b>${n}</b><span>+</span></div>`;
const unit = '<div class="seg"><span>Pieces</span><span class="on">Cartons</span></div>';
const avatar = (t, k, z = 44) => `<span class="av" style="width:${z}px;height:${z}px;background:${k[1]};color:${k[0]}">${t}</span>`;
const sky = ['#2b8fc0', '#e6f5fc'];
const brown = ['#a8672b', '#f7ede3'];
const who = `<div class="rw" style="gap:12px;min-width:0">${avatar('FF', sky)}<div><h2 class="t22">Fresh Foods</h2><p class="mu">01800001001, delivers in 3 days</p></div></div>`;
const where = `${field('Deliver to', 'Dhaka Main (DHK)', 224, ic.down)}${field('Wanted by', '30 Dec 2026', 170, ic.cal)}<span class="b sm" style="align-self:flex-end;margin-bottom:2px">Change supplier</span>`;
const saves = `${btn('Save draft', 'sm')}${btn('Save and continue', 'sm p')}`;
const crumb = `<span class="crumb">${ic.back}Purchase orders</span>`;

/* ---------- version A: the supplier's shelf beside the order ---------- */
const stand = (k, sizes) => `<div class="stand">${sizes.map((z) => pack(k, z)).join('')}</div><i></i>`;
const shelf = (k) => `<div class="shelf" style="background:${P[k].s}">${stand(k, [52, 52, 52, 52])}${stand(k, [52, 82, 52])}</div>`;
const card = (p) => `<article class="pr${p.cartons ? ' on' : ''}">${shelf(p.k)}
<div class="prb"><div><h3>${P[p.k].name}</h3><p class="cs mu">BDT ${p.price} each</p></div>
<p class="free"><b>${p.free}</b> free in Dhaka Main</p>
<div class="act">${p.cartons
  ? `${stepper(p.cartons, '100%')}${unit}<p class="cs mu" style="text-align:center">${p.pieces} pieces, ${p.carton} in a carton</p>`
  : `<span class="b sm wide">${icon.plus(16)}Add</span>`}</div></div></article>`;

const basketLine = (p) => `<div class="bl"><div class="rw" style="gap:10px"><span class="mk" style="width:40px;height:40px;background:${P[p.k].s}">${pack(p.k, 26)}</span><h3 style="flex:1">${P[p.k].name}</h3><b class="num">${p.total}</b><span class="ib">${ic.trash}</span></div>
<div class="two" style="gap:10px">${field('Cartons', p.cartons, 154)}${field('Price each', p.price, 154, '<small>BDT</small>')}</div></div>`;

const order = `<aside class="pn od"><div class="bn"><div class="bnr" style="height:128px;padding:0 20px"><div style="align-self:center"><p class="lb">Your order</p><p class="nr"><b style="font-size:34px">BDT 10,720</b></p><p class="cs">2 products, 440 pieces</p></div></div>
<div class="trk">${whiteTruck(128)}</div><div class="road"></div></div>
<div class="odl">${added.map(basketLine).join('')}
<label class="lf" style="margin-top:auto;padding-bottom:18px"><span>Note to the supplier <em>(optional)</em></span><i class="ta mu">For example, deliver before noon</i></label></div></aside>`;

const boardA = {
  active: 'Purchase orders',
  title: 'New purchase order',
  line: crumb,
  actions: saves,
  body: `<section class="pn sup">${who}<div class="rw" style="gap:12px">${where}</div></section>
<div class="splitA"><section class="pn shop"><header class="rw sb"><h2 class="t18">What Fresh Foods sells to you</h2>${search(220)}</header><div class="grid">${items.map(card).join('')}</div></section>${order}</div>`,
};
const screenA = page(boardA);

/* ---------- version B: one order sheet, one row for each product ---------- */
const cols = '<div class="hr"><span>What Fresh Foods sells to you</span><span>Free in Dhaka Main</span><span>Price each</span><span>How many</span><span style="text-align:right">Amount</span><span></span></div>';
const row = (p) => `<div class="lr${p.cartons ? ' on' : ''}">
<div class="rw" style="gap:14px;min-width:0"><span class="mk" style="width:60px;height:60px;background:${P[p.k].s}">${pack(p.k, 42)}</span><div><h3>${P[p.k].name}</h3><p class="cs mu">${p.carton} in a carton</p></div></div>
<p><b class="f20">${p.free}</b> <span class="cs mu">pieces</span></p>
${p.cartons
  ? `<i class="in" style="width:120px"><em>${p.price}</em><small>BDT</small></i>
<div class="col" style="gap:6px;align-items:center;width:210px">${stepper(p.cartons, 210)}<div class="rw" style="gap:8px">${unit}<span class="cs mu">${p.pieces} pieces</span></div></div>
<p class="f20" style="text-align:right">${p.total}</p><span class="ib">${ic.trash}</span>`
  : `<p class="num">BDT ${p.price}</p><span class="b sm" style="width:210px">${icon.plus(16)}Add</span><span></span><span></span>`}</div>`;

const bannerB = `<section class="pn" style="overflow:hidden;flex:none"><div class="bn"><div class="bnr" style="height:128px;padding:0 28px">
<div class="rw" style="gap:56px;align-self:center"><div><p class="lb">Order total</p><p class="nr"><b>BDT 10,720</b></p></div><div><p class="lb">Ordering</p><p class="nr"><b>440</b><span>pieces</span></p></div></div>
<div class="art" style="gap:28px">${whiteTruck(150)}<div class="box" style="margin-bottom:6px">${load.map((k) => pack(k, 22)).join('')}</div><div style="background:#fff;border-radius:10px 10px 0 0;padding:4px 8px 0">${rack([['mango', 'mango', null, 'biscuit'], ['water', 'water', 'biscuit', null]], 24, true)}</div></div></div><div class="road"></div></div></section>`;

const screenB = page({
  active: 'Purchase orders',
  title: 'New purchase order',
  line: crumb,
  body: `${bannerB}<section class="pn sheet"><header class="shh">${who}<div class="rw" style="gap:12px">${where}</div></header>
<div class="sbar">${search(260)}</div>${cols}${items.map(row).join('')}
<div class="noteb"><label class="lf" style="width:520px"><span>Note to the supplier <em>(optional)</em></span><i class="in mu">For example, deliver before noon</i></label></div>
<footer class="ft">${btn('Save draft')}${btn('Save and continue', 'p')}</footer></section>`,
});

/* ---------- the supplier drawer ---------- */
const suppliers = [
  ['FF', sky, 'Fresh Foods', '01800001001'],
  ['GG', brown, 'Golden Grain Mills', '01800001003'],
  ['MH', brown, 'Meghna Home Care', '01800001006'],
];
const drawer = (line, chosen) => `<div class="dim"></div><aside class="dr"><header class="drh"><h2 class="t22">Choose a supplier</h2><p class="mu">${line}</p><span class="cl">${icon.x(16)}</span></header>
<div class="drb"><span class="in mu">${ic.search}Search a supplier</span>
${suppliers.map(([t, k, n, ph]) => `<div class="sr${n === chosen ? ' on' : ''}">${avatar(t, k)}<div style="flex:1"><h3>${n}</h3><p class="cs mu">${ph}</p></div>${n === chosen ? `<span style="color:#c01240">${icon.tick(20)}</span>` : ''}</div>`).join('')}</div></aside>`;

const openA = page({ ...boardA, overlay: drawer('Another supplier starts an empty order', 'Fresh Foods') });

const openB = page({
  active: 'Purchase orders',
  title: 'New purchase order',
  line: crumb,
  body: `<section class="pn empty"><div class="bn" style="align-self:stretch"><div class="bnr" style="height:190px;justify-content:flex-start;padding:0 120px;gap:40px">${whiteTruck(240)}<div style="background:#fff;border-radius:10px 10px 0 0;padding:8px 12px 0;align-self:flex-end">${rack([[null, null, null, null], [null, null, null, null]], 30, true)}</div></div><div class="road"></div></div>
<h2 class="t22" style="margin-top:36px">Who do you order from?</h2><p class="mu">Choose a supplier to see what they sell to you.</p><span class="b p" style="margin:18px 0 40px">Choose a supplier</span></section>`,
  overlay: drawer('Who sells the goods?', ''),
});

/* ---------- css ---------- */
const sh = '0 1px 8px rgba(0,0,0,.07)';
const css = `${pageCss}
.t22{font-size:22px;font-weight:600;line-height:1.25;letter-spacing:-.2px;margin:0}.t18{font-size:18px;font-weight:600;margin:0}h3{font-size:15px;font-weight:600;margin:0}
.pn{background:#fff;border-radius:14px;min-width:0;box-shadow:0 1px 6px rgba(0,0,0,.06)}
.b{height:44px;font-size:15px;padding:0 22px}.b.sm{height:40px;font-size:14px;padding:0 18px}.b.wide{width:100%}
.crumb{display:flex;align-items:center;gap:4px}
.in{height:40px;border:1px solid #c1c1c1;border-radius:99px;display:flex;align-items:center;gap:8px;padding:0 16px;font-size:14px;background:#fff;white-space:nowrap;color:#222;flex:none}
.in em{flex:1;overflow:hidden}.in.mu{color:#6a6a6a}.in small{font-size:12px;color:#6a6a6a}
.lf{display:flex;flex-direction:column;gap:4px;min-width:0}.lf>span{font-size:12px;font-weight:600}.lf>span em{font-weight:400;color:#6a6a6a}
.ta{height:58px;border:1px solid #c1c1c1;border-radius:14px;padding:10px 14px;font-size:14px}
.av{border-radius:99px;display:grid;place-items:center;font-weight:600;font-size:14px;flex:none}
.sup{display:flex;align-items:center;justify-content:space-between;padding:10px 20px 12px;flex:none}
.splitA{display:grid;grid-template-columns:1fr 372px;gap:16px;flex:1;min-height:0}
.shop{padding:16px;display:flex;flex-direction:column;gap:14px;min-height:0}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;flex:1;min-height:0}
.pr{border-radius:14px;box-shadow:${sh};overflow:hidden;display:flex;flex-direction:column;background:#fff}.pr.on{background:#fdecf0}
.shelf{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:flex-end;padding:0 14px 20px}
.stand{display:flex;justify-content:center;align-items:flex-end;gap:2px}.shelf i{height:7px;border-radius:3px;background:#fff;display:block;flex:none}.shelf i+.stand{margin-top:28px}
.prb{flex:none;height:292px;display:flex;flex-direction:column;gap:14px;padding:16px 14px}.free{font-size:13px;color:#6a6a6a}.free b{font-size:28px;font-weight:600;color:#222;margin-right:4px}
.act{margin-top:auto;display:flex;flex-direction:column;gap:10px}
.stp{height:44px;border:1px solid #c1c1c1;border-radius:99px;background:#fff;display:grid;grid-template-columns:44px 1fr 44px;align-items:center;text-align:center;overflow:hidden}
.stp b{font-size:18px;font-weight:600;border-left:1px solid #e6e6e6;border-right:1px solid #e6e6e6;line-height:42px}.stp span{font-size:20px}
.seg{display:flex;justify-content:center;align-self:center;background:#f2f2f2;border-radius:99px;padding:3px;font-size:12px;font-weight:500}.seg span{padding:4px 14px;border-radius:99px}.seg .on{background:#fff;box-shadow:${sh}}
.od{display:flex;flex-direction:column;overflow:hidden;min-height:0}
.od .bn{position:relative}.trk{position:absolute;right:14px;bottom:16px}
.box{display:grid;grid-template-columns:repeat(5,auto);gap:5px;background:#fff;border-radius:8px;padding:7px}
.odl{flex:1;min-height:0;display:flex;flex-direction:column;padding:0 16px}
.bl{display:flex;flex-direction:column;gap:10px;padding:16px 0;border-bottom:1px solid #ebebeb}.bl h3{font-size:14px}
.mk{border-radius:10px;display:grid;place-items:center;flex:none}.ib{color:#6a6a6a;width:32px;height:32px;display:grid;place-items:center;flex:none}
.sheet{flex:1;min-height:0;display:flex;flex-direction:column;overflow:hidden}
.shh{display:flex;align-items:center;justify-content:space-between;padding:10px 24px 12px;border-bottom:1px solid #ebebeb}
.sbar{display:flex;justify-content:flex-end;padding:10px 24px 0}
.hr,.lr{display:grid;grid-template-columns:1fr 150px 130px 210px 130px 32px;gap:20px;align-items:center;padding:0 16px;margin:0 8px}
.hr{font-size:12px;font-weight:600;color:#6a6a6a;height:30px}
.lr{height:96px;border-radius:12px;margin-bottom:4px}.lr.on{background:#fdecf0}.f20{font-size:20px;font-weight:600;font-variant-numeric:tabular-nums}
.noteb{padding:8px 24px 0;margin-top:auto;padding-bottom:12px}
.sheet .ft{padding:14px 24px;border-top:1px solid #ebebeb}
.dim{position:absolute;inset:0;background:rgba(0,0,0,.5)}
.dr{position:absolute;right:0;top:0;bottom:0;width:480px;background:#fff;border-radius:20px 0 0 20px;display:flex;flex-direction:column}
.drh{position:relative;padding:20px 64px 16px 24px;border-bottom:1px solid #ebebeb}.drh .cl{top:20px;border-width:1px}
.drb{padding:20px 24px;display:flex;flex-direction:column;gap:12px}
.sr{display:flex;align-items:center;gap:14px;padding:16px;border-radius:14px;box-shadow:${sh}}.sr.on{background:#fdecf0}
.empty{display:flex;flex-direction:column;align-items:center;overflow:hidden;gap:4px}
`;

const noteA = 'A: the supplier\'s shelf on the left, the order with its truck on the right. Comes from "New order" on Purchase orders. "Purchase orders" goes back there. Save draft saves and opens the order page. Save and continue saves and opens the order page with the send window. Change supplier opens the drawer; another supplier empties the order. Add puts one carton in the order; − below one, or the bin, takes it out.';
const noteB = 'B: one order sheet, each product is a row and the row is the order line. Same controls and places as A, buttons at the foot of the sheet. Without a supplier the drawer opens first; closed, the page asks "Who do you order from?".';

export default {
  ...shared,
  section: 'po-new',
  title: 'Screen 10.2: New purchase order, version A and version B',
  note: 'From "New order" on Purchase orders. Save draft opens the order page; Save and continue opens it with the send window. Change supplier opens the drawer.',
  variants: [
    { name: 'A. Supplier shelf beside your order', note: noteA, css, html: screenA },
    { name: 'A. Change supplier opens the drawer', note: noteA, css, html: openA },
    { name: 'B. One order sheet, a row per product', note: noteB, css, html: screenB },
    { name: 'B. Start: choose a supplier first', note: noteB, css, html: openB },
  ],
};
