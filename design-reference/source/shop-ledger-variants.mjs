// 14.4 Shop ledger: bills and payments. A: order by order, "owes now" at the side.
// B: one statement, every bill and payment in date order with what is owed after it.
// Records: assets/shops-money-data.json (GET /shops/{id} and /shops/{id}/payments).
// The payment window over the page is the one of payment-variants.mjs.
import fs from 'node:fs';
import { page } from './page-kit.mjs';
import { icon, shared, whiteTruck } from './receive-window-kit.mjs';
import { button, money, shopFront, soCss } from './so-order-kit.mjs';
import { windows, css as payCss } from './payment-variants.mjs';

const data = JSON.parse(fs.readFileSync(new URL('../assets/shops-money-data.json', import.meta.url), 'utf8'));
const shopOf = (name) => {
  const shop = data['owner GET /shops?limit=50'].find((s) => s.name === name);
  return { shop, account: data[`owner GET /shops/${shop.id}/payments`] };
};
const rupali = shopOf('Rupali Traders');
const bhai = shopOf('Bhai Bhai Store');
const green = shopOf('Green Corner Shop');
const how = { CASH: 'Cash', BKASH: 'bKash', NAGAD: 'Nagad', BANK_TRANSFER: 'Bank transfer' };
const at = (iso, o) => new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Dhaka', ...o }).format(new Date(iso));
const day = (iso) => at(iso, { day: 'numeric', month: 'long' });
const open = (bill) => Number(bill.totalAmount) - Number(bill.amountPaid);
const sum = (rows, key) => rows.reduce((total, row) => total + Number(row[key]), 0);

const svg = (d) => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const phone = svg('M22 16.9v3a2 2 0 0 1-2.2 2 19.800 19.800 0 0 1-8.600-3.100 19.500 19.500 0 0 1-6-6A19.800 19.800 0 0 1 2.100 4.200 2 2 0 0 1 4.100 2h3a2 2 0 0 1 2 1.700c.100 1 .400 1.900.700 2.800a2 2 0 0 1-.500 2.100L8.100 9.900a16 16 0 0 0 6 6l1.300-1.200a2 2 0 0 1 2.100-.500c.900.300 1.800.600 2.800.700a2 2 0 0 1 1.700 2z');

const card = (body, style = '', cls = '') => `<section class="po-card ${cls}" style="${style}">${body}</section>`;
const head = (title, right = '') => `<header class="po-ch"><h3>${title}</h3>${right}</header>`;
const link = (t) => `<span class="po-link">${t}</span>`;
const row = (k, v, cls = '') => `<div class="rw sb lr ${cls}"><span class="mu">${k}</span><b class="num">${v}</b></div>`;
const actions = (acc) => button(`${icon.print(18)}Print statement`) + (Number(acc.due) > 0 ? button('Record payment', 'p') : '');
const frame = ({ shop, account }, body, overlay = '') => page({
  active: 'Shops and dues',
  title: shop.name,
  line: `${link('Shops')} / Bills and payments. ${link('Shop details')}`,
  actions: actions(account),
  body,
  overlay,
});

const banner = ({ label, big, of, art, height = 132 }) => `<div class="bn"><div class="bnr" style="height:${height}px"><div style="padding-bottom:16px"><p class="lb">${label}</p><p class="nr"><b>${big}</b><span>${of}</span></p></div><div class="art" style="gap:18px">${art}</div></div><div class="road"></div></div>`;
const limit = (acc) => {
  const share = (Number(acc.due) / Number(acc.shop.creditLimit)) * 100;
  return `<div style="padding:0 24px"><div class="meter"><u style="width:${share}%"></u></div><div class="rw sb cs mu" style="margin-top:6px"><span>In use</span><span>Limit ${money(acc.shop.creditLimit)}</span></div></div>`;
};
const call = (shop) => `<div class="po-foot" style="padding:12px 24px 20px;margin-top:auto">${button(`${phone}Call ${shop.contactPerson}`)}</div>`;
const facts = ({ account: acc }) => {
  const next = acc.bills.filter((b) => open(b) > 0).sort((a, b) => a.dueDate.localeCompare(b.dueDate))[0];
  return `<div class="lrs">${next ? row(`Next day to pay ${day(next.dueDate)}`, money(open(next))) : ''}${row('Bought on StockFlow', money(sum(acc.bills, 'totalAmount')))}${row('Paid on StockFlow', money(sum(acc.payments, 'amount')))}</div>`;
};

