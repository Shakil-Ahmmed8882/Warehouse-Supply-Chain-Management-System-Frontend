// "Waiting for a shelf" (screen 11.5), two versions, each with the panel its Scan opens.
// Only what GET /putaways gives: product, batch, pieces, warehouse, suggested shelf code.
// The page parts and the rack drawing are shared with flow-put-shelf-variants.mjs.
import { page, pageCss } from './page-kit.mjs';
import { base, expiry, goods, house, icon, mark, pack, pallet, shared, whiteTruck } from './receive-window-kit.mjs';

export { expiry, goods, icon, mark, pack, pallet, shared, whiteTruck };

const svg = (d, s = 16, w = 1.8) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
export const scanIcon = (s) => svg('M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 8v8M10.500 8v8M14 8v8M17 8v8', s);
export const gridIcon = (s) => svg('M4 4h16v16H4zM4 12h16M12 4v16', s);
export const boxIcon = (s) => svg('M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9', s);
export const minusIcon = (s) => svg('M5 12h14', s);

export const tasks = [
  { ...goods.flour, n: 98, shelf: 'A-01', sku: 'FLOUR-01' },
  { ...goods.rice, n: 40, shelf: 'A-04', sku: 'RICE-01' },
];

/* ---------- drawn things ---------- */
// One place on a shelf: a pack, a pack that is still to come ('flour-in'), or nothing.
const place = (item, size) => {
  if (!item) return `<span style="width:${size}px;height:${size}px"></span>`;
  const [k, coming] = item.split('-');
  return coming
    ? `<span style="width:${size}px;height:${size}px;border:1px dashed #c1c1c1;border-radius:5px;display:grid;place-items:center;background:#fff"><span style="opacity:.45">${pack(k, size - 6)}</span></span>`
    : pack(k, size);
};
const post = (side) => `<i style="position:absolute;${side}:0;top:0;bottom:0;width:9px;border:1px solid #e6e6e6;border-radius:2px;background:radial-gradient(circle,#c1c1c1 1px,transparent 1.5px) 0 0/7px 12px #fff"></i>`;

// A warehouse rack seen from the front, thin lines only. rows are listed top shelf first.
export const rackDraw = (rows, { width = 300, height = 52, size = 24, gap = 4 } = {}) => `<div style="position:relative;width:${width}px;padding:0 8px 10px;color:#222">${post('left')}${post('right')}
${rows.map((r) => `<div style="height:${height}px;display:flex;align-items:flex-end;justify-content:center;gap:${gap}px;background:${r.tone === 'go' ? '#fdecf0' : r.tone === 'no' ? '#fde8e8' : 'transparent'};padding:0 6px">${r.items.map((i) => place(i, size)).join('')}</div>
<div style="position:relative;height:20px;border:1px solid ${r.tone === 'no' ? '#c50000' : r.tone === 'go' ? '#ff385c' : '#ddd'};background:${r.tone === 'go' ? '#ff385c' : r.tone === 'no' ? '#c50000' : '#f2f2f2'};color:${r.tone ? '#fff' : '#222'};display:flex;align-items:center;justify-content:space-between;padding:0 8px;font-size:11px;font-weight:700;white-space:nowrap"><span>${r.code ?? ''}</span><span style="font-weight:500">${r.note ?? ''}</span></div>`).join('')}</div>`;

// Sacks stacked on a pallet, as they stand in the receiving area.
export const stack = (k, rows = [3, 4, 5], size = 30) => `<div style="display:inline-flex;flex-direction:column;align-items:stretch;min-width:${Math.max(...rows) * (size - 2) + 24}px">${pallet(rows.map((n) => `<div style="display:flex;justify-content:center;gap:0;margin-top:-3px">${Array.from({ length: n }, () => pack(k, size)).join('')}</div>`).join(''))}</div>`;

const arrow = (color = '#fff', w = 76) => `<svg width="${w}" height="20" viewBox="0 0 ${w} 20" fill="none" stroke="${color}" stroke-width="1"><path d="M0 10H${w - 3}" stroke-dasharray="6 5"/><path d="M${w - 10} 3l8 7-8 7"/></svg>`;

