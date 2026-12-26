// Screen 9.1, Shops and dues, two arrangements. Controls follow ShopsHomeLayout.tsx, ShopCards.tsx and
// screens/09-shops.md. Records: assets/shops-money-data.json.
import { page, icon, ic, front, signFront, shops, shop, money, num, sheet } from './shop-kit.mjs';

const chips = (on = 0) => `<div class="chips">${['All', 'Owe money', 'Late', 'Over the limit'].map((c, i) => `<span class="${i === on ? 'on' : ''}">${c}</span>`).join('')}</div>`;
const search = (w) => `<span class="search" style="${w ? `width:${w}` : ''}">${ic.search()}Shop, person or phone</span>`;
const newShop = `<span class="btn p">${icon.plus(16)}New shop</span>`;
const frame = (body) => page({ active: 'Shops and dues', title: 'Shops and dues', line: 'City Traders, Sunday 27 December', actions: newShop, body });
const used = (s) => Math.round((Number(s.due) / Number(s.creditLimit)) * 100);
const canBuy = (s) => Number(s.creditLimit) - Number(s.due);
const total = shops.reduce((sum, s) => sum + Number(s.due), 0);
const owing = shops.filter((s) => Number(s.due) > 0);
const order = [...shops].sort((a, b) => Number(b.due) - Number(a.due) || a.name.localeCompare(b.name));

/* ---------- version A: the money banner over a row of shops ---------- */
const banner = `<div class="bn"><div class="bnr" style="height:184px;padding:0 24px"><div style="align-self:center"><p class="lb">Shops owe you</p><p class="nr"><b>${money(total)}</b></p><p class="cs">${owing.length} of ${shops.length} shops. No bill is late.</p></div>
<div class="art" style="gap:22px;background:#fff;border-radius:14px 14px 0 0;padding:14px 22px 0">${order.map((s) => front(s.name, 108)).join('')}</div></div><div class="road"></div></div>`;
const card = (s) => {
  const due = Number(s.due);
  return `<div class="sc${due ? ' need' : ''}">
<div style="align-self:center">${signFront({ name: s.name, w: 224 })}</div>
<div><h3 class="clip">${s.contactPerson}</h3><p class="cs mu">${s.area}, ${s.phone}</p></div>
<div><p class="cs mu">Owes</p><p class="amt">${due ? money(due) : 'Nothing'}</p><p class="cs ${due ? 'amb' : 'mu'}">${due ? `Oldest bill ${s.oldestUnpaidDays} day old, not late` : 'No open bill'}</p></div>
<div style="display:flex;flex-direction:column;gap:6px"><div class="mbar"><i style="width:${due ? Math.max(used(s), 4) : 0}%"></i></div><div class="rw sb"><p class="cs mu">Can still buy</p><p class="f1">${num(canBuy(s))}</p></div><div class="rw sb"><p class="cs mu">Limit</p><p class="cs">${num(s.creditLimit)}</p></div></div></div>`;
};
const viewA = frame(`<section class="cardw col" style="flex:1">${banner}
<div class="rw sb tool">${chips()}${search()}</div>
<div class="row4">${order.map(card).join('')}</div>
<div class="rw sb hr" style="padding:12px 20px;flex:none"><p class="cs mu">${shops.length} of ${shops.length} shops, amounts in BDT</p><p class="cs mu">The pink bar is the credit in use</p></div></section>`);