/* =============== A: order by order =============== */
const parts = (bill, acc) => `<div class="pbar">${acc.payments.filter((p) => p.allocations.some((a) => a.salesOrder.id === bill.id)).map((p) => `<span class="got" style="flex:${p.amount} 1 0">${icon.tick(16)}${day(p.paidOn)}, ${money(p.amount)}, ${how[p.method]}</span>`).join('')}${open(bill) > 0 ? `<span class="due" style="flex:${open(bill)} 1 0">${money(open(bill))} open</span>` : ''}</div>`;
const billA = (bill, acc) => {
  const owed = open(bill) > 0;
  return `<div class="bill"><div class="rw sb" style="align-items:flex-start"><div><p class="f6">${link(bill.soNumber)}</p><p class="cs mu">Delivered ${day(bill.deliveredAt)}${owed ? `, pay by ${day(bill.dueDate)}` : ''}</p></div>
<div style="text-align:right"><p class="num" style="font-size:20px;font-weight:600">${owed ? `${money(open(bill))} open` : money(bill.totalAmount)}</p>${owed ? `<p class="cs mu">of ${money(bill.totalAmount)}</p>` : '<span class="po-pill ok">Paid</span>'}</div></div>${parts(bill, acc)}<p class="cs mu">Press a payment to see how it came in.</p></div>`;
};
const screenA = (s, overlay = '') => {
  const { shop, account: acc } = s;
  const openBills = acc.bills.filter((b) => open(b) > 0);
  const paid = acc.bills.filter((b) => open(b) <= 0);
  const owes = Number(acc.due) > 0;
  const top = card(banner({
    label: owes ? `${shop.name} owes now` : `${shop.name} owes nothing`,
    big: money(acc.due),
    of: owes ? `on ${openBills.length} order` : `${money(sum(acc.payments, 'amount'))} paid`,
    art: `${whiteTruck(130)}${shopFront(110)}`,
  }));
  const group = (title, bills) => (bills.length ? card(`${head(title)}<div class="bills">${bills.map((bl) => billA(bl, acc)).join('')}</div>`, '', 'fill') : '');
  const left = `${group('Still open', openBills)}${group('Paid', paid)}`;
  const side = card(`${head('Money with this shop')}${limit(acc)}${facts(s)}${call(shop)}`, '', 'fill');
  return frame(s, `${top}<div class="split2"><div class="stack">${left}</div><div class="stack">${side}</div></div>`, overlay);
};