// A hand scanner pointing at a sack with its barcode.
export const scanner = (w = 150, ink = '#929292') => `<svg width="${w}" height="${(w * 100) / 160}" viewBox="0 0 160 100" fill="none">
<path d="M104 14h36a10 10 0 0 1 10 10v8a10 10 0 0 1-10 10h-6l6 36a6 6 0 0 1-6 7h-8a6 6 0 0 1-6-5l-6-38h-10z" fill="#fff" stroke="${ink}"/><rect x="96" y="17" width="10" height="23" rx="3" fill="${ink}"/><path d="M121 45l5 14" stroke="${ink}"/>
<path d="M95 22L66 36M95 35L66 70" stroke="#c50000" stroke-dasharray="3 4"/>
<rect x="12" y="22" width="52" height="66" rx="12" fill="#fff" stroke="${ink}"/><rect x="24" y="12" width="28" height="12" rx="4" fill="#fff" stroke="${ink}"/>
<g stroke="#6a6a6a">${[20, 23, 27, 29, 34, 37, 41, 44, 46, 51, 55].map((x, i) => `<path d="M${x} 46v${i % 3 ? 20 : 24}"/>`).join('')}</g><path d="M14 57h48" stroke="#c50000"/></svg>`;

/* ---------- the page parts ---------- */
const big = (label, value, of, extra = '') => `<div><p class="lb">${label}</p><p class="nr"><b>${value}</b><span>${of}</span></p>${extra}</div>`;
export const roadLine = '<div class="road"></div>';
const onWhite = (inner, style = '') => `<div style="background:#fff;border-radius:10px;padding:12px 14px 6px;${style}">${inner}</div>`;
const ghost = (k, n) => Array(n).fill(`${k}-in`);

const productLine = (t, sub, size = 44) => `<div class="rw" style="gap:12px;min-width:0">${mark(t.k, size)}<div style="min-width:0"><h3 style="font-weight:600">${t.name}</h3><p class="cs mu">${sub}</p></div></div>`;
const packLine = (t, shown) => `<div class="rw" style="gap:3px;border-bottom:1px solid #e6e6e6;padding-bottom:6px">${Array.from({ length: shown }, () => pack(t.k, 19)).join('')}<span class="cs mu" style="margin-left:6px">+${t.n - shown}</span></div>`;

/* A: the shelf signs, three equal cards */
const signCard = (t, first) => `<section class="cd" style="padding:16px;gap:14px;background:#fff">
<div style="border-radius:10px;background:${first ? '#ff385c' : '#fdecf0'};color:${first ? '#fff' : '#c01240'};text-align:center;padding:12px 0 14px"><p style="font-size:13px;font-weight:500">Shelf</p><p style="font-size:46px;font-weight:600;line-height:1.05">${t.shelf}</p></div>
<div style="display:flex;justify-content:center">${rackDraw([{ items: Array(8).fill(null) }, { items: ghost(t.k, 8), code: t.shelf }], { width: 290, height: 56, size: 29 })}</div>
${productLine(t, `Batch ${t.batch}`)}
<div class="rw" style="gap:8px;align-items:baseline"><b class="num" style="font-size:44px;font-weight:600;line-height:1.05">${t.n}</b><span class="mu">pieces</span></div>
${packLine(t, 13)}
<div style="margin-top:auto;border-top:1px solid #ddd;padding-top:14px;display:flex;justify-content:flex-end"><span class="b ${first ? 'p' : ''}">Put away</span></div></section>`;

const scanCard = `<section class="cd" style="background:#fff;align-items:center;justify-content:center;text-align:center;gap:14px">
<div style="height:128px;width:232px;border-radius:14px;background:#fdecf0;display:grid;place-items:center">${scanner(184)}</div>
<div><p style="font-size:20px;font-weight:600">Scan a product</p><p class="mu">StockFlow shows the shelf for it</p></div>
<span class="b">${scanIcon(18)}Scan</span></section>`;

