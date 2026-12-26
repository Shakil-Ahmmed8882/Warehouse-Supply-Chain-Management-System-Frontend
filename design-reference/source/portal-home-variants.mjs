// Screen 18.2, the supplier's home, in two arrangements, each with the company menu open.
// Controls follow PortalDashboardHomeLayout.tsx, its sections/, PortalCompanyMenu.tsx and
// screens/18-supplier-portal.md. Records: assets/po-flow-data.json. Today is Sunday 27 December.
// Rahim has one buying company and no work of his own, so the menu lists City Traders only.
import { banner, icon, mark, pack, packsBox, shared, truck, whiteTruck } from './receive-window-kit.mjs';
import { companyMark, count, dashboard, kindOf, line, money, orderOf, portalCss, portalPage, total } from './portal-kit.mjs';

const po1 = orderOf('PO-1');
const po5 = orderOf('PO-5');
const po6 = orderOf('PO-6');

const chevron = line('M9 5l7 7-7 7', 20);
const pin = line('M12 21s-7-6-7-12a7 7 0 0 1 14 0c0 6-7 12-7 12zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', 16);
const colourTruck = (w) => truck(w, { a: '#ff385c', b: '#222', wheel: '#222' });
// A small pile of bank notes, for the money the company owes.
const notes = (w = 92) => `<svg width="${w}" height="${w * 0.66}" viewBox="0 0 92 61">${[[10, 2, '#cdebd7'], [5, 9, '#9fd6b3'], [0, 16, '#2f8a53']].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="80" height="44" rx="6" fill="${c}"/>`).join('')}<circle cx="40" cy="38" r="12" fill="#e9f6ed"/><rect x="7" y="23" width="12" height="4" rx="2" fill="#e9f6ed"/><rect x="61" y="49" width="12" height="4" rx="2" fill="#e9f6ed"/></svg>`;
const fill = (...kinds) => Array.from({ length: 10 }, (_, i) => kinds[Math.floor((i * kinds.length) / 10)]);
const many = (kind, n, shown, size) => `${Array.from({ length: shown }, () => pack(kind, size)).join('')}${n > shown ? `<span class="cs mu">+${count(n - shown)}</span>` : ''}`;

const pill = {
  APPROVED: '<span class="pill">Needs your answer</span>',
  ACCEPTED: '<span class="pill ok">You said yes</span>',
  PARTLY_RECEIVED: `<span class="pill wait">${count(total(po1, 'quantityGood'))} of ${count(total(po1, 'quantityOrdered'))} taken</span>`,
};

const page = (body, menu) => portalPage({
  active: 'Home',
  title: 'Good morning, Rahim',
  line: 'City Traders, Sunday 27 December',
  body,
  overlay: menu ? `<div class="pop"><p class="cs mu">Companies you sell to</p><div class="pick">${companyMark()}<span>City Traders</span>${icon.tick(18)}</div></div>` : '',
});

/* ---------- A: three numbers, then the open question beside the other orders ---------- */
const stat = ({ label, value, hint, art, go, asking }) => `<section class="card stat"><div><p class="cs mu">${label}</p><p class="big num"${asking ? ' style="color:#c01240"' : ''}>${value}</p><p class="cs mu">${hint}</p></div><div class="rw" style="gap:16px">${art}${go ? `<span class="mu">${chevron}</span>` : ''}</div></section>`;
const stats = `<div class="stats">
${stat({ label: 'Waits for your answer', value: `${dashboard.newOrders} order`, hint: 'PO-5, sent 26 December', asking: true, go: true, art: `<div class="tray">${po5.items.map((i) => mark(kindOf(i), 44)).join('')}</div>` })}
${stat({ label: 'You promised', value: `${dashboard.acceptedOrders} orders`, hint: 'To bring today', go: true, art: colourTruck(108) })}
${stat({ label: 'City Traders owes you', value: money(dashboard.due), hint: 'For the good pieces they took', art: notes() })}</div>`;

const figure = (k, v) => `<div><p class="cs mu">${k}</p><p class="num" style="font-size:20px;font-weight:600">${v}</p></div>`;
const productCard = (i) => `<section class="pr"><div class="rw" style="gap:12px">${mark(kindOf(i), 44)}<div><h3>${i.product.name}</h3><p class="cs mu">${i.product.sku}</p></div></div>
<div class="packs">${many(kindOf(i), i.quantityOrdered, 33, 22)}</div>
<div class="figs">${figure('Pieces', count(i.quantityOrdered))}${figure('Your price', money(i.unitBuyingPrice))}${figure('Total', money(i.lineTotal))}</div></section>`;

const openOrder = `<section class="card open"><header class="rw sb ch"><div><div class="rw" style="gap:12px"><h2>${po5.poNumber}</h2>${pill.APPROVED}</div><p class="mu">City Traders wants this by Wednesday 30 December</p></div><p class="amt">${money(po5.totalAmount)}</p></header>
${banner({ label: 'They ask you for', big: count(total(po5, 'quantityOrdered')), of: 'pieces', art: `<div class="rw" style="gap:18px;align-items:flex-end">${whiteTruck(176)}<div style="margin-bottom:6px">${packsBox(fill('biscuit', 'mango'), 28)}</div></div>` })}
<div class="prs">${po5.items.map(productCard).join('')}</div>
<footer class="of"><p class="mu rw" style="gap:8px">${pin}${po5.deliverTo.name}, ${po5.deliverTo.address}</p><div class="rw" style="gap:12px"><span class="b">Say no</span><span class="b p">Say yes</span></div></footer></section>`;

const other = (o, dayText) => `<div class="row"><div class="rw sb"><h3>${o.poNumber}</h3>${pill[o.status]}</div>
<div class="col" style="gap:10px">${o.items.map((i) => `<div class="rw" style="gap:10px">${mark(kindOf(i), 36)}<span class="cs" style="flex:1">${i.product.name}</span><b class="num" style="font-weight:600">${count(i.quantityOrdered)}</b></div>`).join('')}</div>
<div class="rw sb end"><span class="cs mu">${dayText}</span><span class="rw" style="gap:8px"><b class="num" style="font-size:16px;font-weight:600">${money(o.totalAmount)}</b><span class="mu">${chevron}</span></span></div></div>`;
const others = `<aside class="card others"><h2>Your other orders</h2>${other(po1, 'Bring today')}${other(po6, 'Bring on 28 December')}
<div class="park">${colourTruck(132)}<i></i></div></aside>`;

const screenA = `${stats}<div class="two-a">${openOrder}${others}</div>`;

/* ---------- B: the money on top, then the days along one road ---------- */
const fact = (label, value, hint, art, asking) => `<div class="fact"><div class="rw" style="gap:16px">${art}<div><p class="cs mu">${label}</p><p class="num" style="font-size:20px;font-weight:600${asking ? ';color:#c01240' : ''}">${value}</p><p class="cs mu">${hint}</p></div></div><span class="mu">${chevron}</span></div>`;
const top = `<section class="card top">
${banner({ label: 'City Traders owes you', big: money(dashboard.due), of: 'for the good pieces they took', art: `<div class="rw" style="gap:18px;align-items:flex-end">${whiteTruck(184)}<div style="margin-bottom:6px">${packsBox(fill('mango', 'water', 'biscuit'), 28)}</div></div>` })}
<div class="facts">${fact('Waits for your answer', `${dashboard.newOrders} order`, 'PO-5, sent 26 December', `<span class="rw" style="gap:6px">${po5.items.map((i) => mark(kindOf(i), 44)).join('')}</span>`, true)}
${fact('You promised', `${dashboard.acceptedOrders} orders`, 'To bring today', colourTruck(92))}</div></section>`;

const stop = (date, name, state, truckHere) => `<div class="stop ${state}">${truckHere ? `<span class="lorry">${colourTruck(76)}</span>` : ''}<u></u><p><b>${date}</b><span>${name}</span></p></div>`;
const rows = (i, shown) => `<div class="pk">${many(kindOf(i), i.quantityOrdered, shown, 22)}</div>`;
const day = ({ o, lead, packs, tail, buttons, need }) => `<div class="dc${need ? ' need' : ''}"><div class="rw sb"><h3>${o.poNumber}</h3>${pill[o.status]}</div>
<p class="lead">${lead}</p><div class="shelf">${packs}</div>${tail}
<div class="rw sb end"><div><p class="cs mu">Order amount</p><p class="amt">${money(o.totalAmount)}</p></div><div class="rw" style="gap:8px">${buttons}</div></div></div>`;

const open6 = po1.items.find((i) => i.quantityOutstanding > 0);
const days = `<section class="card days"><header class="rw sb ch"><div><h2>Your days with City Traders</h2><p class="mu">3 orders are open</p></div><p class="mu rw" style="gap:8px">${pin}All to ${po5.deliverTo.name}, ${po5.deliverTo.address}</p></header>
<div class="road2">${stop('27 December', 'Today, you promised', 'now', true)}${stop('28 December', 'Tomorrow, you promised', '')}${stop('30 December', 'Wednesday, they want it', 'ask')}</div>
<div class="three">
${day({ o: po1, lead: `Bring ${open6.quantityOutstanding} ${open6.product.name} still open`, packs: `<div class="pk">${many(kindOf(open6), open6.quantityOutstanding, open6.quantityOutstanding, 44)}</div>`, tail: `<p class="st ok">${icon.tick(16)}${count(total(po1, 'quantityGood'))} good pieces taken on 26 December</p>`, buttons: '<span class="b">Open</span>' })}
${day({ o: po6, lead: `Bring ${count(total(po6, 'quantityOrdered'))} ${po6.items[0].product.name}`, packs: rows(po6.items[0], 40), tail: `<p class="st ok">${icon.tick(16)}You said yes to this day</p>`, buttons: '<span class="b">Open</span>' })}
${day({ o: po5, need: true, lead: `Can you bring ${count(total(po5, 'quantityOrdered'))} pieces?`, packs: po5.items.map((i) => `<div class="col" style="gap:6px">${rows(i, 20)}<p class="cs mu">${count(i.quantityOrdered)} ${i.product.name}</p></div>`).join(''), tail: '', buttons: '<span class="b">Say no</span><span class="b p">Say yes</span>' })}
</div></section>`;

const screenB = `${top}${days}`;

const shadow = 'box-shadow:0 1px 6px rgba(0,0,0,.06)';
const css = `${portalCss}
h2{font-size:22px;font-weight:600;margin:0}h3{font-weight:600}
.card{background:#fff;border-radius:14px;${shadow};min-width:0;display:flex;flex-direction:column;overflow:hidden}
.pill{height:26px;padding:0 12px;border-radius:99px;display:inline-flex;align-items:center;font-size:12px;font-weight:600;background:#fdecf0;color:#c01240;white-space:nowrap}.pill.ok{background:#e9f6ed;color:#067647}.pill.wait{background:#fff3dc;color:#8a4b00}
.amt{font-size:20px;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}.b{height:44px;font-size:15px;padding:0 22px}
.ch{padding:14px 24px;flex:none}.end{margin-top:auto}
.stats{display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;flex:none}.stat{flex-direction:row;align-items:center;justify-content:space-between;gap:12px;padding:18px 22px;height:118px}.stat .big{font-size:30px;font-weight:600;line-height:1.3;white-space:nowrap}
.tray{display:flex;gap:6px}
.two-a{display:grid;grid-template-columns:1fr 348px;gap:16px;flex:1;min-height:0}
.open .bnr{height:126px;padding:0 24px}
.prs{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:16px 24px;flex:1;min-height:0}
.pr{border-radius:14px;box-shadow:0 1px 8px rgba(0,0,0,.07);padding:16px;display:flex;flex-direction:column;gap:12px;justify-content:space-between;min-width:0}
.packs{display:flex;flex-wrap:wrap;align-content:center;align-items:center;gap:8px 6px;flex:1;min-height:0;overflow:hidden}
.figs{display:flex;justify-content:space-between;gap:12px;border-top:1px solid #ebebeb;padding-top:10px;white-space:nowrap}
.of{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 24px;border-top:1px solid #ebebeb;flex:none}
.others{padding:16px;gap:14px}.others h2{font-size:18px;padding:0 4px}
.row{border-radius:14px;box-shadow:0 1px 8px rgba(0,0,0,.07);padding:16px;display:flex;flex-direction:column;gap:14px}.row h3{font-size:18px}.row .end{border-top:1px solid #ebebeb;padding-top:12px}
.park{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;flex:1;min-height:0;overflow:hidden}.park i{width:100%;height:12px;border-radius:99px;margin-top:-1px;background:repeating-linear-gradient(90deg,#ddd 0 26px,#ebebeb 26px 52px)}
.top{flex:none}.top .bnr{height:128px;padding:0 28px}
.facts{display:grid;grid-template-columns:1fr 1fr}.fact{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 28px}.fact+.fact{border-left:1px solid #ebebeb}
.days{flex:1;min-height:0;padding-bottom:20px}.days .ch{padding:16px 24px 4px}
.road2{display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;padding:0 24px;position:relative;height:100px;flex:none}
.road2::before{content:'';position:absolute;left:24px;right:24px;top:40px;height:12px;border-radius:99px;background:repeating-linear-gradient(90deg,#ddd 0 26px,#ebebeb 26px 52px)}
.stop{position:relative;padding-top:34px}.stop u{display:block;position:relative;width:24px;height:24px;border-radius:12px;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.22);text-decoration:none;margin-left:16px}
.stop p{display:flex;gap:8px;align-items:baseline;margin-top:10px;padding-left:16px;white-space:nowrap}.stop b{font-size:18px;font-weight:600}.stop span{font-size:13px;color:#6a6a6a}
.stop.now u{background:#ff385c;box-shadow:0 0 0 4px #fdecf0}.stop.ask u{background:#fdecf0}.stop.ask b,.stop.ask span{color:#c01240}
.lorry{position:absolute;left:58px;top:4px}
.three{display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;padding:8px 24px 0;flex:1;min-height:0}
.dc{border-radius:14px;box-shadow:0 1px 8px rgba(0,0,0,.07);padding:16px;display:flex;flex-direction:column;gap:12px;min-width:0}.dc h3{font-size:18px}.dc.need{background:#fff5f7}
.lead{font-size:16px;font-weight:600;line-height:1.3}
.shelf{display:flex;flex-direction:column;justify-content:center;gap:14px;flex:1;min-height:0;overflow:hidden}
.pk{display:flex;flex-wrap:wrap;align-items:center;gap:6px 4px}
.pt:has(.pop) .pt-co{background:#f7f7f7}
.pop{position:absolute;left:16px;top:142px;width:220px;background:#fff;border-radius:14px;border:1px solid #ebebeb;box-shadow:0 8px 28px rgba(0,0,0,.14);padding:12px 8px 8px;display:flex;flex-direction:column;gap:8px;z-index:5}.pop>p{padding:0 8px}
.pick{display:flex;align-items:center;gap:12px;min-height:56px;padding:0 8px;border-radius:8px;background:#f7f7f7}.pick span:nth-child(2){flex:1;font-weight:500}
`;

export default {
  ...shared,
  base: shared.base + css,
  title: 'Supplier portal: home and company menu (18.2), Fresh Foods',
  note: 'Comes from: log in, Accept on the invitation, Home in the menu. "Waits for your answer" and "You promised" open Purchase orders on that filter. Say yes and Say no open PO-5 (18.4); other orders open their page. "City Traders" opens a menu and you stay on Home.',
  variants: [
    { name: 'A: numbers and the open question', html: page(screenA) },
    { name: 'A: press "City Traders", the company menu', html: page(screenA, true) },
    { name: 'B: your days with City Traders', html: page(screenB) },
    { name: 'B: press "City Traders", the company menu', html: page(screenB, true) },
  ],
};
