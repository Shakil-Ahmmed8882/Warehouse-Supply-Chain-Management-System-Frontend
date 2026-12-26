// Shared parts of 15.3 "Pick an order" and 15.4 "Pack an order". Records are SO-6 of
// assets/so-flow-data.json as the warehouse staff sees it (GET /pick-lists, GET /sales-orders/{id}).
import { P } from './app-dash-kit.mjs';
import { page, pageCss, sidebar } from './page-kit.mjs';
import { icon, pack, mark, whiteTruck, shared } from './receive-window-kit.mjs';
import { soData, soOf, shopFront, money } from './so-order-kit.mjs';

export { icon, pack, mark, whiteTruck, shared, shopFront, money };

const picks = soData['staff GET /pick-lists?limit=50'].filter((l) => l.salesOrder.soNumber === 'SO-6');
const toLine = (name, k) => {
  const l = picks.find((x) => x.product.name === name);
  return { k, name, n: l.quantity, shelf: l.shelf.code, batch: l.batch.batchNumber, barcode: l.product.barcode };
};
export const rice = toLine('Miniket rice 5 kg', 'rice');
export const water = toLine('Mineral water 500 ml', 'water');
export const order = soOf('SO-6');
export const shop = order.shop;
export const total = rice.n + water.n;
export const house = order.warehouse.name;
export { P };

