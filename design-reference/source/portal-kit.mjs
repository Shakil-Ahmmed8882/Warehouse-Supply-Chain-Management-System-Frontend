// The supplier portal frame and its records, shared by the supplier drawings (18.2 to 18.6).
// Frame follows portal-shell/ and flow-supplier-arrived-variants.mjs, at the blueprint's 252px.
// Use: css: base + portalCss, html: portalPage({ title, line, actions, body, overlay }) with shared from receive-window-kit.
import fs from 'node:fs';
import { P } from './app-dash-kit.mjs';
import { truck } from './receive-window-kit.mjs';

// The app gives each name its own colour (lib/packArt toneOf).
Object.assign(P.mango, { c: '#d6457a', s: '#fde9ef' });
Object.assign(P.water, { c: '#c0362c', s: '#fdeae8' });
Object.assign(P.biscuit, { c: '#a8672b', s: '#f7ede3' });
export const kindOf = (item) => ({ MANGO: 'mango', WATER: 'water', BISCUIT: 'biscuit' })[item.product.sku.split('-')[0]];

/* ---------- the supplier's own answers (Fresh Foods) ---------- */
const data = JSON.parse(fs.readFileSync(new URL('../assets/po-flow-data.json', import.meta.url), 'utf8'));
export const dashboard = data['supplier GET /portal/dashboard'];
export const orders = data['supplier GET /portal/purchase-orders?limit=50'];
export const orderOf = (no) => orders.find((o) => o.poNumber === no);

export const money = (v) => `BDT ${Number(v).toLocaleString('en-US')}`;
export const count = (v) => Number(v).toLocaleString('en-US');
export const total = (order, key) => order.items.reduce((sum, item) => sum + item[key], 0);
const at = (iso, options) => new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Dhaka', ...options }).format(new Date(iso));
export const day = (iso) => at(iso, { day: 'numeric', month: 'long' });
export const weekday = (iso) => at(iso, { weekday: 'long', day: 'numeric', month: 'long' });

/* ---------- the frame ---------- */
export const line = (d, s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const house = line('M3 10.500L12 3l9 7.500V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM9 21v-7h6v7');
const paper = line('M5 3v18l2.500-1.500L10 21l2-1.500 2 1.500 2.500-1.500L19 21V3l-2.500 1.500L14 3l-2 1.500L10 3 7.500 4.500zM9 9h6M9 13h6');
const chevrons = line('M8 9l4-4 4 4M8 15l4 4 4-4', 16);

export const companyMark = (size = 40) => `<span class="pt-ct" style="width:${size}px;height:${size}px">CT</span>`;

export const portalSidebar = (active = 'Purchase orders') => {
  const item = (name, icon, waiting = 0) => `<span class="pt-ni${name === active ? ' on' : ''}">${icon}<span>${name}</span>${waiting ? `<b>${waiting}</b>` : ''}</span>`;
  return `<aside class="pt-side"><span class="pt-logo">${truck(56, { a: '#ff385c', b: '#222', wheel: '#222' })}<strong>StockFlow</strong></span>
<div class="pt-co">${companyMark()}<div><p>City Traders</p><span>Buys from you</span></div>${chevrons}</div>
<nav>${item('Home', house)}${item('Purchase orders', paper, dashboard.newOrders)}</nav>
<div class="pt-me"><i>RU</i><strong>Rahim Uddin</strong>${line('M5 12h.01M12 12h.01M19 12h.01')}</div></aside>`;
};

// title: leave it out for a page without the white top bar.
export const portalPage = ({ active = 'Purchase orders', title = '', line: sub = '', actions = '', body, overlay = '' }) => `<div class="pt">${portalSidebar(active)}
<main class="pt-main">${title ? `<header class="pt-bar"><div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div><div class="pt-act">${actions}</div></header>` : ''}
<div class="pt-body">${body}</div></main>${overlay}</div>`;

export const portalCss = `.pt{position:relative;display:flex;width:1440px;height:900px;background:#f7f7f7;overflow:hidden;text-align:left}
.pt-side{width:252px;flex:none;background:#fff;border-right:1px solid #ddd;padding:20px 16px 16px;display:flex;flex-direction:column;gap:16px}
.pt-logo{display:flex;align-items:center;gap:8px;padding:0 8px}.pt-logo strong{font-size:20px;font-weight:700;letter-spacing:-.02em}
.pt-co{display:flex;align-items:center;gap:12px;border:1px solid #ddd;border-radius:14px;padding:12px}.pt-co div{flex:1;min-width:0}.pt-co p{font-weight:600}.pt-co div span{display:block;font-size:12px;color:#6a6a6a}.pt-co>svg{color:#6a6a6a}
.pt-ct{border-radius:8px;background:#fdecf0;color:#c01240;display:grid;place-items:center;font-size:13px;font-weight:600;flex:none}
.pt-side nav{display:flex;flex-direction:column;gap:4px}.pt-ni{display:flex;align-items:center;gap:12px;height:44px;padding:0 12px;border-radius:8px;font-weight:500}.pt-ni span{flex:1}.pt-ni.on{background:#ff385c;color:#fff;font-weight:600}
.pt-ni b{display:grid;place-items:center;width:20px;height:20px;border-radius:10px;background:#ff385c;color:#fff;font-size:11px}.pt-ni.on b{background:#fff;color:#ff385c}
.pt-me{display:flex;align-items:center;gap:12px;margin-top:auto;border-top:1px solid #ebebeb;padding:14px 4px 0}.pt-me i{width:40px;height:40px;border-radius:99px;background:#fdecf0;color:#c01240;display:grid;place-items:center;font-size:13px;font-weight:600;font-style:normal;flex:none}.pt-me strong{flex:1;font-weight:600}.pt-me svg{color:#6a6a6a}
.pt-main{flex:1;min-width:0;display:flex;flex-direction:column}
.pt-bar{display:flex;align-items:center;justify-content:space-between;gap:16px;height:72px;flex:none;padding:0 28px;background:#fff;border-bottom:1px solid #ddd}
.pt-bar h1{font-size:22px;font-weight:600;line-height:1.2}.pt-bar p{font-size:13px;color:#6a6a6a}.pt-act{display:flex;align-items:center;gap:16px}
.pt-body{flex:1;min-height:0;padding:20px 28px;display:flex;flex-direction:column;gap:16px}
`;
