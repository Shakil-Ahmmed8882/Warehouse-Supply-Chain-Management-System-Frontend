// Screen 1 of the receiving flow, Arrivals, in two arrangements. Fields and actions follow
// ArrivalList.tsx, ArrivalDetail.tsx and CountSheet.tsx. Records are PO-7 and PO-1 of flow-data.json.
// Product codes are the SKUs (no barcode in these records); shelf codes come from app-dash-kit.
import fs from 'node:fs';
import { P } from './app-dash-kit.mjs';
import { page, pageCss } from './page-kit.mjs';
import { btn, icon, mark, pack, shared, whiteTruck, house, truck } from './receive-window-kit.mjs';

// The app's own colour for mango juice (lib/packArt toneOf).
Object.assign(P.mango, { c: '#d6457a', s: '#fde9ef' });

const data = (f) => `data:image/png;base64,${fs.readFileSync(new URL(`../assets/${f}`, import.meta.url)).toString('base64')}`;
const countShot = data('receive-delivery.png');

const orders = [
  {
    po: 'PO-7', who: 'Golden Grain Mills', phone: '01800001003', pieces: 140,
    lines: [
      { k: 'rice', name: 'Miniket rice 5 kg', code: 'RICE-01', n: 40, shelf: 'A-04' },
      { k: 'flour', name: 'Wheat flour 2 kg', code: 'FLOUR-01', n: 100, shelf: 'A-01' },
    ],
  },
  {
    po: 'PO-1', who: 'Fresh Foods', phone: '01800001001', pieces: 6,
    lines: [{ k: 'mango', name: 'Mango juice 250 ml', code: 'MANGO-01', n: 6, shelf: 'B-05' }],
  },
];
const [grain, fresh] = orders;

