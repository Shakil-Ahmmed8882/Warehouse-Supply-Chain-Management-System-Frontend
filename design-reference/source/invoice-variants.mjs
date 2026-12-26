// 14.2 Invoice (one opened invoice). A: the list on the left, the money first, the paper beside it.
// B: the paper is the page, the money beside it. Records: assets/shops-money-data.json, INV-2 of SO-2
// (Rupali Traders). The payment window is the approved one of 13.5 (so-delivered-variants, A).
import fs from 'node:fs';
import { page } from './page-kit.mjs';
import { icon, pack, shared, whiteTruck } from './receive-window-kit.mjs';
import { shopFront, soCss } from './so-order-kit.mjs';
import { count, kindOf, money, productMark } from './po-order-kit.mjs';
import delivered from './so-delivered-variants.mjs';

const data = JSON.parse(fs.readFileSync(new URL('../assets/shops-money-data.json', import.meta.url), 'utf8'));
const rows = data['owner GET /invoices?limit=50'];
const inv = data[`owner GET /invoices/${rows.find((r) => r.invoiceNumber === 'INV-2').id}`];
const bills = data[`owner GET /shops/43e9dac1-8005-4f80-a83d-5852068801f6/payments`];
const bill = bills.bills[0];
const pay = bills.payments[0];
const open = Number(bill.totalAmount) - Number(bill.amountPaid);
const share = Math.round((Number(bill.amountPaid) / Number(bill.totalAmount)) * 100);
const goods = inv.items.map(kindOf);
const plain = (v) => count(v);

/* ---------- the window over either page ---------- */
const overlayOf = (html) => html.slice(html.indexOf('<div class="dim">'), html.lastIndexOf('</div>'));
const payAsk = overlayOf(delivered.variants[1].html);
const paySaved = overlayOf(delivered.variants[2].html);

/* ---------- shared parts ---------- */
const btn = (t, kind = '') => `<span class="b ${kind}">${t}</span>`;
const print = btn(`${icon.print(18)}Print or save as PDF`);
const record = btn('Record payment', 'p');
const view = (body, overlay = '') => page({
  active: 'Invoices',
  title: `<span class="rw" style="gap:12px">${inv.invoiceNumber}<span class="po-pill">Partly paid</span></span>`,
  line: `<span class="po-link">Invoices</span> / <span class="po-link">${inv.shopName}</span>, order <span class="po-link">${inv.salesOrder.soNumber}</span>`,
  actions: print,
  body,
  overlay,
});
const meter = `<div style="height:12px;border-radius:6px;background:#fff3dc;overflow:hidden"><div style="width:${share}%;height:12px;background:#2f8a53"></div></div>`;
const moneyRow = (k, v) => `<div class="rw sb"><span class="mu">${k}</span><b class="num" style="font-weight:600">${v}</b></div>`;
const stepRow = (tint, glyph, title, note, amount) => `<li><i style="background:${tint}">${glyph}</i><div style="flex:1;min-width:0"><p class="f6">${title}</p><p class="cs mu">${note}</p></div><b class="num">${amount}</b></li>`;
const dot = (c) => `<span style="width:10px;height:10px;border-radius:5px;background:${c}"></span>`;
const happened = `<ul class="steps">
${stepRow('#f2f2f2', dot('#929292'), 'Invoice made', '26 December, when Rana Hossain packed the order', money(inv.totalAmount))}
${stepRow('#e9f6ed', `<span style="color:#067647">${icon.tick(18)}</span>`, 'Paid by bKash', `26 December, taken by ${pay.receivedBy.name}, ${pay.reference}`, `&minus; ${money(pay.amount)}`)}
${stepRow('#fff3dc', dot('#d98200'), 'Open', `${inv.shopName} can pay it in one or more parts`, money(open))}</ul>`;