const bannerA = `<section class="pbn"><div style="height:222px;display:flex;align-items:flex-end;justify-content:space-between;padding:0 32px">
<div style="padding-bottom:26px">${big('Waiting for a shelf', 138, 'pieces in the receiving area', '<p style="font-size:14px">Shops can buy them once they are on a shelf.</p>')}</div>
<div class="rw" style="gap:18px;align-items:flex-end">
<div style="text-align:center">${onWhite(`<div class="rw" style="gap:10px;align-items:flex-end">${stack('flour', [3, 4, 5], 30)}${stack('rice', [2, 3, 4], 30)}</div>`, 'padding:12px 14px 4px')}<p class="cap">Receiving area</p></div>
<div style="margin-bottom:76px">${arrow('#fff', 70)}</div>
<div style="text-align:center">${onWhite(rackDraw([{ items: ghost('rice', 6), code: 'A-04' }, { items: ghost('flour', 6), code: 'A-01' }], { width: 236, height: 40, size: 27 }), 'padding:8px 14px 0')}<p class="cap">Dhaka Main shelves</p></div></div></div>${roadLine}</section>`;

export const bodyA = `${bannerA}<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;flex:1;min-height:0">${signCard(tasks[0], true)}${signCard(tasks[1])}${scanCard}</div>`;

/* B: one lane for each product, from the floor to the shelf */
const lane = (t, first, stackRows) => `<section class="cd" style="flex:1;flex-direction:row;align-items:stretch;background:#fff;padding:0;gap:0">
<div style="width:300px;flex:none;padding:20px 24px;display:flex;flex-direction:column;justify-content:center;gap:16px;border-right:1px solid #ddd">${productLine(t, `Batch ${t.batch}`)}
<div class="rw" style="gap:10px;align-items:baseline"><b class="num" style="font-size:60px;font-weight:600;line-height:1">${t.n}</b><span class="mu" style="font-size:16px">pieces wait</span></div></div>
<div style="flex:1;min-width:0;display:flex;align-items:flex-end;justify-content:center;gap:20px;padding:16px 16px 14px">
<div style="text-align:center">${stack(t.k, stackRows, 36)}<p class="cs mu" style="margin-top:8px">Receiving area</p></div>
<div style="margin-bottom:66px">${arrow('#929292', 92)}</div>
<div style="text-align:center">${rackDraw([{ items: Array(6).fill(null), code: '' }, { items: ghost(t.k, 6), tone: 'go', code: `Shelf ${t.shelf}` }], { width: 270, height: 52, size: 32 })}<p class="cs mu" style="margin-top:8px">Goes to shelf ${t.shelf}</p></div></div>
<div style="width:196px;flex:none;border-left:1px solid #ddd;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:16px"><p class="cs mu">Shelf</p><p style="font-size:38px;font-weight:600;line-height:1.1;margin-bottom:12px">${t.shelf}</p><span class="b ${first ? 'p' : ''}" style="width:100%">Put away</span></div></section>`;

const bannerB = `<section class="pbn"><div style="height:154px;display:flex;align-items:flex-end;justify-content:space-between;padding:0 32px">
<div style="padding-bottom:18px">${big('Waiting for a shelf', 138, 'pieces of 2 products')}</div>
<div class="rw" style="gap:36px;align-items:flex-end"><p style="font-size:14px;white-space:nowrap;align-self:center">Shops can buy them once they are on a shelf.</p>${whiteTruck(150)}<div style="margin-bottom:-2px">${house([['flour', 'flour', 'flour', 'flour'], ['rice', 'rice', 'rice', 'rice']])}</div></div></div>${roadLine}</section>`;

export const bodyB = `${bannerB}${lane(tasks[0], true, [3, 4, 5])}${lane(tasks[1], false, [2, 3, 4])}`;

export const pageA = (overlay = '') => page({ active: 'Put on a shelf', title: 'Put on a shelf', line: '138 pieces waiting', body: bodyA, overlay });
export const pageB = (overlay = '') => page({ active: 'Put on a shelf', title: 'Put on a shelf', line: '138 pieces waiting', actions: `<span class="b">${scanIcon(18)}Scan a product</span>`, body: bodyB, overlay });

/* ---------- the drawer ---------- */
export const drawer = ({ width = 480, title, line, top = '', body, foot = '' }) => `<div style="position:absolute;inset:0;background:rgba(0,0,0,.45)"></div>
<div class="dr" style="width:${width}px"><header class="mh" style="padding:16px 72px 16px 28px"><h2>${title}</h2><p class="mu">${line}</p><span class="cl" style="border-width:1px">${icon.x(16)}</span></header>${top}
<div class="drb">${body}</div>${foot ? `<footer class="ft" style="padding:16px 28px">${foot}</footer>` : ''}</div>`;

