// 14.3 Record a payment and split it. A: the window approved over the delivered order
// (so-delivered-variants.mjs, frames 01 to 03). B: the same fields, the money read as a sum in the banner.
// Records: assets/shops-money-data.json (Rupali Traders, SO-2, INV-2).
import soDelivered from './so-delivered-variants.mjs';
import { icon, shared } from './receive-window-kit.mjs';
import { button, money, resultBody, sheet, shopFront, windowFoot, windowHead } from './so-order-kit.mjs';

const [approvedPage, approvedAsk, approvedSaved] = soDelivered.variants;
export const css = `${approvedPage.css}
.four{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.four .choice{justify-content:flex-start;padding:0 12px;font-size:14px;white-space:nowrap}.four .choice svg{margin-left:auto;color:#6a6a6a}
.three{display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:12px}
.sum{display:flex;align-items:center;gap:22px}.sum p{font-size:13px;font-weight:500;white-space:nowrap}.sum b{display:block;font-size:30px;font-weight:600;line-height:1.25;white-space:nowrap}.sum i{font-size:26px;font-style:normal;opacity:.75}
.sum .res-n{background:#fff;color:#c01240;border-radius:14px;padding:8px 16px}
.billrow{display:grid;grid-template-columns:auto 150px 1fr auto;align-items:center;gap:16px;background:#fdecf0;border-radius:10px;padding:12px 16px}
.billbar{height:12px;border-radius:6px;background:#fff;overflow:hidden}.billbar u{display:block;height:12px;background:#2f8a53}`;

const svg = (d) => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const cash = svg('M2 6h20v12H2zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM6 12h.01M18 12h.01');
const phone = svg('M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM11 18h2');
const bank = svg('M3 22h18M4 10h16M12 2l9 5H3zM6 18v-7M10 18v-7M14 18v-7M18 18v-7');
const methods = [['Cash', cash], ['bKash', phone], ['Nagad', phone], ['Bank transfer', bank]];
const field = (label, value, { unit = '', ghost = false } = {}) => `<label class="fd"><span>${label}</span><i style="gap:10px;${ghost ? 'color:#929292' : ''}">${unit ? `<span class="mu">${unit}</span>` : ''}${value}</i></label>`;
const term = (label, value, cls = '') => `<div class="${cls}"><p>${label}</p><b class="num">${value}</b></div>`;

const askB = sheet(`${windowHead('Payment from Rupali Traders', 'SO-2, invoice INV-2')}
<div class="bn"><div class="bnr" style="height:128px;align-items:flex-end"><div class="sum" style="padding-bottom:14px">${term('They owe', money(4360))}<i>−</i>${term('This payment', money(4360))}<i>=</i>${term('Owes after that', money(0), 'res-n')}</div>
<div class="art">${shopFront(100, { goods: ['rice', 'biscuit'] })}</div></div><div class="road"></div></div>
<div class="bd" style="gap:16px"><div class="three">${field('How much did they pay?', '4,360', { unit: 'BDT' })}${field('Paid on', '27 December 2026')}${field('Reference <em>(optional)</em>', 'bKash transaction ID', { ghost: true })}</div>
<div class="fd"><span>How did they pay?</span><div class="four">${methods.map(([m, art], i) => `<div class="choice${i === 0 ? ' on' : ''}"><u></u>${m}${art}</div>`).join('')}</div></div>
<div class="box"><div class="rw sb"><p class="f6">The money fills SO-2 first</p><p class="cs mu">Tap another order to start there</p></div>
<div class="billrow"><span class="choice on" style="border:0;padding:0;height:auto;background:none"><u></u></span><div><p class="f6">SO-2</p><p class="cs mu">Pay by 10 January</p></div><div class="billbar"><u style="width:100%"></u></div><div style="text-align:right"><p class="f6 num">${money(4360)}</p><p class="cs" style="color:#067647">Paid in full</p></div></div></div>
<p class="cs mu">StockFlow only writes the payment down.</p></div>${windowFoot(button('Cancel') + button('Save payment', 'p'))}`, { width: 768 });

const savedB = sheet(`${resultBody({
  title: `${money(4360)} saved`,
  line: `${money(4360)} to SO-2. Rupali Traders now owes BDT 0.`,
  content: `<div class="box"><div class="billrow" style="grid-template-columns:150px 1fr auto;background:#e9f6ed"><div><p class="f6">SO-2</p><p class="cs mu">Rupali Traders</p></div><div class="billbar"><u style="width:100%"></u></div><div style="text-align:right"><p class="f6 num">${money(6360)}</p><p class="cs" style="color:#067647">Paid</p></div></div></div>`,
})}${windowFoot(button('Close'))}`, { width: 560 });

const savedJ = (() => {
  const window = approvedSaved.html.slice(approvedSaved.html.indexOf('<div class="dim">'), -'</div>'.length);
  const foot = window.indexOf(windowFoot(button('Close')));
  return window.slice(0, foot) + `<div style="padding:0 32px 20px"><div class="box"><div class="billrow" style="grid-template-columns:150px 1fr auto;background:#e9f6ed"><div><p class="f6">SO-2</p><p class="cs mu">Rupali Traders</p></div><div class="billbar"><u style="width:100%"></u></div><div style="text-align:right"><p class="f6 num">${money(6360)}</p><p class="cs" style="color:#067647">Paid</p></div></div></div></div>` + window.slice(foot);
})();
const over = (overlay) => `${approvedPage.html.slice(0, -'</div>'.length)}${overlay}</div>`;
// The approved window on its own, for other pages that open it.
const approvedWindow = approvedAsk.html.slice(approvedAsk.html.indexOf('<div class="dim">'), -'</div>'.length);
export const windows = { ask: approvedWindow, saved: savedB };

export default {
  ...shared,
  section: 'payment',
  title: '14.3 Record a payment and split it. A: glasses fill up. B: the sum on top, one bar per order',
  note: 'Comes from "Record payment" on a delivered order, on Shops and dues, on the invoice and on the shop ledger. A is frames 01 to 03, B is frames 04 and 05.',
  variants: [
    { name: 'A: where it starts, the delivered order SO-2', note: '"Record payment" opens the window over this page. "Invoice" opens INV-2.', css, html: approvedPage.html },
    { name: 'A: the window, amount beside the glass of each open order (shown with the full due typed)', note: 'The four cards pick how they paid. Pressing a glass starts the money there. Cancel and X close it, nothing changes. "Save payment" goes to the result.', css, html: approvedAsk.html },
    { name: 'A: saved', note: 'Close goes back to the page it was opened from, now updated.', css, html: approvedSaved.html },
    { name: 'B: the same window, what they owe minus this payment on top, then one bar per open order', note: 'The banner and the four method cards stay in place. Pressing an order row starts the money there; with more orders, one row each under SO-2. Cancel and X close it. "Save payment" goes to the result.', css, html: over(askB) },
    { name: 'B: saved', note: 'Close goes back to the page it was opened from, now updated.', css, html: over(savedB) },
    { name: 'Joined: saved', note: 'The shop from A, then one bar for each order the money went to, from B.', css, html: over(savedJ) },
  ],
};
