// 18.6 Supplier portal: money owed. A: one large number and what it is made of. B: order by order.
// Records: assets/shops-money-data.json (supplier answers). The due is /portal/dashboard; the goods
// are the received pieces on the orders. There is no payments call yet (API-18-2), so no payment list.
import fs from 'node:fs';
import { icon, mark, pack, shared, truck } from './receive-window-kit.mjs';
import { companyMark, count, day, kindOf, money, portalCss, portalPage, weekday } from './portal-kit.mjs';

const data = JSON.parse(fs.readFileSync(new URL('../assets/shops-money-data.json', import.meta.url), 'utf8'));
const { due } = data['supplier GET /portal/dashboard'];
const orders = data['supplier GET /portal/purchase-orders?limit=50'];
const orderOf = (no) => orders.find((o) => o.poNumber === no);
const [first, way, ask] = ['PO-1', 'PO-6', 'PO-5'].map(orderOf);
const receipt = first.receipts[0];
const goodValue = (item) => item.quantityGood * Number(item.unitBuyingPrice);
const openValue = first.items.reduce((sum, i) => sum + i.quantityOutstanding * Number(i.unitBuyingPrice), 0);
const openItem = first.items.find((i) => i.quantityOutstanding > 0);
const openText = `${openItem.quantityOutstanding} ${openItem.product.name} still open`;

const wallet = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h13v4M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2zM16 14.500h.01"/></svg>';
const frame = (body) => portalPage({ active: '', title: 'Money owed', line: 'What City Traders still has to pay you', body })
  .replace('</nav>', `<span class="pt-ni on">${wallet}<span>Money owed</span></span></nav>`);
const card = (body, style = '') => `<section class="po-card" style="${style}">${body}</section>`;
const head = (title, right = '') => `<header class="ch"><h3>${title}</h3>${right}</header>`;
const btn = (t, kind = '') => `<span class="b ${kind}">${t}</span>`;
const pill = (t, kind = '') => `<span class="pill ${kind}">${t}</span>`;
const goodPacks = first.items.map((i) => `<span class="rw" style="gap:3px">${Array.from({ length: 4 }, () => pack(kindOf(i), 26)).join('')}</span>`).join('');
const truckArt = (w) => truck(w, { a: '#fff', b: '#222', wheel: '#222' });
const outside = 'Payments to you are made outside StockFlow.';

/* ---------- A ---------- */
const rows = first.items.map((i) => `<tr><td><span class="rw" style="gap:12px">${mark(kindOf(i), 44)}<b>${i.product.name}</b></span></td><td>${count(i.quantityGood)}</td><td>${money(i.unitBuyingPrice)}</td><td><b>${money(goodValue(i))}</b></td></tr>`).join('');
const coming = (o, line, value, action) => `<div class="come"><div class="rw sb"><p class="f6">${o.poNumber}</p><b class="num">${money(value)}</b></div><div class="rw sb"><p class="cs mu">${line}</p>${action}</div></div>`;
const screenA = frame(`${card(`<div class="bn"><div class="bnr" style="height:176px"><div style="padding-bottom:22px"><p class="lb">City Traders owes you</p><p class="nr huge"><b>${money(due)}</b></p><p class="lb">for ${count(receipt.quantityGood)} good pieces on ${first.poNumber}</p></div>
<div class="rw" style="gap:20px;align-items:flex-end">${truckArt(210)}<div class="packs">${goodPacks}</div></div></div><div class="road"></div></div>`)}
<div class="split">${card(`${head('What it is for', `<span class="cs mu">${first.poNumber}, receipt ${receipt.grnNumber}, ${day(receipt.receivedAt)}</span>`)}<table class="t"><thead><tr><th>Product</th><th>Good pieces</th><th>Price</th><th>Value</th></tr></thead><tbody>${rows}</tbody></table>
<p class="tot"><span class="mu">City Traders owes you</span><b class="num">${money(due)}</b></p><div class="ft2"><p class="cs mu">${receipt.quantityDamaged} pieces arrived broken and are not counted. ${outside}</p>${btn('See the result')}</div>`)}
${card(`${head('Can still come on top')}<div class="comes">${coming(way, `On the way, you promised ${weekday(way.promisedDeliveryDate)}`, way.totalAmount, btn('Open'))}
${coming(first, openText, openValue, btn('Open'))}${coming(ask, `Waits for your answer, wanted ${day(ask.requestedDeliveryDate)}`, ask.totalAmount, btn('Answer', 'p'))}</div><p class="cs mu" style="padding:0 24px 20px">Only good pieces that arrive are owed.</p>`)}</div>`);