/* ---------- version B: the shops beside the one you picked ---------- */
const rupali = shop('Rupali Traders');
const row = (s, on) => `<div class="li${on ? ' on' : ''}">${front(s.name, 68)}<div style="min-width:0;flex:1"><p class="f1 clip">${s.name}</p><p class="cs mu clip">${s.contactPerson}, ${s.area}</p></div>
<div class="r"><p class="f1">${Number(s.due) ? num(s.due) : '0'}</p><p class="cs ${Number(s.due) ? 'amb' : 'mu'}">${Number(s.due) ? 'owes' : 'paid up'}</p></div></div>`;
const fact = (i, label, value, tone = '') => `<div class="fact"><span class="dot ${tone}">${i}</span><div><p>${label}</p><p>${value}</p></div></div>`;
const jar = () => `<div style="display:grid;grid-template-columns:repeat(10,1fr);gap:8px">${Array.from({ length: 10 }, (_, i) => {
  const fill = Math.max(0, Math.min(1, Number(rupali.due) / 5000 - i));
  return `<span class="crate"><i style="height:${fill * 100}%"></i></span>`;
}).join('')}</div>`;
const listCard = (on, rows, count) => `<section class="cardw col" style="width:376px;flex:none">
<div style="padding:16px 16px 8px">${search('100%')}<div style="margin-top:8px;zoom:.93">${chips(on)}</div></div>
<div style="padding:4px 12px;display:flex;flex-direction:column;gap:6px;flex:1">${rows}</div>
<div class="rw sb hr" style="margin:0 16px;padding:14px 4px"><p class="cs mu">${count}</p><p class="f1">${on ? '' : `${money(total)} owed`}</p></div></section>`;
const detail = `<section class="cardw col" style="flex:1">
<div class="rw sb" style="padding:16px 24px"><div><h2 style="font-size:22px;font-weight:600">Rupali Traders</h2><p class="mu">Shirin Sultana, 5 Banani Road, Dhaka</p></div><span class="btn">${ic.phone()}Call 01700002002</span></div>
<div class="bn"><div class="bnr" style="height:196px;padding:0 24px"><div style="align-self:center"><p class="lb">Owes you</p><p class="nr"><b>${money(rupali.due)}</b></p><p class="cs">Oldest bill 1 day old. Nothing is late.</p></div>
<div class="art" style="background:#fff;border-radius:14px 14px 0 0;padding:10px 16px 0">${signFront({ name: 'Rupali Traders', sub: 'Banani', w: 222 })}</div></div><div class="road"></div></div>
<div style="padding:24px;display:flex;flex-direction:column;gap:14px;flex:1">
<div class="rw sb"><div><h3>Credit in use</h3><p class="cs mu">Each box is ${money(5000)}</p></div><p class="f1">${num(rupali.due)} of ${num(rupali.creditLimit)}</p></div>
${jar()}
<p class="cs mu">Can still buy <b style="color:#222">${money(canBuy(rupali))}</b></p>
<div class="facts hr">${fact(ic.clock(18), 'Time to pay', '15 days after delivery')}${fact(ic.home(18), 'Home warehouse', 'Dhaka Main (DHK)')}${fact(ic.user(18), 'Sold by', 'Sumi Akter')}</div></div>
<div class="rw hr" style="justify-content:flex-end;gap:12px;padding:16px 24px"><span class="btn">Open the shop</span><span class="btn p">${ic.money()}Record payment</span></div></section>`;
const viewB = frame(`<div style="display:flex;gap:16px;flex:1;min-height:0">${listCard(0, order.map((s) => row(s, s.name === 'Rupali Traders')).join(''), `${shops.length} shops`)}${detail}</div>`);

/* ---------- a chip with no shop behind it ---------- */
const nothing = `<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px">${signFront({ name: 'No shop is late', w: 280, goods: ['rice', 'water', 'biscuit'], color: '#2f8a53' })}<h3>No late bills today</h3><p class="mu">Every shop is inside its days to pay.</p><span class="btn">Show all shops</span></div>`;
const emptyA = frame(`<section class="cardw col" style="flex:1"><div class="rw sb tool">${chips(2)}${search()}</div>${nothing}</section>`);
const emptyB = frame(`<div style="display:flex;gap:16px;flex:1;min-height:0">${listCard(2, '<p class="mu" style="padding:16px 8px">No shop in this list.</p>', '0 shops')}<section class="cardw col" style="flex:1">${nothing}</section></div>`);

const extra = `.row4{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;padding:4px 20px 16px;flex:1;min-height:0}
.sc{border-radius:14px;box-shadow:0 1px 8px rgba(0,0,0,.08);padding:14px 16px;display:flex;flex-direction:column;justify-content:space-between;min-width:0;background:#fff}.sc.need{background:#fdecf0}
.amt{font-size:22px;font-weight:600;line-height:1.3;font-variant-numeric:tabular-nums}.sc.need .mbar{background:#fff}
.li{display:flex;align-items:center;gap:12px;padding:12px;border-radius:12px;box-shadow:0 1px 6px rgba(0,0,0,.06)}.li.on{background:#fdecf0}
.crate{height:112px;border-radius:8px;background:#f4f4f4;display:flex;flex-direction:column;justify-content:flex-end;overflow:hidden}.crate i{display:block;background:#ff385c}
.facts{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;padding-top:18px;margin-top:auto}`;

const noteA = 'A: from Shops and dues in the sidebar. A shop card opens the shop (9.3). New shop opens the drawer (9.2 sheet). A chip or the search asks the server again.';
const noteB = 'B: same entry. Pressing a row shows that shop on the right. Call rings the shop, Open the shop goes to 9.3, Record payment to the payment page, New shop opens the drawer (9.2 sheet). On a phone the list comes first and a row opens 9.3.';

export default sheet('shops-list', '9.1 Shops and dues: version A and version B', 'A: a money banner over every shop. B: the list beside one shop. The last two frames: a chip with no shop.', [
  ['A. What shops owe, then every shop in a row', noteA, viewA, extra],
  ['B. The shops beside the one you picked', noteB, viewB, extra],
  ['A, chip Late: no shop', 'A: chip Late with nothing behind it. Show all shops goes back to All.', emptyA, extra],
  ['B, chip Late: no shop', 'B: the same chip. Show all shops goes back to All.', emptyB, extra],
]);
