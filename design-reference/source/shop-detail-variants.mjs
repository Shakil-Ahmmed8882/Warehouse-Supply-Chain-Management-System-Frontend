// Screen 9.3, Shop detail, two arrangements. Controls follow ShopDetailsHomeLayout.tsx, ShopBanner.tsx,
// ShopHistory.tsx, ShopCredit.tsx and screens/09-shops.md. Records: shops-money-data.json; the order lines and
// open orders come from so-flow-data.json (open orders in this page need API-9-1).
import { page, pageCss } from './page-kit.mjs';
import { icon, ic, pack, front, signFront, whiteTruck, sheet, css, money, num } from './shop-kit.mjs';

const line = (name, person, addr) => ({ active: 'Shops and dues', title: name, line: `${person}, ${addr}` });
const call = `<span class="btn">${ic.phone()}Call</span>`;
const record = `<span class="btn">${ic.money()}Record payment</span>`;
const order = `<span class="btn p">${icon.plus(16)}New order</span>`;
const crumb = (name) => `<p class="cs mu" style="flex:none">Shops <span style="margin:0 4px">/</span> <b style="color:#222">${name}</b></p>`;

const who = {
  rupali: { name: 'Rupali Traders', person: 'Shirin Sultana', addr: '5 Banani Road, Dhaka', phone: '01700002002', area: 'Banani', seller: 'Sumi Akter' },
  green: { name: 'Green Corner Shop', person: 'Monir Hossain', addr: '7 Dhanmondi Road, Dhaka', phone: '01700002004', area: 'Dhanmondi', seller: 'Rana Hossain' },
};

const ev = (i, tone, title, detail, amount = '', day = '') => `<div class="ev"><span class="dot ${tone}">${i}</span><div style="flex:1;min-width:0"><p class="f1">${title}</p><p class="cs mu">${detail}</p></div><div class="r"><p class="f1">${amount}</p><p class="cs mu">${day}</p></div></div>`;
const added = ev(ic.user(18), '', 'Shop added by Karim Ahmed', 'Credit limit BDT 50,000', '', '26 December');
const events = [
  ev(ic.clock(18), 'w', 'BDT 4,360 is still open', 'For SO-2, to be paid by 10 January', '', '10 January'),
  ev(ic.money(18), 'g', 'Paid by bKash', 'To Karim Ahmed, BK-7781', money(2000), '26 December'),
  ev(ic.truck(18), 'i', 'SO-2 delivered', '12 rice and 40 biscuit packs', money(6360), '26 December'),
  added,
].join('');

const credit = (s, due) => `<section class="cardw pad col" style="gap:14px">
<div class="rw sb"><h3>Credit</h3><span class="lnk">Change</span></div>
<div><div class="mbar" style="height:10px"><i style="width:${due ? Math.max((due / 50000) * 100, 4) : 0}%"></i></div><div class="rw sb cs" style="margin-top:6px"><p class="mu"><b style="color:#222">${num(due)}</b> in use</p><p class="mu"><b style="color:#222">50,000</b> limit</p></div></div>
<div class="hr col" style="padding-top:14px;gap:12px">
${[[ic.clock(18), 'Time to pay', '15 days after delivery'], [ic.home(18), 'Home warehouse', 'Dhaka Main (DHK)'], [ic.user(18), 'Sold by', s.seller]].map(([i, l, v]) => `<div class="fact"><span class="dot">${i}</span><div><p>${l}</p><p>${v}</p></div></div>`).join('')}</div>
<span class="btn" style="margin-top:auto">Bills and payments</span></section>`;

