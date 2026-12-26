// The signed-in page frame of the approved dashboard, shared by every page drawing.
// Use: css: base + pageCss, html: page({ active: 'Arrivals', title, line, actions, body })
import { truck } from './receive-window-kit.mjs';

const groups = [
  ['Buying', [['Purchase orders', 1], ['Arrivals', 2], ['Put on a shelf'], ['Suppliers']]],
  ['Selling', [['Sales orders', 1], ['Pick and pack'], ['Dispatch'], ['Invoices'], ['Shops and dues']]],
  ['Stock', [['Products']]],
  ['Company', [['Warehouses'], ['Team']]],
];

const item = ([name, waiting], active) =>
  `<div class="pk-i${name === active ? ' on' : ''}">${name}${waiting ? `<b>${waiting}</b>` : ''}</div>`;

export const sidebar = (active) => `<aside class="pk-side">
<div class="pk-co">${truck(40, { a: '#ff385c', b: '#222', wheel: '#222' })}<div><strong>City Traders</strong><span>StockFlow</span></div></div>
<div class="pk-i top${active === 'Dashboard' ? ' on' : ''}">Dashboard</div>
${groups.map(([name, rows]) => `<div class="pk-g">${name}</div><div class="pk-sub">${rows.map((row) => item(row, active)).join('')}</div>`).join('')}
<div class="pk-me"><i>KA</i><div><strong>Karim Ahmed</strong><span>Owner</span></div></div></aside>`;

// actions: HTML of the buttons at the right of the top bar. overlay: a drawer or window on top.
export const page = ({ active, title, line = '', actions = '', body, overlay = '' }) => `<div class="pk">${sidebar(active)}
<main class="pk-main"><header class="pk-bar"><div><h1>${title}</h1>${line ? `<p>${line}</p>` : ''}</div><div class="pk-act">${actions}</div></header>
<div class="pk-body">${body}</div></main>${overlay}</div>`;

export const pageCss = `.pk{position:relative;display:flex;width:1440px;height:900px;background:#f7f7f7;overflow:hidden;text-align:left}
.pk-side{width:228px;flex:none;background:#fff;border-right:1px solid #ddd;display:flex;flex-direction:column;padding:12px}
.pk-co{display:flex;align-items:center;gap:10px;padding:2px 4px 16px}.pk-co strong,.pk-me strong{display:block;font-size:14px;font-weight:600}.pk-co span,.pk-me span{display:block;font-size:12px;color:#6a6a6a}
.pk-i{display:flex;align-items:center;justify-content:space-between;height:34px;padding:0 10px;border-radius:8px;font-size:13px;color:#222}
.pk-i.on{background:#ff385c;color:#fff;font-weight:600}.pk-i b{display:flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:9px;background:#ff385c;color:#fff;font-size:11px}.pk-i.on b{background:#fff;color:#ff385c}
.pk-g{font-size:13px;font-weight:600;padding:9px 10px 5px}.pk-sub{margin-left:18px;border-left:1px solid #ddd;padding-left:8px}
.pk-me{margin-top:auto;display:flex;align-items:center;gap:10px;border-top:1px solid #ddd;padding-top:12px}.pk-me i{display:flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:16px;background:#fdecf0;color:#c01240;font:600 12px Roboto;font-style:normal}
.pk-main{flex:1;min-width:0;display:flex;flex-direction:column}
.pk-bar{display:flex;align-items:center;justify-content:space-between;gap:16px;height:58px;flex:none;padding:0 28px;background:#fff;border-bottom:1px solid #ddd}
.pk-bar h1{font-size:18px;font-weight:600;margin:0}.pk-bar p{margin:0;font-size:12px;color:#6a6a6a}.pk-act{display:flex;gap:12px;align-items:center}
.pk-body{flex:1;min-height:0;padding:20px 28px;display:flex;flex-direction:column;gap:16px}
`;
