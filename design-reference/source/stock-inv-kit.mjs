// Shared by the drawings of 12.1 Inventory, 12.2 Stock by shelf and batch, and 12.3 Stock movements.
// Records: assets/stock-data.json (demo answers as owner). Nothing here is invented.
import fs from 'node:fs';
import { P } from './app-dash-kit.mjs';
import { page } from './page-kit.mjs';
import { base, pack, shared, truck } from './receive-window-kit.mjs';
export { P, pack, shared, truck };

// The app's own pack colours (lib/packArt toneOf), as on the locked purchase order list.
const tint = (k, c, s) => Object.assign(P[k], { c, s });
tint('mango', '#d6457a', '#fde9ef'); tint('water', '#a32638', '#f9e8ea'); tint('biscuit', '#a8672b', '#f7ede3'); tint('soap', '#e8640c', '#ffecdd');

const data = JSON.parse(fs.readFileSync(new URL('../assets/stock-data.json', import.meta.url), 'utf8'));
const answer = (start) => data[Object.keys(data).find((key) => key.startsWith(start))];
const list = (v) => v.data ?? v;

export const keyOf = (name) => ['soap', 'flour', 'rice', 'mango', 'biscuit', 'water'].find((k) => name.toLowerCase().includes(k));
const catalogue = list(answer('owner GET /products?'));
const details = Object.keys(data).filter((k) => k.includes('/inventory/products/')).map((k) => data[k]);

// One row for each product, in the order GET /inventory sends them.
export const stock = list(answer('owner GET /inventory?')).map((row) => {
  const item = catalogue.find((p) => p.sku === row.product.sku);
  const places = details.find((d) => d.product.sku === row.product.sku).warehouses[0].locations;
  return {
    ...row, k: keyOf(row.product.name), name: row.product.name, sku: row.product.sku, places,
    category: item.category.name, supplier: item.mainSupplier.name, carton: item.cartonSize, reorder: item.reorderPoint,
    waiting: row.onHand - row.reserved - row.available - row.quarantined,
  };
});
export const S = Object.fromEntries(stock.map((r) => [r.k, r]));
export const moves = list(answer('owner GET /stock-movements'));

export const n = (v) => v.toLocaleString('en-US');
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const day = (iso) => { const [y, m, d] = iso.slice(0, 10).split('-').map(Number); return `${d} ${months[m - 1]} ${y}`; };
export const short = (iso) => day(iso).replace(/ \d{4}$/, '');
export const daysLeft = (iso) => Math.round((Date.parse(iso.slice(0, 10)) - Date.parse('2026-12-27')) / 86400000);
// Ledger times in Dhaka (UTC+6).
export const time = (iso) => new Date(Date.parse(iso) + 6 * 3600000).toISOString().slice(11, 16);

