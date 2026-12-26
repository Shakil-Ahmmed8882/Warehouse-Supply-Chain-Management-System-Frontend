// Shared parts for the company dashboard variations, round 4: the locked truck logo, the real app menu
// and the demo company "City Traders" as the backend answered on 27 Dec 2026. Nothing is invented.
import fs from 'node:fs';
import { accent, base, icon, money, n } from './app-kit.mjs';
export { accent, fonts, icon, money, n } from './app-kit.mjs';
export const INK = '#222';

/* facts */
export const f = { stock: 84884, pieces: 1470, owe: 92932, due: 4360, sold: 8280, shelves: 20, used: 5 };
export const products = [
  { k: 'soap', name: 'Dish soap 500 ml', kind: 'bar', c: '#a8672b', s: '#f7ede3', have: 0, kept: 0, free: 0, coming: '1,200 if you approve PO-4', bad: 'None left', shelf: '' },
  { k: 'flour', name: 'Wheat flour 2 kg', kind: 'sack', c: '#f59e0b', s: '#fff3dc', have: 150, kept: 10, free: 40, coming: '100 today', bad: 'Running low', exp: '20 Jan', shelf: 'A-01', on: 50 },
  { k: 'rice', name: 'Miniket rice 5 kg', kind: 'sack', c: '#2f8a53', s: '#e9f6ed', have: 148, kept: 8, free: 100, coming: '40 today', exp: '20 Jan', shelf: 'A-04', on: 108 },
  { k: 'mango', name: 'Mango juice 250 ml', kind: 'box', c: '#e8640c', s: '#ffecdd', have: 360, kept: 24, free: 330, coming: '6 today', exp: '20 Jan', shelf: 'B-05', on: 354 },
  { k: 'biscuit', name: 'Butter biscuit 200 g', kind: 'pouch', c: '#d6457a', s: '#fde9ef', have: 260, kept: 60, free: 200, coming: '200 on 30 Dec', shelf: 'B-02', on: 260 },
  { k: 'water', name: 'Mineral water 500 ml', kind: 'bottle', c: '#2b8fc0', s: '#e6f5fc', have: 552, kept: 168, free: 384, coming: '480 tomorrow', shelf: 'C-03', on: 552 },
];
export const P = Object.fromEntries(products.map((p) => [p.k, p]));
export const buys = {
  PO4: { no: 'PO-4', who: 'Meghna Home Care', amount: 84000, pcs: 1200, day: 'Thu 31 Dec', p: ['soap'] },
  PO5: { no: 'PO-5', who: 'Fresh Foods', amount: 10720, pcs: 440, day: 'Wed 30 Dec', p: ['mango', 'biscuit'] },
  PO6: { no: 'PO-6', who: 'Fresh Foods', amount: 5280, pcs: 480, day: 'Tomorrow', p: ['water'] },
  PO7: { no: 'PO-7', who: 'Golden Grain Mills', amount: 45600, pcs: 140, day: 'Today', p: ['flour', 'rice'] },
  PO1: { no: 'PO-1', who: 'Fresh Foods', amount: 24840, pcs: 6, day: 'Today', p: ['mango'] },
};
export const sells = [
  ['SO-9', 'Green Corner Shop', 'Dhanmondi', 2340, 6, 'new'], ['SO-8', 'Bhai Bhai Store', 'Mirpur', 600, 24, 'new'], ['SO-7', 'Green Corner Shop', 'Dhanmondi', 3240, 108, 'pick'],
  ['SO-6', 'New Madina Store', 'Uttara', 3480, 32, 'picking'], ['SO-5', 'Rupali Traders', 'Banani', 1700, 34, 'packed'], ['SO-4', 'Bhai Bhai Store', 'Mirpur', 1440, 96, 'packed'], ['SO-3', 'New Madina Store', 'Uttara', 1800, 72, 'road'],
];