const paper = (big = false) => `<article class="sheet${big ? ' big' : ''}">
<header class="rw sb top"><div class="rw" style="gap:12px"><span class="co">CT</span><div><p class="f6">${inv.companyName}</p><p class="cs mu">${inv.companyAddress}</p><p class="cs mu">${inv.companyPhone}</p></div></div>
<div style="text-align:right"><p class="cs mu">Invoice</p><p class="no">${inv.invoiceNumber}</p></div></header>
<div class="three"><div><p class="cs mu">For</p><p><b>${inv.shopName}</b></p><p class="cs">${inv.shopAddress}</p><p class="cs">${inv.shopPhone}</p></div>
<div><p class="cs mu">Date</p><p><b>26 December 2026</b></p><p class="cs">Order ${inv.salesOrder.soNumber}</p></div>
<div><p class="cs mu">Pay by</p><p><b>10 January 2027</b></p><p class="cs">${inv.paymentTermsDays} days after delivery</p></div></div>
<table><thead><tr><th>Product</th><th>Pieces</th><th>Price</th><th>Total</th></tr></thead><tbody>${inv.items.map((item) => `<tr><td><span class="rw" style="gap:10px">${big ? productMark(item, 44) : productMark(item, 32)}<span class="col"><b>${item.productName}</b><span class="cs mu">${item.sku}, batch ${item.batchNumbers}</span>${big ? `<span class="rw" style="gap:3px;margin-top:4px">${Array.from({ length: 10 }, () => pack(kindOf(item), 18)).join('')}<span class="cs mu">+${count(item.quantity - 10)}</span></span>` : ''}</span></span></td>
<td class="num">${count(item.quantity)}</td><td class="num">${plain(item.unitPrice)}</td><td class="num">${plain(item.lineTotal)}</td></tr>`).join('')}</tbody></table>
<div class="sums">${moneyRow('Total', money(inv.totalAmount))}${moneyRow('Paid by bKash, 26 December', `&minus; ${money(pay.amount)}`)}<div class="split rw sb"><span class="f6">Still to pay</span><b class="num" style="font-size:20px;font-weight:600">${money(open)}</b></div></div>
<p class="cs mu" style="margin-top:auto">Prices include VAT. Entered by ${inv.enteredBy.name}, confirmed by ${inv.confirmedBy.name}, delivered by ${inv.deliveredBy.name}.</p></article>`;

/* =============== A: list on the left, money first =============== */
const lives = { 'INV-1': ['Paid', 'ok', 0], 'INV-2': ['Partly paid', 'wn', open], 'INV-3': ['On the way', 'grey', 1800], 'INV-4': ['Not delivered', 'grey', 1440], 'INV-5': ['Not delivered', 'grey', 1700] };
const list = `<section class="po-card" style="flex:1"><div style="padding:14px;border-bottom:1px solid #ebebeb"><span class="search">Invoice, order or shop</span></div>${rows.map((r) => {
  const [state, kind, left] = lives[r.invoiceNumber];
  return `<div class="item${r.invoiceNumber === inv.invoiceNumber ? ' on' : ''}"><div style="min-width:0"><p class="f6">${r.shopName}</p><p class="cs mu">${r.invoiceNumber}, 26 December</p></div><div style="text-align:right"><p class="num f6">${money(state === 'Paid' ? r.totalAmount : left)}</p><span class="tag ${kind}">${state}</span></div></div>`;
}).join('')}</section>`;
const due = `<section class="po-card"><div class="bn"><div class="bnr" style="height:128px;padding:0 24px"><div style="padding-bottom:14px"><p class="lb">Still to pay</p><p class="nr"><b>${money(open)}</b></p></div><div class="art">${shopFront(108, { goods })}</div></div><div class="road"></div></div>
<div style="padding:16px 24px 18px;display:flex;flex-direction:column;gap:12px">${meter}${moneyRow('Paid of ' + money(inv.totalAmount), money(bill.amountPaid))}${moneyRow('14 days left', 'Until Sunday 10 January')}</div></section>`;
const historyA = `<section class="po-card" style="flex:1"><h3 style="padding:18px 24px 4px">What happened with the money</h3>${happened.replace('class="steps"', 'class="steps roomy"')}
<div class="ask"><div><p class="f6">Did Shirin pay?</p><p class="cs mu">Write it down here</p></div>${record}</div></section>`;
const full = btn('Open in full size', 'sm');
const bodyA = `<div style="display:grid;grid-template-columns:288px 1fr 428px;gap:16px;flex:1;min-height:0">
<div class="col" style="gap:16px">${list}</div><div class="col" style="gap:16px">${due}${historyA}</div>
<section class="po-card">${paper()}<div style="display:flex;justify-content:flex-end;padding:12px 24px;border-top:1px solid #ebebeb">${full}</div></section></div>`;
const bigPaper = `<div class="dim"><div class="wd" style="width:720px"><header class="mh"><h2>Invoice ${inv.invoiceNumber}</h2></header><div style="height:720px;display:flex;flex-direction:column">${paper(true)}</div><span class="cl">${icon.x(16)}</span></div></div>`;

/* =============== B: the paper is the page =============== */
const sideB = `<section class="po-card"><div class="bn"><div class="bnr" style="height:132px;padding:0 24px"><div style="padding-bottom:14px"><p class="lb">${inv.shopName} still owes</p><p class="nr"><b>${money(open)}</b></p></div><div class="art">${whiteTruck(108)}</div></div><div class="road"></div></div>
<div style="padding:16px 24px 4px;display:flex;flex-direction:column;gap:12px">${meter}${moneyRow('14 days left', 'Until Sunday 10 January')}</div>
<h3 style="padding:14px 24px 0">What happened with the money</h3>${happened}</section>
<section class="po-card" style="padding:18px 24px;gap:14px;flex:1"><div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center">${shopFront(150, { goods, awning: '#ff385c', stripe: '#fdecf0' })}<div><p class="f6">Did Shirin pay?</p><p class="cs mu">Shirin Sultana, 01700002002</p></div></div>
<div style="display:flex;justify-content:flex-end">${record}</div></section>`;
const bodyB = `<div style="display:grid;grid-template-columns:1fr 440px;gap:16px;flex:1;min-height:0"><section class="po-card">${paper(true)}</section><div class="col" style="gap:16px">${sideB}</div></div>`;