/* ---------- version A: the money first, then what happened ---------- */
const viewA = (s, due) => page({
  ...line(s.name, s.person, s.addr), actions: `${call}${record}${order}`,
  body: `${crumb(s.name)}<section class="cardw" style="flex:none"><div class="bn"><div class="bnr" style="height:208px;padding:0 28px">
<div style="align-self:center"><p class="lb">Owes you</p><p class="nr"><b style="font-size:56px">${money(due)}</b>${due ? '<span>of 6,360 on SO-2</span>' : ''}</p><p class="cs" style="font-size:15px">${due ? `Pay by Sunday 10 January. Shirin answers at ${s.phone}.` : `No open bill. Monir answers at ${s.phone}.`}</p></div>
<div class="art" style="background:#fff;border-radius:14px 14px 0 0;padding:12px 24px 0">${signFront({ name: s.name, sub: s.area, w: 236 })}</div></div><div class="road"></div></div></section>
<div style="display:grid;grid-template-columns:1fr 340px;gap:16px;flex:1;min-height:0">
<section class="cardw pad col"><h3 style="margin-bottom:8px">What happened</h3>${due ? events : `<div class="none"><span class="rw" style="gap:8px">${pack('rice', 34)}${pack('biscuit', 34)}${pack('water', 34)}</span><h3>Nothing delivered or paid yet</h3><p class="cs mu">Bills and payments show here after the first delivery.</p></div>${added}`}</section>
${credit(s, due)}</div>`,
});

/* ---------- version B: the shop on the left, the days left to pay on the right ---------- */
const fact = (i, l, v) => `<div class="fact"><span class="dot">${i}</span><div><p>${l}</p><p>${v}</p></div></div>`;
const side = (s, due) => `<section class="cardw col" style="width:320px;flex:none">
<div style="background:#e6f5fc;display:flex;justify-content:center;padding-top:16px">${signFront({ name: s.name, sub: s.area, w: 280 })}</div>
<div class="pad col" style="gap:14px;flex:1"><div><h3>${s.person}</h3><p class="cs mu">${s.addr}</p></div><span class="btn">${ic.phone()}Call ${s.phone}</span>
<div class="hr col" style="padding-top:14px;gap:12px">${fact(ic.home(18), 'Home warehouse', 'Dhaka Main (DHK)')}${fact(ic.user(18), 'Sold by', s.seller)}</div>
<div class="hr col" style="padding-top:14px;gap:8px;margin-top:auto"><div class="rw sb"><h3>Credit</h3><span class="lnk">Change</span></div>
<div class="mbar" style="height:10px"><i style="width:${due ? Math.max((due / 50000) * 100, 4) : 0}%"></i></div>
<div class="rw sb cs"><p class="mu"><b style="color:#222">${num(due)}</b> in use</p><p class="mu"><b style="color:#222">50,000</b> limit</p></div>
<p class="cs mu">15 days to pay after delivery</p></div></div></section>`;
// From delivery on 26 December to the last day to pay, 10 January. Today is the 27th.
const days = `<div class="days">${Array.from({ length: 16 }, (_, i) => {
  const d = i < 6 ? 26 + i : i - 5;
  const kind = i === 0 ? 'was' : i === 1 ? 'now' : i === 15 ? 'last' : '';
  return `<span class="${kind}"><b>${d}</b><em>${i === 0 ? 'Delivered' : i === 1 ? 'Today' : i === 6 ? 'Jan' : i === 15 ? 'Pay by' : ''}</em></span>`;
}).join('')}</div>`;
const bannerB = (due) => `<section class="cardw" style="flex:none"><div class="bn"><div style="padding:14px 24px 14px"><div class="rw sb" style="align-items:flex-end"><div><p class="lb">${due ? 'Days left to pay BDT 4,360' : 'To pay'}</p><p class="nr"><b>${due ? '14' : 'Nothing'}</b>${due ? '<span>of 15 days</span>' : ''}</p></div>${whiteTruck(130)}</div>${due ? days : '<p class="cs">The days to pay start when goods arrive.</p>'}</div><div class="road"></div></div></section>`;
const bill = `<section class="cardw pad col" style="gap:12px;flex:none"><div class="rw sb"><div><h3>Bill for SO-2</h3><p class="cs mu">Delivered 26 December</p></div><p class="big">${money(6360)}</p></div>
<div class="rw" style="gap:32px">${[['rice', 12, 'Miniket rice 5 kg'], ['biscuit', 40, 'Butter biscuit 200 g']].map(([k, n, t]) => `<div class="rw" style="gap:10px"><span class="rw" style="gap:2px">${Array.from({ length: 4 }, () => pack(k, 28)).join('')}</span><div><p class="f1">${n}</p><p class="cs mu">${t}</p></div></div>`).join('')}</div>
<div class="split"><span style="flex:2000;background:#e9f6ed;color:#067647">Paid 2,000</span><span style="flex:4360;background:#fff3dc;color:#8a4b00">Still open 4,360</span></div></section>`;
const coming = (no, stop, goods, amount) => ev(ic.truck(18), '', `${no}, ${stop}`, goods, money(amount), 'Wanted today');
const lower = (due) => `<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;flex:1;min-height:0">
<section class="cardw pad col"><div class="rw sb" style="margin-bottom:8px"><h3>Money and goods</h3><span class="lnk">Bills and payments</span></div>${due ? `${ev(ic.money(18), 'g', 'Paid by bKash', 'To Karim Ahmed', money(2000), '26 December')}${ev(ic.truck(18), 'i', 'SO-2 delivered', '52 pieces', money(6360), '26 December')}${added}` : `<p class="cs mu" style="padding:8px 0">Nothing delivered or paid yet.</p>${added}`}</section>
<section class="cardw pad col"><h3 style="margin-bottom:8px">On the way</h3>${due ? coming('SO-5', 'packed', '10 flour and 24 mango juice', 1700) : `${coming('SO-9', 'waiting', '6 rice', 2340)}${coming('SO-7', 'confirmed', '60 biscuit and 48 water', 3240)}`}</section></div>`;
const viewB = (s, due) => page({
  ...line(s.name, s.person, s.addr), actions: `<span class="btn">All shops</span>`,
  body: `<div style="display:flex;gap:16px;flex:1;min-height:0">${side(s, due)}<div class="col" style="flex:1;gap:14px">${bannerB(due)}${due ? bill : ''}${lower(due)}
<div class="rw" style="justify-content:flex-end;gap:12px;flex:none">${due ? '' : ''}${record}${order}</div></div></div>`,
});