export const svg = (d, s = 20, w = 2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
export const scanIcon = (s = 20) => svg('M4 8V5h3M17 5h3v3M20 16v3h-3M7 19H4v-3M8 9v6M11 9v6M14 9v6M16.5 9v6', s);
export const keyIcon = (s = 18) => svg('M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M8 14h8', s);

/* ---------- the frame, with the menu the warehouse staff gets ---------- */
const item = (name, on, waiting) => `<div class="pk-i${on ? ' on' : ''}">${name}${waiting ? `<b>${waiting}</b>` : ''}</div>`;
const logo = sidebar('').match(/<div class="pk-co">[\s\S]*?<\/div><\/div>/)[0];
const staffGroups = [['Buying', [['Arrivals', 2], ['Put on a shelf']]], ['Selling', [['Sales orders'], ['Pick and pack'], ['Dispatch'], ['Invoices'], ['Shops and dues']]], ['Stock', [['Products']]]];
const staffSide = `<aside class="pk-side">${logo}
${staffGroups.map(([g, rows]) => `<div class="pk-g">${g}</div><div class="pk-sub">${rows.map(([n, w]) => item(n, n === 'Pick and pack', w)).join('')}</div>`).join('')}
<div class="pk-me"><i>RH</i><div><strong>Rana Hossain</strong><span>Warehouse staff</span></div></div></aside>`;
export const staffPage = (o) => page({ active: 'Pick and pack', ...o }).replace(/<aside class="pk-side">[\s\S]*?<\/aside>/, () => staffSide);
export const crumb = (rest) => `<span class="lk">Orders to pick</span> &nbsp;/&nbsp; ${rest}`;

/* ---------- small parts ---------- */
export const btn = (t, kind = '', style = '') => `<span class="b ${kind}" style="${style}">${t}</span>`;
export const field = (label, value, { ph = '', after = '', ico = '', bad = false, style = '' } = {}) =>
  `<div class="f" style="${style}"><span class="fl">${label}</span><span class="fx${bad ? ' bad' : ''}">${ico}<span class="${value ? '' : 'ph'}">${value || ph}</span>${after ? `<em>${after}</em>` : ''}</span></div>`;
export const stepper = (v, h = 68) => `<div class="stp" style="height:${h}px"><span class="off">${svg('M5 12h14', 26)}</span><b>${v}</b><span class="off">${svg('M5 12h14M12 5v14', 26)}</span></div>`;
export const alert = (t) => `<p class="al">${icon.warn(20)}<span>${t}</span></p>`;
export const packsOf = (l, count, size, cols, done = count) => `<div style="display:grid;grid-template-columns:repeat(${cols},${size}px);gap:6px">${Array.from({ length: count }, (_, i) => `<span style="opacity:${i < done ? 1 : 0.25}">${pack(l.k, size)}</span>`).join('')}</div>`;

// An open carton seen from the front with the goods standing in it.
export const carton = (items, { w = 190, size = 24, cols = 6 } = {}) => `<div style="width:${w}px;display:flex;flex-direction:column;align-items:center">
<div style="display:grid;grid-template-columns:repeat(${cols},${size}px);gap:3px;background:#fff;border-radius:8px 8px 0 0;padding:8px 8px 4px;justify-content:center">${items.map(([k, on]) => `<span style="opacity:${on ? 1 : 0.2}">${pack(k, size)}</span>`).join('')}</div>
<div style="width:100%;height:12px;background:#e0b98a;clip-path:polygon(6% 0,94% 0,100% 100%,0 100%)"></div>
<div style="width:100%;height:38px;background:#c99a66;border-radius:0 0 6px 6px;display:flex;justify-content:center"><i style="width:40px;height:100%;background:#e8cfa9"></i></div></div>`;
// One drawn pack stands for every piece up to what fits; the box keeps both products in view.
export const boxItems = (riceIn = rice.n, waterIn = water.n) => [
  ...Array.from({ length: 6 }, (_, i) => ['rice', i < Math.round((riceIn / rice.n) * 6)]),
  ...Array.from({ length: 6 }, (_, i) => ['water', i < Math.round((waterIn / water.n) * 6)]),
];

export const drawer = ({ title, line, body, foot }) => `<div class="dim"></div><div class="dw"><header class="wh"><h2>${title}</h2><p class="mu">${line}</p><span class="cl">${icon.x(16)}</span></header><div class="wb">${body}</div><footer class="wf">${foot}</footer></div>`;
export const modal = ({ title, line, top = '', body, foot, width = 640 }) => `<div class="dim"></div><div class="mwrap"><div class="mw" style="width:${width}px"><header class="wh"><h2>${title}</h2><p class="mu">${line}</p><span class="cl">${icon.x(16)}</span></header>${top}<div class="wb">${body}</div><footer class="wf">${foot}</footer></div></div>`;

export const lessDrawer = drawer({
  title: 'Less is there',
  line: `${rice.name}, shelf ${rice.shelf}, batch ${rice.batch}`,
  body: `<div class="soft" style="display:flex;align-items:center;justify-content:space-between;gap:16px"><div><p class="cs mu">The order asks for</p><p class="huge">${rice.n}<span> pieces</span></p></div>${packsOf(rice, rice.n, 34, 4)}</div>
${field('How many pieces are on the shelf?', '', { ph: 'Example: 6' })}
${field('Note (optional)', '', { ph: 'Example: two bags are torn' })}
<p class="mu">A manager then picks another shelf or takes fewer pieces. The line stays open until then.</p>`,
  foot: btn('Cancel') + btn('Tell the manager', 'p'),
});

export const css = `${pageCss}
.lk{color:#c01240;font-weight:600}
.card{background:#fff;border-radius:14px;box-shadow:0 1px 6px rgba(0,0,0,.06);min-width:0}
.pad{padding:20px 24px;display:flex;flex-direction:column;gap:14px}
.soft{background:#f7f7f7;border-radius:12px;padding:16px}
.t22{font-size:22px;font-weight:600;line-height:1.25;letter-spacing:-.3px;margin:0}.t16{font-size:16px;font-weight:600;line-height:1.3}
.huge{font-size:40px;font-weight:600;line-height:1.15}.huge span{font-size:14px;font-weight:400;color:#6a6a6a;margin-left:4px}
.f{display:flex;flex-direction:column;gap:6px;min-width:0}.fl{font-size:14px;font-weight:500}
.fx{height:48px;border:1px solid #c1c1c1;border-radius:99px;display:flex;align-items:center;gap:10px;padding:0 18px;font-size:16px;background:#fff;white-space:nowrap}.fx .ph{color:#929292}.fx em{margin-left:auto;color:#6a6a6a;font-size:14px}.fx.bad{border-color:#e58a8a}
.stp{display:flex;border:1px solid #c1c1c1;border-radius:14px;overflow:hidden;background:#fff}.stp span{width:72px;display:grid;place-items:center}.stp span.off:first-child{color:#b0b0b0;border-right:1px solid #ebebeb}.stp span.off:last-child{color:#b0b0b0;border-left:1px solid #ebebeb}.stp b{flex:1;display:grid;place-items:center;font-size:34px;font-weight:600}
.al{display:flex;align-items:center;gap:10px;background:#fdeaea;color:#a30000;border-radius:12px;padding:12px 14px;font-weight:500}
.b.off{opacity:.45}.b.big{height:56px;font-size:18px;padding:0 34px}
.foot{display:flex;justify-content:flex-end;align-items:center;gap:12px}
.bar{display:flex;gap:4px;width:200px}.bar i{flex:1;height:8px;border-radius:4px;background:#ebebeb}.bar i.on{background:#ff385c}
.prog{display:flex;align-items:center;gap:10px;font-weight:600;font-size:13px}
.dim{position:absolute;inset:0;background:rgba(0,0,0,.5)}
.dw{position:absolute;top:0;right:0;bottom:0;width:500px;background:#fff;border-radius:20px 0 0 20px;display:flex;flex-direction:column}
.mwrap{position:absolute;inset:0;display:grid;place-items:center}.mw{background:#fff;border-radius:20px;overflow:hidden;display:flex;flex-direction:column;position:relative}
.wh{position:relative;padding:20px 64px 16px 28px;border-bottom:1px solid #ebebeb}.wh h2{font-size:22px;font-weight:600;margin:0}
.wb{padding:22px 28px;display:flex;flex-direction:column;gap:18px;flex:1}
.wf{display:flex;justify-content:flex-end;gap:12px;padding:18px 28px;border-top:1px solid #ebebeb}
`;