const s = (d, z = 20) => `<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const ic = {
  box: s('M21 8l-9-5-9 5 9 5zM3 8v8l9 5 9-5V8M12 13v8'),
  cal: s('M4 6h16v15H4zM4 10h16M8 3v4M16 3v4'),
  truck: s('M3 6h11v11H3zM14 9h4l3 4v4h-7M7 19.5a2 2 0 1 0 0-.1M17 19.5a2 2 0 1 0 0-.1'),
  phone: s('M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z', 16),
  search: s('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4', 16),
};

/* ---------- small parts ---------- */
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const today = '<span class="today">Today</span>';
const search = (w = '100%') => `<span class="search" style="width:${w}">${ic.search}Supplier or order number</span>`;
const call = () => `<span class="b sm">${ic.phone}Call</span>`;
const printBtn = () => btn(`${icon.print(18)}Print a count sheet`);
const countBtn = () => btn('Count this delivery', 'p');
const many = (k, n, show, size) => `<div class="packs">${Array.from({ length: Math.min(n, show) }, () => pack(k, size)).join('')}${n > show ? `<span class="more">+${n - show}</span>` : ''}</div>`;
const load = (o, size = 24) => {
  const items = o.lines.length > 1
    ? [...Array(5).fill(o.lines[0].k), ...Array(5).fill(o.lines[1].k)]
    : Array(Math.min(o.pieces, 10)).fill(o.lines[0].k);
  return `<div style="display:grid;grid-template-columns:repeat(${Math.min(items.length, 5)},${size}px);gap:6px;background:#fff;border-radius:8px;padding:8px">${items.map((k) => pack(k, size)).join('')}</div>`;
};
const batchText = (o) => (o.lines.length === 1 ? 'Needed for this product' : `Needed for all ${o.lines.length} products`);
const factsOf = (o) => [
  [ic.box, '0 cartons', `${o.pieces} loose pieces`],
  [ic.cal, 'Batch and expiry', batchText(o)],
  [ic.truck, 'Promised for 27 Dec 2026', 'Part of this order has already come'],
];
const factStrip = (o) => `<div class="facts">${factsOf(o).map(([i, t, x]) => `<div class="fact"><span class="fi">${i}</span><div><p class="f1">${t}</p><p class="cs mu">${x}</p></div></div>`).join('')}</div>`;

/* ---------- version A: list beside one delivery ---------- */
const row = (o, on) => `<div class="row${on ? ' on' : ''}">
<div class="rw sb"><div style="min-width:0"><h3>${o.who}</h3><p class="cs mu">${o.po}, ${plural(o.pieces, 'piece')}</p></div>${today}</div>
<div class="rw" style="gap:10px;align-items:flex-end">${truck(76, { a: '#ff385c', b: '#222', wheel: '#222' })}<div class="rw" style="gap:2px;padding-bottom:3px">${o.lines.map((l) => pack(l.k, 30)).join('')}</div></div></div>`;

const productCard = (l) => `<section class="cd pc">
<div class="rw sb"><div class="rw" style="gap:12px;min-width:0">${mark(l.k, 44)}<div><h3>${l.name}</h3><p class="cs mu">${l.code}</p></div></div></div>
${many(l.k, l.n, 40, 28)}
<div class="keys"><div><p class="cs mu">Cartons</p><p class="k">0</p></div><div><p class="cs mu">Pieces</p><p class="k">${l.n}</p></div><div><p class="cs mu">Shelf</p><p class="k">${l.shelf}</p></div></div></section>`;

const detail = (o) => `<section class="pn det">
<header class="dh"><div style="min-width:0"><h2 class="t22">${o.who}</h2><p class="mu">${o.po}, ${plural(o.lines.length, 'product')}, ${plural(o.pieces, 'piece')}, expected today</p></div>${call()}</header>
<div class="bn"><div class="bnr"><div style="padding-bottom:14px"><p class="lb">Still to come</p><p class="nr"><b>${o.pieces}</b><span>pieces</span></p></div><div class="art" style="gap:14px">${whiteTruck(150)}<div style="margin-bottom:4px">${load(o)}</div></div></div><div class="road"></div></div>
${factStrip(o)}
<div class="cards${o.lines.length === 1 ? ' one' : ''}">${o.lines.map(productCard).join('')}</div>
<footer class="ft">${printBtn()}${countBtn()}</footer></section>`;

const screenA = page({
  active: 'Arrivals',
  title: 'Arrivals',
  line: 'Dhaka Main, Sunday 27 December',
  body: `<div class="split"><section class="pn list">${search()}${row(grain, true)}${row(fresh)}<p class="sum"><span>2 trucks today</span><b>146 pieces</b></p></section>${detail(grain)}</div>`,
});

/* ---------- where the controls lead ---------- */
const tag = (n, t) => `<p class="tag"><b>${n}</b>${t}</p>`;
const shotCount = (w) => {
  const k = w / 922;
  const line = (x) => `<span style="position:absolute;left:${x - 259}px;top:369px;width:396px;height:3px;background:linear-gradient(#fff 1px,#e6e6e6 1px,#e6e6e6 2px,#fff 2px)"></span>`;
  const focused = `<span style="position:absolute;left:482px;top:429px;width:193px;height:55px;background:#fff"><span style="position:absolute;inset:1px 1px 2px;border:1px solid #ddd;border-radius:99px;display:flex;align-items:center;gap:10px;padding-left:20px;font-size:14px">${s('M4 8V5h3M17 5h3v3M20 16v3h-3M7 19H4v-3M9 9v6M12 9v6M15 9v6', 16)}B-O-7-2</span></span>`;
  return `<div class="shot" style="width:${w}px;height:${Math.round(638 * k)}px;border-radius:${Math.round(20 * k)}px;overflow:hidden;background:url(${countShot}) ${-259 * k}px ${-71 * k}px / ${1440 * k}px auto no-repeat"><div style="position:relative;width:922px;height:638px;transform:scale(${k});transform-origin:0 0">${line(302)}${line(742)}${focused}</div></div>`;
};
const sheetCols = ['Product', 'Barcode', 'Cartons', 'Pieces', 'Damaged', 'Batch', 'Expiry'];
const paper = (w) => `<div class="paper" style="width:${w}px"><div class="rw sb" style="align-items:flex-end"><div><p class="t22">Count sheet</p><p class="cs">City Traders, Dhaka Main</p><p class="cs">PO-7 from Golden Grain Mills</p></div></div>
<table><thead><tr>${sheetCols.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${grain.lines.map((l) => `<tr><td style="width:150px">${l.name}</td><td>${l.code}</td>${'<td></td>'.repeat(5)}</tr>`).join('')}</tbody></table>
<p class="cs" style="margin-top:6px">Counted by ______________________ Date ______________</p></div>`;

const openA = `<div class="open">
<div class="note" style="width:688px">${tag(1, 'Press Fresh Foods in the list: its delivery takes this place. Call dials 01800001001.')}${detail(fresh)}</div>
<div class="col" style="flex:1;gap:16px"><div class="note">${tag(2, 'Count this delivery opens screen 2, Count a delivery')}${shotCount(650)}</div><div class="note">${tag(3, 'Print a count sheet opens the print dialog with this paper')}${paper(650)}</div></div></div>`;

/* ---------- version B: one card per truck ---------- */
const bannerB = `<section class="pn" style="overflow:hidden;flex:none"><div class="bn"><div class="bnr" style="height:146px;padding:0 28px">
<div class="rw" style="gap:64px;align-self:center"><div><p class="lb">Expected today</p><p class="nr"><b>2</b><span>trucks</span></p></div><div><p class="lb">Still to come</p><p class="nr"><b>146</b><span>pieces</span></p></div></div>
<div class="art" style="gap:26px">${whiteTruck(132)}${whiteTruck(132)}${house([['rice', 'rice', 'flour', 'flour'], ['mango', 'mango', 'mango', 'mango']])}</div></div><div class="road"></div></div></section>`;

const lineRow = (l) => `<div class="ln">${mark(l.k, 40)}<div style="flex:1;min-width:0"><p class="f1">${l.name}</p><p class="cs mu">Goes to ${l.shelf}</p></div><p class="k">${l.n}</p><span class="cs mu" style="width:40px">pieces</span></div>`;
const truckCard = (o) => `<section class="pn tc">
<header class="rw sb"><div style="min-width:0"><h2 class="t22">${o.who}</h2><p class="mu">${o.po}, ${plural(o.lines.length, 'product')}</p></div>${today}</header>
<div class="bay"><div><p class="cs mu">On this truck</p><p class="big"><b>${o.pieces}</b> pieces</p></div><div class="rw" style="gap:10px;align-items:flex-end">${truck(128, { a: '#ff385c', b: '#222', wheel: '#222' })}<div style="box-shadow:0 1px 8px rgba(0,0,0,.07);border-radius:9px;margin-bottom:2px">${load(o, 22)}</div></div></div>
<div class="lns">${o.lines.map(lineRow).join('')}</div>
<div class="stack">${factsOf(o).map(([i, t, x]) => `<div class="fact"><span class="fi">${i}</span><div><p class="f1">${t}</p><p class="cs mu">${x}</p></div></div>`).join('')}</div>
<footer class="tf">${btn('Open delivery')}${countBtn()}</footer></section>`;

const boardB = {
  active: 'Arrivals',
  title: 'Arrivals',
  line: 'Dhaka Main, Sunday 27 December',
  actions: search('300px'),
  body: `${bannerB}<div class="trucks">${orders.map(truckCard).join('')}</div>`,
};
const screenB = page(boardB);

const drawer = `<div class="dim"></div>
<div class="lead">${tag(2, 'Count this delivery opens screen 2, Count a delivery')}${shotCount(560)}${tag(3, 'Print a count sheet opens the print dialog with this paper')}${paper(560)}</div>
<aside class="dr">
<header class="drh"><div style="min-width:0">${tag(1, 'Open delivery slides in this panel')}<h2 class="t22">${grain.who}</h2><p class="mu">${grain.po}, 2 products, 140 pieces, expected today</p></div><span class="cl">${icon.x(16)}</span></header>
<div class="drb">
<div class="rw sb callrow"><div><p class="f1">${grain.phone}</p><p class="cs mu">Call opens the phone</p></div>${call()}</div>
<div class="stack">${factsOf(grain).map(([i, t, x]) => `<div class="fact"><span class="fi">${i}</span><div><p class="f1">${t}</p><p class="cs mu">${x}</p></div></div>`).join('')}</div>
${grain.lines.map((l) => `<section class="cd" style="gap:10px;padding:14px 16px"><div class="rw" style="gap:12px">${mark(l.k, 40)}<div><h3>${l.name}</h3><p class="cs mu">${l.code}</p></div></div><div class="keys"><div><p class="cs mu">Cartons</p><p class="k">0</p></div><div><p class="cs mu">Pieces</p><p class="k">${l.n}</p></div><div><p class="cs mu">Shelf</p><p class="k">${l.shelf}</p></div></div></section>`).join('')}
</div>
<footer class="ft">${printBtn()}${countBtn()}</footer></aside>`;
const openB = page({ ...boardB, overlay: drawer });

/* ---------- css ---------- */
const css = `${pageCss}
.t22{font-size:22px;font-weight:600;line-height:1.25;letter-spacing:-.2px;margin:0}h3{font-weight:600}
.pn{background:#fff;border:1px solid #ddd;border-radius:14px;min-width:0}
.b{height:44px;font-size:15px;padding:0 22px}.b.sm{height:36px;font-size:14px;padding:0 16px;font-weight:500}
.today{height:26px;padding:0 12px;border-radius:99px;border:1px solid #e6e6e6;display:inline-flex;align-items:center;font-size:12px;font-weight:600;flex:none;background:#fff}
.search{height:40px;border:1px solid #c1c1c1;border-radius:99px;display:flex;align-items:center;gap:8px;padding:0 16px;color:#6a6a6a;font-size:14px;background:#fff;flex:none;white-space:nowrap}
.split{display:grid;grid-template-columns:300px 1fr;gap:16px;flex:1;min-height:0}
.list{padding:16px;display:flex;flex-direction:column;gap:12px}
.row{box-shadow:0 1px 8px rgba(0,0,0,.07);border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:12px}.row.on{background:#fdecf0}.pn .cd,.drb .cd,.note .det,.shot{border:0;box-shadow:0 1px 8px rgba(0,0,0,.07)}
.note{background:#fff;border:1px solid #ddd;border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:10px;min-width:0}
.det{display:flex;flex-direction:column;overflow:hidden;min-height:0;flex:1}
.dh{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 24px;flex:none}
.det .bnr{padding:0 24px;height:116px}
.facts{display:grid;grid-template-columns:1fr 1.05fr 1.25fr;border-bottom:1px solid #ddd;flex:none}
.fact{display:flex;align-items:center;gap:12px;padding:12px 16px;min-width:0}.facts .fact+.fact{border-left:1px solid #ddd}
.fi{width:40px;height:40px;border-radius:10px;background:#fdecf0;color:#c01240;display:grid;place-items:center;flex:none}
.f1{font-weight:600;line-height:1.3}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:16px 24px;flex:1;min-height:0}
.cards.one{grid-template-columns:1fr}
.pc{justify-content:space-between}.sum{margin-top:auto;display:flex;justify-content:space-between;border-top:1px solid #ddd;padding:12px 4px 0;font-size:13px;color:#6a6a6a}.sum b{color:#222;font-weight:600}
.packs{flex:1;display:flex;flex-wrap:wrap;gap:4px;align-content:center;align-items:center;border-bottom:1px solid #e6e6e6;padding-bottom:6px;min-height:72px}.more{font-size:13px;color:#6a6a6a;margin-left:4px}
.keys{display:grid;grid-template-columns:repeat(3,1fr)}.keys>div+div{border-left:1px solid #ddd;padding-left:14px}
.k{font-size:20px;font-weight:600;line-height:1.3;font-variant-numeric:tabular-nums}
.det .ft,.dr .ft{padding:14px 24px;border-top:1px solid #ddd}
.open{display:flex;gap:20px;width:1440px;height:900px;background:#f7f7f7;padding:24px 28px;text-align:left}
.note .det{flex:1}
.tag{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;height:26px;flex:none;white-space:nowrap}.tag b{width:22px;height:22px;border-radius:11px;background:#fdecf0;color:#c01240;display:grid;place-items:center;font-size:12px}
.paper{background:#fff;box-shadow:0 1px 8px rgba(0,0,0,.07);border-radius:6px;padding:16px 20px;display:flex;flex-direction:column;gap:10px}
.paper table{width:100%;border-collapse:collapse;font-size:12px}.paper th,.paper td{border:1px solid #e6e6e6;padding:5px 8px;text-align:left;height:30px;font-weight:400}.paper th{font-weight:600}
.trucks{display:grid;grid-template-columns:1fr 1fr;gap:16px;flex:1;min-height:0}
.tc{padding:20px 24px 0;display:flex;flex-direction:column;gap:14px}
.bay{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;border-bottom:1px solid #e6e6e6;padding-bottom:4px}.big{font-size:14px;color:#6a6a6a}.big b{font-size:40px;font-weight:600;color:#222;line-height:1.15;margin-right:4px}
.lns{flex:1;display:flex;flex-direction:column;gap:10px}.ln{display:flex;align-items:center;gap:12px;box-shadow:0 1px 8px rgba(0,0,0,.07);border-radius:14px;padding:10px 14px}
.tf{display:flex;justify-content:flex-end;gap:12px;border-top:1px solid #ddd;margin:0 -24px;padding:14px 24px}
.dim{position:absolute;inset:0;background:rgba(0,0,0,.5)}
.lead{position:absolute;left:150px;top:20px;width:584px;display:flex;flex-direction:column;gap:10px;background:#fff;border-radius:20px;padding:14px 12px}
.dr{position:absolute;right:0;top:0;bottom:0;width:520px;background:#fff;border-radius:20px 0 0 20px;display:flex;flex-direction:column}
.drh{position:relative;padding:16px 64px 14px 24px;border-bottom:1px solid #ddd;display:flex}.drh .tag{margin-bottom:8px}.drh .cl{top:16px;border-width:1px}
.drb{flex:1;min-height:0;padding:16px 24px;display:flex;flex-direction:column;gap:12px}
.callrow{box-shadow:0 1px 8px rgba(0,0,0,.07);border-radius:14px;padding:10px 16px}
.stack{box-shadow:0 1px 8px rgba(0,0,0,.07);border-radius:14px;flex:none}.stack .fact{padding:8px 16px}.stack .fact+.fact{border-top:1px solid #ddd}
`;

export default {
  ...shared,
  section: 'flow-arrivals',
  title: 'Screen 1 of 7: Arrivals, version A and version B',
  note: 'Comes from: Arrivals in the sidebar, "See arrivals" on an empty Put on a shelf page, and the dashboard (its Receive button opens the count window directly). / Goes to: Count a delivery, the printed count sheet, a phone call to the supplier, and back to the dashboard if access is refused.',
  variants: [
    { name: 'A. List of trucks beside one delivery', css, html: screenA },
    { name: 'A. What it opens: another truck, the count window, the count sheet', css, html: openA },
    { name: 'B. One card for each truck', css, html: screenB },
    { name: 'B. What it opens: side panel, the count window, the count sheet', css, html: openB },
  ],
};