/* the drawn packs of the app (src/components/art/PackArt.tsx) */
const src = fs.readFileSync(new URL('../../src/components/art/PackArt.tsx', import.meta.url), 'utf8');
const art = Object.fromEntries([...src.slice(src.indexOf('const shapes')).matchAll(/^ {2}(\w+): \(\s*<>([\s\S]*?)<\/>/gm)].map(([, k, b]) => [k, b
  .replace(/className="fill-ink"/g, 'fill="#222"').replace(/className="fill-canvas"/g, 'fill="#fff"').replace(/className="fill-body"/g, 'fill="#3f3f3f"').replace(/className="fill-hairline-soft"/g, 'fill="#ebebeb"').replace(/className="fill-hairline"/g, 'fill="#ddd"').replace(/className="stroke-muted-soft"/g, 'stroke="#929292"')
  .replace(/strokeWidth/g, 'stroke-width').replace(/strokeLinecap/g, 'stroke-linecap')]));
export const pack = (k, size = 40) => `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="${P[k].c}">${art[P[k].kind]}</svg>`;
export const tile = (k, size = 44) => `<span class="tl" style="width:${size}px;height:${size}px;background:${P[k].s}">${pack(k, size * 0.72)}</span>`;

/* the truck of the logo; a = first container and cab, b = second container, on = colour behind it */
let id = 0;
const curve = 'M112-5V24C112 43 98 50 79 50S46 57 46 76V105';
export const truck = (w, { a = accent, b = '#fff', wheel = b, x, y, flip } = {}) => {
  const k = `t${(id += 1)}`;
  const place = x === undefined ? '' : `x="${x}" y="${y}"`;
  return `<svg ${place} width="${w}" height="${(w * 129) / 232}" viewBox="0 9 232 129" ${flip ? 'style="transform:scaleX(-1)"' : ''}><defs><clipPath id="${k}c"><path d="${curve}H-5V-5z"/></clipPath><mask id="${k}m" maskUnits="userSpaceOnUse" x="0" y="0" width="232" height="150"><rect width="232" height="150" fill="#fff"/><g fill="none" stroke="#000"><path d="${curve}" transform="translate(0 10)" stroke-width="9"/><path d="M-5 43.5H162M-5 76.5H162" stroke-width="5"/></g><path d="M178 50H191.5L206 72H178z" fill="#000"/><circle cx="40" cy="118" r="19"/><circle cx="194" cy="118" r="19"/></mask></defs><g mask="url(#${k}m)"><g transform="translate(0 10)"><rect width="158" height="100" rx="12" fill="${b}"/><rect width="158" height="100" rx="12" clip-path="url(#${k}c)" fill="${a}"/></g><path d="M166 38H193A14 14 0 0 1 204.5 44L223 71A15 15 0 0 1 226 80V103A8 8 0 0 1 218 111H166z" fill="${a}"/></g><g fill="none" stroke="${wheel}" stroke-width="9"><circle cx="40" cy="118" r="11"/><circle cx="194" cy="118" r="11"/></g></svg>`;
};

/* shell: the dark rail of the app; the home area needs no second menu */
const areas = [['home', 'Home'], ['cart', 'Buying'], ['bag', 'Selling'], ['box', 'Stock'], ['building', 'Company']];
const rail = `<aside class="rl">${truck(56)}<span style="height:10px"></span>${areas.map(([i, t], k) => `<span class="ri ${k ? '' : 'on'}">${icon(i)}${t}</span>`).join('')}<span class="av" style="margin-top:auto;background:#fdecf0">KA</span></aside>`;
const down = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9l7 7 7-7"/></svg>';
export const up = '<svg class="up" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M8 7h9v9"/></svg>';
export const picker = `<span class="btn wh">${icon('building', 18)}Dhaka Main${down}</span>`;
export const order = '<span class="btn p">New purchase order</span>';
export const hello = (line = 'Sunday 27 December', right = picker + order) => `<header class="row sb he"><div><h1>Good morning, Karim</h1><p class="mu">${line}</p></div><div class="row" style="gap:10px"><span class="bell">${icon('bell')}<i></i></span>${right}</div></header>`;
export const app = (main, style = '') => `<div class="ap0">${rail}<main class="mn" style="${style}">${main}</main></div>`;

export const css = `${base}.ap0{display:flex;width:1440px;height:1000px;overflow:hidden;background:#f2f2f2;font-size:15px}.rl{width:76px;flex:none;background:#222;display:flex;flex-direction:column;align-items:center;gap:6px;padding:16px 0 20px}
.ri{width:60px;height:56px;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:11px;font-weight:600;color:#c1c1c1}.ri.on{background:#fff;color:#222}.av{width:40px;height:40px;border-radius:99px;display:grid;place-items:center;font-size:13px;font-weight:700;color:#c01240;flex:none}
.mn{flex:1;min-width:0;padding:26px 32px 32px;display:flex;flex-direction:column;gap:20px;position:relative}.he{min-height:54px}.he h1{font-size:30px;line-height:1.2}.he p{font-size:16px}.mu{color:#5f5f5f}.btn.wh{border-color:transparent}.bell{width:44px;height:44px;border-radius:99px;background:#fff;color:#222;display:grid;place-items:center;position:relative}.bell i{position:absolute;right:12px;top:11px;width:9px;height:9px;border-radius:9px;background:${accent};border:2px solid #fff}
.pnl{background:#fff;border-radius:14px;display:flex;flex-direction:column;min-width:0;overflow:hidden}.ph{min-height:64px;padding:0 24px;display:flex;align-items:center;justify-content:space-between;gap:16px;border-bottom:1px solid #ebebeb;flex:none}.ph h2{display:flex;align-items:center;gap:10px}.ph h2 em{font-style:normal;font-size:14px;font-weight:600;min-width:26px;height:26px;padding:0 8px;border-radius:99px;background:#f2f2f2;display:grid;place-items:center;letter-spacing:0}.ph .see{font-weight:600;font-size:15px}.pb{padding:0 24px;flex:1;display:flex;flex-direction:column}
h2{font-size:20px;font-weight:700;letter-spacing:-.015em;line-height:1.3}.g{display:grid;gap:20px}.f1{flex:1;min-height:0}.big{font-weight:700;letter-spacing:-.025em;line-height:1.1;font-variant-numeric:tabular-nums}
.tl{border-radius:12px;display:grid;place-items:center;flex:none}.ln{display:flex;align-items:center;gap:14px;border-top:1px solid #ebebeb;flex:1;min-height:70px;max-height:116px}.ln:first-of-type{border-top:0}.ln>.t{flex:1;min-width:0}.ln b{font-weight:600;display:block;font-size:16px}.ln .mu{font-size:14px}.ln .v{font-weight:700;font-size:18px;font-variant-numeric:tabular-nums;white-space:nowrap}
.b2{height:40px;padding:0 18px}.tag{display:inline-block;font-size:13px;font-weight:600;padding:4px 11px;border-radius:99px;white-space:nowrap}.tr{background:#fde8e8;color:#b00000}.ta{background:#fff4e0;color:#8a4b00}.tg{background:#ecfdf3;color:#067647}.tn0{background:#f2f2f2;color:#3f3f3f}
.fg{display:flex;gap:14px;align-items:flex-start;min-width:0}.fg .x{flex:1;min-width:0}.fg .up{color:#6a6a6a;margin-top:2px}.fg .l{font-size:15px;color:#5f5f5f}.fg .s{font-size:14px;color:#5f5f5f}.fg .big{font-size:26px;margin:2px 0 3px;white-space:nowrap}
.strip{background:#fff;border-radius:14px;display:grid;flex:none}.strip>*{padding:20px 24px;border-left:1px solid #ebebeb}.strip>*:first-child{border-left:0}`;

/* tints of the icon chips: what the figure means, not decoration */
const tint = { pk: ['#fdecf0', '#c01240'], ink: ['#f2f2f2', '#222'], am: ['#fff4e0', '#8a4b00'], gr: ['#ecfdf3', '#067647'], rd: ['#fde8e8', '#b00000'], bl: ['#e8eff8', '#2d5fa8'] };
export const chip = (i, t = 'ink', size = 48) => `<span class="tl" style="width:${size}px;height:${size}px;background:${tint[t][0]};color:${tint[t][1]}">${icon(i, 22)}</span>`;
export const fig = (i, t, label, value, sub = '', arrow = 1) => `<div class="fg">${i ? chip(i, t) : ''}<div class="x"><p class="l">${label}</p><p class="big">${value}</p>${sub ? `<p class="s">${sub}</p>` : ''}</div>${arrow ? up : ''}</div>`;
export const panel = (title, body, { count, see, style = '', right = '' } = {}) => `<section class="pnl" style="${style}"><header class="ph"><h2>${title}${count ? `<em>${count}</em>` : ''}</h2>${right}${see ? `<span class="see">${see}</span>` : ''}</header><div class="pb">${body}</div></section>`;
export const line = (left, title, sub, right = '') => `<div class="ln">${left}<span class="t"><b>${title}</b><span class="mu">${sub}</span></span>${right}</div>`;
export const btn = (t, p = 0) => `<span class="btn b2 ${p ? 'p' : ''}">${t}</span>`;
export const note = (t, c = 'tn0') => `<span class="tag ${c}">${t}</span>`;

/* the four lists most variants need */
export const answers = [
  line(tile('soap', 48), 'Buy 1,200 dish soap', `Meghna Home Care, ${money(84000)}`, btn('Approve', 1)),
  line(chip('bag'), 'Green Corner Shop', `6 pieces, ${money(2340)}`, btn('Confirm')),
  line(chip('bag'), 'Bhai Bhai Store', `24 pieces, ${money(600)}`, btn('Confirm')),
  line(chip('phone'), 'Fresh Foods', 'No answer to PO-5 yet', btn('Call')),
];
export const watch = [
  line(tile('soap', 48), P.soap.name, 'Sold out', note('None left', 'tr')),
  line(tile('flour', 48), P.flour.name, 'Use by 20 January', note('40 left', 'ta')),
  line(tile('mango', 48), P.mango.name, 'Use by 20 January', note('330 left')),
  line(tile('rice', 48), P.rice.name, 'Use by 20 January', note('100 left')),
];
const m = (i, t, label, v) => `<div class="ln">${chip(i, t)}<span class="t" style="font-size:16px">${label}</span><span class="v">${v}</span></div>`;
export const cash = [m('box', 'ink', 'Stock you own', money(f.stock)), m('truck', 'pk', 'You owe suppliers', money(f.owe)), m('bag', 'am', 'Shops owe you', money(f.due)), m('wallet', 'gr', 'Sold in 30 days', money(f.sold))];
export const plain = (k, v, c) => `<div class="ln" style="min-height:48px"><span class="t">${k}</span>${c ? note(v, c) : `<span class="v" style="font-size:16px">${v}</span>`}</div>`;
export const waiting = (o = {}) => panel('Waiting for you', answers.slice(0, o.n || 4).join(''), { count: 4, see: o.n ? 'See all' : '', ...o });
export const stock = (o = {}) => panel('Stock to watch', watch.slice(0, o.n || 4).join(''), { count: 4, see: 'See stock', ...o });
export const purse = (o = {}) => panel('Money', cash.join(''), o);