const svg = (d, z = 16) => `<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
export const ic = {
  search: svg('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4'),
  down: svg('M6 9l6 6 6-6', 14),
  right: svg('M9 6l6 6-6 6'),
  arrow: svg('M5 12h14M13 6l6 6-6 6'),
  back: svg('M19 12H5M11 6l-6 6 6 6'),
  x: svg('M6 6l12 12M18 6L6 18'),
  get: svg('M12 4v11M7 10l5 5 5-5M5 20h14'),
  swap: svg('M17 4l4 4-4 4M21 8H8M7 12l-4 4 4 4M3 16h13'),
  check: svg('M20 6L9 17l-5-5'),
};

export const btn = (t, kind = '') => `<span class="b ${kind}">${t}</span>`;
export const tag = (t, kind = '') => `<span class="tg ${kind}">${t}</span>`;
export const tile = (k, size = 40) => `<span class="mk" style="width:${size}px;height:${size}px;background:${P[k].s}">${pack(k, Math.round(size * 0.66))}</span>`;
export const search = (t, w = '100%') => `<span class="search" style="width:${w}">${ic.search}${t}</span>`;
export const select = (t) => `<span class="sel">${t}${ic.down}</span>`;
export const chips = (items, on = 0) => `<div class="chips">${items.map(([t, c], i) => `<span class="${i === on ? 'on' : ''}">${t} <b>${c}</b></span>`).join('')}</div>`;
export const statusTags = (r) => (r.onHand === 0 ? tag('None left', 'am') : `${r.isLow ? tag('Low', 'am') : ''}${r.isExpiringSoon ? tag(`Expires ${short(r.nextExpiryDate)}`, 'am') : ''}`);

// Free, held, waiting for a shelf and quarantine as one bar.
export const kinds = [['available', 'Free to sell', '#12a05c'], ['reserved', 'Held for orders', '#2d5fa8'], ['waiting', 'Waiting for a shelf', '#f59e0b'], ['quarantined', 'Quarantine', '#c50000']];
export const bar = (r, h = 10) => `<div class="bar" style="height:${h}px">${r.onHand ? kinds.filter(([f]) => r[f]).map(([f, , c]) => `<i style="flex:${r[f]};background:${c}"></i>`).join('') : ''}</div>`;

// One shelf of a rack with packs standing on it: one pack stands for `per` pieces.
export const shelf = (k, pieces, { per = 10, size = 24, code = '', right = '', on = false, max = 12 } = {}) => {
  const count = Math.min(max, Math.ceil(pieces / per));
  return `<div class="sh${on ? ' on' : ''}"><div class="shp" style="height:${size + 8}px">${Array.from({ length: count }, () => pack(k, size)).join('')}</div><div class="shb"><b>${code}</b><span>${right}</span></div></div>`;
};
// The same pieces standing on a wooden pallet in the receiving area.
export const pallet = (k, pieces, { per = 10, size = 24, max = 12, cols = 5 } = {}) => `<div class="plt"><div style="display:grid;grid-template-columns:repeat(${cols},${size}px);gap:3px;justify-content:center;align-content:end">${Array.from({ length: Math.min(max, Math.ceil(pieces / per)) }, () => pack(k, size)).join('')}</div><u></u><s><i></i><i></i><i></i></s></div>`;

// The signed-in frame, with the two pages of this group added under Stock.
export const screen = ({ active, ...rest }) => {
  const item = (t) => `<div class="pk-i${t === active ? ' on' : ''}">${t}</div>`;
  return page({ active: '', ...rest }).replace('>Products</div>', `>Products</div>${item('Inventory')}${item('Stock movements')}`);
};

export const css = `.pk-bar h1{font-size:22px;line-height:1.2}.pk-bar{height:64px}.pk-body{padding:18px 28px;gap:16px}
.pn{background:#fff;border-radius:14px;box-shadow:0 1px 6px rgba(0,0,0,.06);min-width:0}
.b{height:40px;font-size:14px;padding:0 18px}.sm{height:34px;padding:0 14px;font-size:13px}
.tg{display:inline-flex;align-items:center;height:22px;padding:0 9px;border-radius:99px;font-size:12px;font-weight:600;white-space:nowrap;background:#f2f2f2;color:#3f3f3f}.tg.am{background:#fff4e0;color:#8a4b00}.tg.gr{background:#ecfdf3;color:#067647}.tg.bl{background:#e8eff8;color:#2d5fa8}.tg.pk2{background:#fdecf0;color:#c01240}
.search{height:40px;border:1px solid #c1c1c1;border-radius:99px;display:flex;align-items:center;gap:8px;padding:0 16px;color:#6a6a6a;font-size:14px;background:#fff;flex:none;white-space:nowrap}
.sel{height:40px;border:1px solid #c1c1c1;border-radius:99px;display:inline-flex;align-items:center;gap:10px;padding:0 16px;background:#fff;white-space:nowrap;font-size:14px}
.chips{display:flex;gap:6px}.chips span{height:32px;padding:0 12px;border-radius:99px;background:#f4f4f4;display:flex;align-items:center;gap:6px;font-size:13px;white-space:nowrap}.chips span.on{background:#fdecf0;color:#c01240;font-weight:600}.chips b{font-weight:600}
.bar{display:flex;gap:2px;border-radius:99px;overflow:hidden;background:#ebebeb}.bar i{display:block}
.dot{width:10px;height:10px;border-radius:5px;flex:none;display:inline-block}
.t22{font-size:22px;font-weight:600;line-height:1.25;margin:0}.t16{font-size:16px;font-weight:600;line-height:1.3;margin:0}
.num{font-variant-numeric:tabular-nums}.big{font-size:32px;font-weight:600;line-height:1.15;font-variant-numeric:tabular-nums}
.sh{display:flex;flex-direction:column;min-width:0}.shp{display:flex;align-items:flex-end;justify-content:center;gap:4px;padding:0 6px}.shb{height:22px;border-radius:4px;background:#ececec;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 10px;font-size:12px}.shb b{font-weight:600}.sh.on .shp{background:#fdecf0}.sh.on .shb{background:#ff385c;color:#fff}
.plt{display:flex;flex-direction:column;align-items:center;min-width:0}.plt u{display:block;width:100%;height:7px;background:#c98d4f;border-radius:2px;margin-top:4px}.plt s{display:flex;justify-content:space-between;width:100%;padding:0 5px}.plt s i{width:26px;height:8px;background:#c98d4f;border-radius:0 0 3px 3px}
.hero{border-radius:14px;overflow:hidden;flex:none}.hero .bnr{height:128px;padding:0 28px;align-items:center}.hero .art{align-self:flex-end;gap:16px}
.onw{background:#fff;color:#222;border-radius:10px;padding:8px 10px}
table.t{width:100%;border-collapse:collapse;font-size:13px}.t th{font-weight:400;color:#6a6a6a;text-align:left;padding:0 8px 6px;font-size:12px}.t td{padding:9px 8px;border-top:1px solid #ebebeb;white-space:nowrap}.t .r{text-align:right;font-variant-numeric:tabular-nums}
`;
export const spec = (section, title, note, variants) => ({ ...shared, base, section, title, note, variants });