/* =============== B: one statement =============== */
const events = (acc) => {
  let owed = 0;
  return [
    ...acc.bills.map((b) => ({ at: b.deliveredAt, bill: b })),
    ...acc.payments.map((p) => ({ at: p.createdAt, pay: p })),
  ].sort((a, b) => a.at.localeCompare(b.at)).map((e) => {
    owed += e.bill ? Number(e.bill.totalAmount) : -Number(e.pay.amount);
    return { ...e, owed };
  });
};
const statement = (acc) => `<table class="po-table stm"><thead><tr><th>Day</th><th style="text-align:left">What happened</th><th>Bought</th><th>Paid</th><th>Owed after</th></tr></thead><tbody>${events(acc).map((e) => {
  const what = e.bill
    ? `<span class="rw" style="gap:12px"><i class="dot goods">${whiteTruck(28).replaceAll('#fff', '#c01240')}</i><span class="col"><b>${link(e.bill.soNumber)} delivered</b><span class="cs mu">${open(e.bill) > 0 ? `Pay by ${day(e.bill.dueDate)}` : 'Paid in full'}</span></span></span>`
    : `<span class="rw" style="gap:12px"><i class="dot money">${icon.tick(18)}</i><span class="col"><b>Paid, ${how[e.pay.method]}</b><span class="cs mu">${e.pay.collectionStatus === 'WITH_COLLECTOR' ? `With ${e.pay.receivedBy.name}` : `Taken by ${e.pay.receivedBy.name}`}</span></span></span>`;
  return `<tr><td style="text-align:left">${day(e.pay ? e.pay.paidOn : e.at)}</td><td style="text-align:left">${what}</td><td class="num">${e.bill ? money(e.bill.totalAmount) : ''}</td><td class="num" style="color:#067647;font-weight:600">${e.pay ? money(e.pay.amount) : ''}</td><td class="num"><b>${money(e.owed)}</b></td></tr>`;
}).join('')}</tbody></table>`;
const shopCard = (s) => {
  const { shop, account: acc } = s;
  const owes = Number(acc.due) > 0;
  return card(`<div class="bn"><div class="bnr tall"><div class="art">${shopFront(190)}</div><div><p class="lb">${owes ? 'Owes now' : 'Owes nothing'}</p><p class="nr"><b>${money(acc.due)}</b></p></div></div><div class="road"></div></div>
<div style="padding:18px 24px 0"><p class="f6">${shop.name}</p><p class="cs mu">${shop.address}</p></div><div style="height:14px"></div>${limit(acc)}${facts(s)}${call(shop)}`, '', 'fill');
};
const screenB = (s, overlay = '') => {
  const acc = s.account;
  return frame(s, `<div class="split3"><div class="stack">${shopCard(s)}</div>
${card(`${head('Bills and payments', '<span class="cs mu">Press a payment to see how it came in</span>')}${statement(acc)}<p class="po-total"><span class="mu">Owed today</span><b class="num">${money(acc.due)}</b></p>`, 'align-self:start')}</div>`, overlay);
};

/* ---------- empty shop ---------- */
const empty = (s) => frame(s, card(`${banner({ label: `${s.shop.name} owes nothing`, big: money(0), of: `limit ${money(s.account.shop.creditLimit)}`, art: `${whiteTruck(150)}${shopFront(120)}`, height: 150 })}
<div class="none"><h3>Nothing bought yet.</h3>${button('Make the first order', 'p')}</div>`));

/* ---------- the payment drawer ---------- */
const pay = rupali.account.payments[0];
const fact = (k, v) => `<div class="rw sb"><dt class="mu">${k}</dt><dd>${v}</dd></div>`;
const drawer = `<div class="scrim"><div class="drw"><header class="mh"><h2>Payment of ${money(pay.amount)}</h2><span class="cl">${icon.x(16)}</span></header>
<div class="bn"><div class="bnr" style="height:120px"><div style="padding-bottom:14px"><p class="lb">${how[pay.method]} from Rupali Traders</p><p class="nr"><b>${money(pay.amount)}</b></p></div><div class="art">${shopFront(96)}</div></div><div class="road"></div></div>
<dl>${fact('Paid on', day(pay.paidOn))}${fact('How', how[pay.method])}${fact('Reference', pay.reference)}${fact('Taken by', pay.receivedBy.name)}${fact('The money is', 'Handed in')}${fact('Used for', `${link('SO-2')}, ${money(pay.allocations[0].amount)}`)}</dl></div></div>`;