/* ---------- B ---------- */
const fact = (k, v) => `<div class="rw sb fr"><span class="mu">${k}</span><b class="num">${v}</b></div>`;
const order = (o, { state, kind = '', line, owed, action }) => {
  const share = (owed / Number(o.totalAmount)) * 100;
  return card(`<div class="ord"><div class="rw sb"><div class="rw" style="gap:12px"><h3>${o.poNumber}</h3>${pill(state, kind)}<p class="cs mu">${line}</p></div><p class="num owed${owed ? '' : ' none'}">${money(owed)} <span>owed</span></p></div>
<div class="rw" style="gap:28px">${o.items.map((i) => `<span class="rw" style="gap:10px">${mark(kindOf(i), 40)}<span class="col"><b>${i.product.name}</b><span class="cs mu">${i.quantityGood ? `${count(i.quantityGood)} of ${count(i.quantityOrdered)} good` : `${count(i.quantityOrdered)} ordered`}</span></span></span>`).join('')}</div>
<div class="bar"><u style="width:${share}%"></u></div><div class="rw sb"><p class="cs mu">Order total ${money(o.totalAmount)}</p>${action}</div></div>`);
};
const screenB = frame(`<div class="splitB">${card(`<div class="bn"><div class="bnr tall"><div class="art">${truckArt(230)}</div><div style="padding-bottom:18px"><p class="lb">City Traders owes you</p><p class="nr"><b>${money(due)}</b></p></div></div><div class="road"></div></div>
<div class="rw" style="gap:12px;padding:20px 24px 8px">${companyMark(44)}<div><p class="f6">City Traders</p><p class="cs mu">Buys from you</p></div></div>
<div style="padding:0 24px">${fact('Counted on', `${receipt.grnNumber}, ${day(receipt.receivedAt)}`)}${fact('Good pieces', count(receipt.quantityGood))}${fact('Broken, not counted', count(receipt.quantityDamaged))}</div><p class="cs mu" style="margin-top:auto;padding:16px 24px 20px">${outside}</p>`)}
<div class="col" style="gap:16px">${order(first, { state: 'Partly arrived', kind: 'ok', line: openText, owed: Number(due), action: btn('See the result') })}
${order(way, { state: 'On the way', line: `You promised ${weekday(way.promisedDeliveryDate)}`, owed: 0, action: btn('Open') })}
${order(ask, { state: 'Needs your answer', line: `Wanted ${weekday(ask.requestedDeliveryDate)}`, owed: 0, action: btn('Answer', 'p') })}</div></div>`);

const css = `${portalCss}
h3{font-size:16px;font-weight:600}.po-card{background:#fff;border-radius:14px;box-shadow:0 1px 6px rgba(0,0,0,.06);overflow:hidden;display:flex;flex-direction:column;min-width:0;flex:none}
.ch{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 24px 10px}.f6{font-weight:600;font-size:16px}
.b{height:40px;font-size:14px;padding:0 20px}.huge b{font-size:64px;line-height:1.15}.packs{display:flex;gap:14px;background:#fff;border-radius:8px;padding:10px 12px;margin-bottom:10px}
.split{display:grid;grid-template-columns:1fr 392px;gap:16px}.split>.po-card{flex:1}
.t{width:100%;border-collapse:collapse}.t th,.t td{text-align:right;font-weight:400;padding:0 24px 0 0;white-space:nowrap;font-variant-numeric:tabular-nums}.t th:first-child,.t td:first-child{text-align:left;padding-left:24px}.t th{font-size:13px;color:#6a6a6a;height:34px;border-bottom:1px solid #ebebeb}.t td{height:68px}.t b{font-weight:600}
.tot{display:flex;justify-content:flex-end;align-items:baseline;gap:24px;border-top:1px solid #ebebeb;padding:14px 24px}.tot b{font-size:22px;font-weight:600}
.ft2{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:4px 24px 20px;margin-top:auto}
.comes{display:flex;flex-direction:column;gap:12px;padding:4px 24px 14px}.come{border-radius:14px;box-shadow:0 1px 8px rgba(0,0,0,.09);padding:14px 16px;display:flex;flex-direction:column;gap:6px}.come .rw.sb:last-child{min-height:40px}.come b{font-size:16px;font-weight:600;white-space:nowrap}
.splitB{display:grid;grid-template-columns:372px 1fr;gap:16px;flex:1;min-height:0}.splitB>.po-card{flex:1}
.bnr.tall{height:300px;flex-direction:column;align-items:flex-start;justify-content:flex-end;gap:22px;padding:0 24px}.bnr.tall .art{align-self:center}.bnr.tall .nr b{font-size:48px}
.fr{min-height:46px}.fr+.fr{border-top:1px solid #f0f0f0}.fr b{font-weight:600}
.ord{padding:18px 24px;display:flex;flex-direction:column;gap:14px}.ord b{font-weight:600}.owed{font-size:22px;font-weight:600}.owed span{font-size:13px;font-weight:400;color:#6a6a6a}.owed.none{color:#6a6a6a}
.pill{height:26px;padding:0 12px;border-radius:99px;display:inline-flex;align-items:center;font-size:12px;font-weight:600;background:#fff3dc;color:#8a4b00;white-space:nowrap}.pill.ok{background:#e9f6ed;color:#067647}
.bar{height:10px;border-radius:5px;background:#f2f2f2;overflow:hidden}.bar u{display:block;height:10px;background:#2f8a53}`;

const from = 'Comes from "Money owed" in the side menu and the "City Traders owes you" card on Home.';
export default {
  ...shared,
  section: 'portal-money',
  title: '18.6 Money owed, supplier portal. A: one large number. B: order by order',
  note: `${from} No window or drawer on this page. "See the result" and "Open" open that order, "Answer" opens the yes or no page. No list of payments: the app cannot read them yet.`,
  variants: [
    { name: 'A: the number, what it is for, what can come on top', note: `${from} "See the result" opens PO-1 (what arrived). "Open" opens PO-6 or PO-1. "Answer" opens PO-5. The side menu goes to Home and Purchase orders.`, css, html: screenA },
    { name: 'B: the number at the side, one card for each order', note: `${from} "See the result" opens PO-1 (what arrived), "Open" opens PO-6, "Answer" opens PO-5. The side menu goes to Home and Purchase orders.`, css, html: screenB },
  ],
};