export const css = `${base}${pageCss}
h2{font-weight:600}.pk-bar{height:64px}.pk-bar h1{font-size:22px;font-weight:600;line-height:1.2}.pk-body{gap:16px}
.b{height:44px;font-size:14px;font-weight:600;padding:0 22px}.cd{background:#fff}.drb .cd{border:0;box-shadow:0 1px 8px rgba(0,0,0,.07)}
.pbn{background:#ff385c;color:#fff;border-radius:14px;overflow:hidden;flex:none}.cap{font-size:12px;font-weight:600;padding:4px 0 6px}
.dr{position:absolute;right:0;top:0;bottom:0;background:#fff;display:flex;flex-direction:column;border-radius:20px 0 0 20px;overflow:hidden}
.drb{flex:1;min-height:0;display:flex;flex-direction:column;gap:12px;padding:16px 28px}
.in{height:44px;border:1px solid #c1c1c1;border-radius:99px;display:flex;align-items:center;gap:10px;padding:0 6px 0 16px;background:#fff}
.in em{flex:1;color:#8a8a8a}.in u{text-decoration:none;height:32px;padding:0 16px;border-radius:99px;background:#fdecf0;color:#c01240;font-weight:600;font-size:13px;display:flex;align-items:center}`;

export const field = (label, placeholder, error = '') => `<div class="fd"><span>${label}</span><div class="in" style="${error ? 'border-color:#c50000' : ''}">${scanIcon(18)}<em>${placeholder}</em><u>Check</u></div>${error ? `<p class="cs" style="color:#c50000">${error}</p>` : ''}</div>`;

/* A opens: a short panel, code first */
const findA = drawer({
  width: 460,
  title: 'Scan a product',
  line: 'StockFlow shows the shelf for it',
  top: `<div style="background:#ff385c;color:#fff"><div style="height:176px;display:flex;align-items:flex-end;justify-content:space-between;padding:0 28px">
<div style="padding-bottom:20px">${big('Waiting now', 138, 'pieces')}</div><div style="background:#fff;border-radius:10px;padding:8px 8px 2px;margin-bottom:14px">${scanner(178)}</div></div>${roadLine}</div>`,
  body: `<section class="cd" style="margin-top:8px;padding:20px;gap:16px">${field('Barcode or product code', 'Scan or type the code')}<span class="b" style="align-self:flex-start">${scanIcon(18)}Scan with the camera</span></section>`,
});

/* B opens: camera first, with the answer for a code that is not waiting */
const findB = drawer({
  width: 520,
  title: 'Scan a product',
  line: 'StockFlow shows the shelf for it',
  body: `<div style="height:330px;border-radius:14px;background:#fdecf0;position:relative;display:grid;place-items:center">
<div style="background:#fff;border-radius:12px;padding:22px 26px 14px">${scanner(270)}</div>
${['left:20px;top:20px;border-width:1px 0 0 1px', 'right:20px;top:20px;border-width:1px 1px 0 0', 'left:20px;bottom:20px;border-width:0 0 1px 1px', 'right:20px;bottom:20px;border-width:0 1px 1px 0'].map((c) => `<i style="position:absolute;width:36px;height:36px;border:solid #ff385c;${c}"></i>`).join('')}</div>
<span class="b" style="align-self:flex-start">Stop the camera</span>
<section class="cd" style="padding:20px">${field('Barcode or product code', 'Scan or type the code', 'Nothing with this code is waiting.')}</section>`,
});

export default {
  ...shared,
  section: 'flow-waiting-shelf',
  base: css,
  title: 'Waiting for a shelf',
  note: 'Comes from the goods receipt (Put 138 on a shelf), the sidebar or a warehouse page / Goes to: Put away opens Put goods on a shelf, Scan opens Scan a product and then the same panel, See arrivals when nothing waits.',
  variants: [
    { name: 'A. Shelf signs, three equal cards', html: pageA() },
    { name: 'A opens: Scan a product, type the code', html: pageA(findA) },
    { name: 'B. From the floor to the shelf, one row each', html: pageB() },
    { name: 'B opens: Scan a product, camera first', html: pageB(findB) },
  ],
};