const css = `${soCss}
${payCss}
.split2{display:grid;grid-template-columns:1fr 360px;gap:16px}.split3{display:grid;grid-template-columns:360px 1fr;gap:16px;flex:1;min-height:0}.stack{display:flex;flex-direction:column;gap:16px;min-width:0;min-height:0}.fill{flex:1}
.po-ch{padding:18px 24px 12px}.bills{display:flex;flex-direction:column;gap:12px;padding:0 24px 20px}.bill{display:flex;flex-direction:column;gap:12px;border-radius:14px;box-shadow:0 1px 8px rgba(0,0,0,.09);padding:16px 18px}
.pbar{display:flex;gap:3px;border-radius:10px;overflow:hidden;font-weight:600;font-size:13px;white-space:nowrap}.pbar span{display:flex;align-items:center;justify-content:center;gap:8px;height:44px;min-width:200px}.pbar .got{background:#e9f6ed;color:#067647}.pbar .due{background:#fff3dc;color:#8a4b00}
.meter{height:10px;border-radius:5px;background:#f2f2f2;overflow:hidden}.meter u{display:block;height:10px;background:#ff385c;border-radius:5px}
.lrs{padding:8px 24px 0}.lr{min-height:46px}.lr+.lr{border-top:1px solid #f0f0f0}.lr b{font-weight:600;white-space:nowrap}
.bnr.tall{height:262px;flex-direction:column;align-items:flex-start;justify-content:flex-end;gap:12px;padding:0 24px}.bnr.tall .art{align-self:center}.bnr.tall>div:last-child{padding-bottom:12px}
.stm td{height:76px}.stm th:first-child,.stm td:first-child{width:150px}.stm th{height:36px}
.dot{width:40px;height:40px;border-radius:20px;display:grid;place-items:center;flex:none}.dot.goods{background:#fdecf0;color:#c01240}.dot.money{background:#e9f6ed;color:#067647}
.none{display:flex;flex-direction:column;align-items:center;gap:16px;padding:56px 24px 64px}.none h3{font-size:22px}
.scrim{position:absolute;inset:0;background:rgba(0,0,0,.5);z-index:5}.drw{position:absolute;right:0;top:0;bottom:0;width:440px;background:#fff;box-shadow:0 4px 20px rgba(0,0,0,.14)}.drw .mh{padding:22px 72px 18px 28px}.drw h2{font-size:22px;font-weight:600}.drw .bnr{padding:0 28px}.drw .bn b{font-size:40px}
.drw dl{padding:12px 28px}.drw dl>div{min-height:52px}.drw dl>div+div{border-top:1px solid #f0f0f0}.drw dd{font-weight:600}`;

const from = 'Comes from a shop (Shops and dues, or the shop page).';
const goes = '"Record payment" opens the payment window. "Print statement" opens the browser print window. "Shops" and "Shop details" go back. An order number opens the order. "Call" dials the shop.';
export default {
  ...shared,
  section: 'shop-ledger',
  title: '14.4 Shop ledger. A: order by order. B: one statement in date order',
  note: `${from} A is frames 01 to 05, B is frames 06 to 10.`,
  variants: [
    { name: 'A: Rupali Traders, one order still open', note: `${from} ${goes} A payment in the bar opens its drawer.`, css, html: screenA(rupali) },
    { name: 'A: a payment pressed', note: 'Read only. X or a press outside closes it. SO-2 opens the order.', css, html: screenA(rupali, drawer) },
    { name: 'A: Record payment', note: 'The approved payment window over this page. Save shows the result, Close comes back here.', css, html: screenA(rupali, windows.ask) },
    { name: 'A: everything paid (Bhai Bhai Store)', note: 'No "Record payment": nothing is owed.', css, html: screenA(bhai) },
    { name: 'A: nothing bought yet (Green Corner Shop)', note: '"Make the first order" opens New sales order with this shop chosen.', css, html: empty(green) },
    { name: 'B: Rupali Traders, the statement', note: `${from} ${goes} A payment row opens its drawer.`, css, html: screenB(rupali) },
    { name: 'B: a payment row pressed', note: 'Read only. X or a press outside closes it. SO-2 opens the order.', css, html: screenB(rupali, drawer) },
    { name: 'B: Record payment', note: 'The approved payment window over this page. Save shows the result, Close comes back here.', css, html: screenB(rupali, windows.ask) },
    { name: 'B: everything paid (Bhai Bhai Store)', note: 'No "Record payment": nothing is owed.', css, html: screenB(bhai) },
    { name: 'B: nothing bought yet (Green Corner Shop)', note: 'The same empty page as A.', css, html: empty(green) },
  ],
};