const css = `${soCss}
.search{height:40px;border:1px solid #c1c1c1;border-radius:99px;display:flex;align-items:center;padding:0 16px;color:#929292}
.item{display:flex;justify-content:space-between;gap:10px;padding:12px 14px;margin:4px 6px;border-radius:10px}.item.on{background:#fdecf0}.item p{white-space:nowrap}
.tag{display:inline-block;margin-top:2px;padding:1px 8px;border-radius:99px;font-size:11px;font-weight:600;white-space:nowrap}.tag.ok{background:#e9f6ed;color:#067647}.tag.wn{background:#fff3dc;color:#8a4b00}.tag.grey{background:#f2f2f2;color:#6a6a6a}
.steps{list-style:none;padding:6px 24px 8px;display:flex;flex-direction:column}.steps li{display:flex;gap:12px;align-items:center;padding:11px 0}.steps li+li{border-top:1px solid #f0f0f0}.steps i{width:36px;height:36px;border-radius:18px;display:grid;place-items:center;flex:none}.steps b{font-weight:600;white-space:nowrap}
.ask{margin-top:auto;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:16px 24px;border-top:1px solid #ebebeb}
.steps.roomy li{padding:24px 0}.three b{white-space:nowrap}
.b.sm{height:36px;font-size:14px;padding:0 16px}.pk-act .b{height:40px;font-size:14px}
.sheet{flex:1;display:flex;flex-direction:column;gap:18px;padding:24px}.sheet.big{padding:28px 32px;gap:22px}
.sheet .top{border-bottom:1px solid #ebebeb;padding-bottom:16px}.co{width:40px;height:40px;border-radius:10px;background:#fdecf0;color:#c01240;display:grid;place-items:center;font:600 13px Roboto;flex:none}.no{font-size:22px;font-weight:600}
.three{display:grid;grid-template-columns:1.15fr 1.1fr 1.1fr;gap:10px}.three b{font-weight:600}
.sheet table{width:100%;border-collapse:collapse}.sheet th{font-size:12px;font-weight:400;color:#6a6a6a;text-align:right;padding:0 0 8px 8px;border-bottom:1px solid #ebebeb}.sheet td{text-align:right;padding:12px 0 12px 8px;border-bottom:1px solid #f0f0f0}.sheet th:first-child,.sheet td:first-child{text-align:left;padding-left:0}.sheet td b{font-weight:600;font-size:13px}.sheet td .cs{font-size:12px}
.sums{align-self:flex-end;width:100%;max-width:320px;display:flex;flex-direction:column;gap:10px}
`;

const from = 'Comes from: 14.1 (a paper or a row), a sales order ("Invoice"), or the shop ledger. Invoice INV-2 of Rupali Traders.';
const goes = '"Print or save as PDF" prints the paper only. The shop name opens the shop, SO-2 opens the order, "Invoices" goes back to 14.1.';
const f = (name, note, html) => ({ name, note, css: html.includes('class="dim"') ? windowCss(html) : css, html });
const windowCss = (html) => (html.includes('How did they pay?') || html.includes('class="res"') ? `${delivered.variants[1].css || delivered.base}\n${css}` : css);
export default {
  ...shared,
  section: 'invoice',
  title: '14.2 Invoice. A: the list on the left, the money first, the paper beside it. B: the paper is the page, the money beside it',
  note: `${from} "Record payment" opens the approved payment window of 13.5; "Close" comes back here. A (01 to 04): another row of the list opens that invoice. B (05 to 07): the paper is already full size, so no list and no full size button. The states in A\'s list need API-14-1.`,
  variants: [
    f('A: the money first', `${from} ${goes} "Record payment" opens 02.`, view(bodyA)),
    f('A opens: record the payment', '"Cancel" and X close, nothing saved. "Save payment" opens 03.', view(bodyA, payAsk)),
    f('A opens: result page', '"Close" goes back to the invoice.', view(bodyA, paySaved)),
    f('A opens: the paper in full size', 'X goes back to the invoice.', view(bodyA, bigPaper)),
    f('B: the paper is the page', `${from} ${goes} "Record payment" opens 06.`, view(bodyB)),
    f('B opens: record the payment', '"Cancel" and X close. "Save payment" opens 07.', view(bodyB, payAsk)),
    f('B opens: result page', '"Close" goes back to the invoice.', view(bodyB, paySaved)),
  ],
};