const extra = `.ev{display:flex;align-items:center;gap:14px;padding:9px 0}.ev+.ev{border-top:1px solid #f0f0f0}
.none{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;flex:1;text-align:center;border-bottom:1px solid #f0f0f0}
.days{display:grid;grid-template-columns:repeat(16,1fr);gap:4px;margin-top:8px}.days span{display:flex;flex-direction:column;align-items:center;gap:2px}.days b{width:100%;height:30px;border-radius:8px;background:rgba(255,255,255,.22);display:grid;place-items:center;font-size:13px;font-weight:500}.days em{font-style:normal;font-size:11px;height:14px;white-space:nowrap}
.days .now b{background:#fff;color:#c01240;font-weight:700}.days .last b{background:#fff3dc;color:#8a4b00;font-weight:700}
.split{display:flex;gap:4px}.split span{height:32px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:600;font-size:13px}`;

const noteA = 'A: from a shop card on the list. New order opens the new order page with this shop, Record payment the payment page, Call rings Shirin. Change opens the credit window (9.4). SO-2 opens the order, Bills and payments the ledger (14.4). Shops goes back to the list.';
const noteB = 'B: same entry and same places. The shop stays on the left; the days to pay and the bill lead. On the way lists open orders (needs API-9-1). All shops goes back to the list.';

export { viewA, viewB, extra as pageCss, who };

export default sheet('shop-detail', '9.3 Shop detail: version A and version B', 'A: what is owed, then what happened. B: the days left to pay, the bill and what is on the way. Under each: a shop with nothing yet.', [
  ['A. Rupali Traders, owes BDT 4,360', noteA, viewA(who.rupali, 4360), extra],
  ['B. Rupali Traders, 14 days left', noteB, viewB(who.rupali, 4360), extra],
  ['A. Green Corner Shop, nothing yet', 'A: the same layout for a shop with nothing delivered.', viewA(who.green, 0), extra],
  ['B. Green Corner Shop, nothing yet', 'B: the same layout for a shop with nothing delivered.', viewB(who.green, 0), extra],
]);
