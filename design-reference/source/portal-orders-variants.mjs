// Screen 18.3, the supplier's purchase orders, in two arrangements. Controls follow PortalOrdersSection.tsx,
// PortalOrderRow.tsx, order-steps.ts and screens/18-supplier-portal.md. Records: assets/po-flow-data.json.
// "Change the day" (API-18-1) has no API yet, so it is not drawn.
import { banner, icon, mark, pack, packsBox, shared, truck, whiteTruck } from './receive-window-kit.mjs';
import { count, dashboard, day, kindOf, line, money, orderOf, orders, portalCss, portalPage, total, weekday } from './portal-kit.mjs';

const search = line('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4', 16);
const calendar = line('M4 6h16v15H4zM4 10h16M8 3v5M16 3v5', 16);

const chips = (on) => `<div class="chips">${[['All'], ['Needs an answer', dashboard.newOrders], ['Accepted', dashboard.acceptedOrders], ['Finished']]
  .map(([name, n]) => `<span class="${name === on ? 'on' : ''}">${name}${n ? `<b>${n}</b>` : ''}</span>`).join('')}</div>`;
const searchBox = `<span class="search">${search}Search by order number</span>`;
const bar = (on, body) => portalPage({ title: 'Purchase orders', line: 'From City Traders', actions: chips(on) + searchBox, body });

/* ---------- what each status says (order-steps.ts, portal-orders.ts) ---------- */
const state = {
  ACCEPTED: { step: 2, steps: ['Sent to you', 'You said yes', 'On the way', 'Arrived'], pill: ['You said yes', 'ok'] },
  APPROVED: { step: 1, steps: ['Sent to you', 'Your answer', 'On the way', 'Arrived'], pill: ['Needs your answer', ''] },
  PARTLY_RECEIVED: { step: 2, steps: ['Sent to you', 'You said yes', 'Partly arrived', 'Arrived'], pill: ['1,374 of 1,380 taken', 'wait'] },
};
const dayOf = (o) => ({ APPROVED: `Wanted ${day(o.requestedDeliveryDate)}`, ACCEPTED: `Bring on ${day(o.promisedDeliveryDate)}`, PARTLY_RECEIVED: 'Bring today' })[o.status];
const pill = (o) => `<span class="pill ${state[o.status].pill[1]}">${state[o.status].pill[0]}</span>`;
const button = (o) => (o.status === 'APPROVED' ? `<span class="b p act">Answer</span>` : `<span class="b act">Open</span>`);

/* ---------- A: each order on its own road ---------- */
const road = (o) => {
  const { step, steps } = state[o.status];
  const x = (i) => 6 + i * (88 / 3);
  return `<div class="way"><div class="track"><i style="width:${(step / 3) * 100}%"></i></div>
<span class="lorry" style="left:${x(step)}%">${truck(84, { a: '#ff385c', b: '#222', wheel: '#222' })}</span>
${steps.map((name, i) => `<div class="stop ${i < step ? 'done' : i === step ? 'now' : ''}" style="left:${x(i)}%"><u>${i < step ? icon.tick(13) : ''}</u><span>${name}</span></div>`).join('')}</div>`;
};
const goods = (o) => `<div class="goods">${o.items.map((i) => `<span class="rw" style="gap:8px">${mark(kindOf(i), 44)}<span class="col"><b class="num">${count(i.quantityOrdered)}</b><span class="cs mu">${i.product.name}</span></span></span>`).join('')}</div>`;
const roadCard = (o) => `<section class="card oa${o.status === 'APPROVED' ? ' need' : ''}">
<div class="rw" style="gap:24px"><div style="width:176px;flex:none"><h2>${o.poNumber}</h2><p class="mu">${count(total(o, 'quantityOrdered'))} pieces</p></div>${goods(o)}
<div style="margin-left:auto;text-align:right"><p class="amt">${money(o.totalAmount)}</p><p class="cs mu rw" style="gap:6px;justify-content:flex-end">${calendar}${dayOf(o)}</p></div>${button(o)}</div>
${road(o)}</section>`;
const screenA = bar('All', orders.map(roadCard).join(''));

const emptyA = bar('Finished', `<section class="card none">
<div class="park">${truck(220, { a: '#ff385c', b: '#222', wheel: '#222' })}<i></i></div><h2>No finished order yet</h2></section>`);

/* ---------- B: the list beside one order ---------- */
const listRow = (o, on) => `<div class="row${on ? ' on' : ''}"><div class="rw sb"><h3>${o.poNumber}</h3>${pill(o)}</div>
<div class="rw" style="gap:6px">${o.items.map((i) => mark(kindOf(i), 36)).join('')}<span class="cs mu" style="margin-left:6px">${count(total(o, 'quantityOrdered'))} pieces</span></div>
<div class="rw sb"><span class="cs mu">${dayOf(o)}</span><b class="num" style="font-weight:600">${money(o.totalAmount)}</b></div></div>`;
const list = (selected) => `<aside class="card list"><span class="search" style="width:auto">${search}Search by order number</span>${chips('All')}
${orders.map((o) => listRow(o, o.poNumber === selected)).join('')}</aside>`;

const fact = (k, v, sub) => `<div><p class="cs mu">${k}</p><p style="font-size:16px;font-weight:600">${v}</p><p class="cs mu">${sub}</p></div>`;
const dots = (o) => {
  const { step, steps } = state[o.status];
  return `<div class="steps">${steps.map((name, i) => `<span class="${i < step ? 'done' : i === step ? 'now' : ''}"><u>${i < step ? icon.tick(13) : i + 1}</u>${name}</span>`).join('<em></em>')}</div>`;
};
const figure = (k, v, color = '#222') => `<div><p class="cs mu">${k}</p><p class="num" style="font-size:20px;font-weight:600;color:${color}">${v}</p></div>`;
const drawn = (i, n) => `<div class="packs">${Array.from({ length: n }, () => pack(kindOf(i), 22)).join('')}<span class="cs mu">+${count(i.quantityOrdered - n)}</span></div>`;
const product = (i, figures, status = '', shown = 24) => `<section class="card pr"><div class="rw" style="gap:12px">${mark(kindOf(i), 44)}<div><h3>${i.product.name}</h3><p class="cs mu">${i.product.sku}</p></div></div>
${drawn(i, shown)}<div class="figs">${figures}</div>${status}</section>`;

const art = (items) => `<div class="rw" style="gap:18px;align-items:flex-end">${whiteTruck(184)}<div style="margin-bottom:6px">${packsBox(items, 28)}</div></div>`;
const fill = (...kinds) => Array.from({ length: 10 }, (_, i) => kinds[Math.floor((i * kinds.length) / 10)]);

const detail = (o, { top, facts, products, foot }) => `<section class="card det"><header class="rw sb dh"><div><h2>${o.poNumber}</h2><p class="mu">City Traders sent it on ${day(o.sentAt)}</p></div>${pill(o)}</header>
${top}<div class="facts">${facts}</div>${dots(o)}<div class="prs" style="grid-template-columns:repeat(${o.items.length},1fr)">${products}</div><footer class="ft" style="padding:14px 24px">${foot}</footer></section>`;

const po5 = orderOf('PO-5');
const po1 = orderOf('PO-1');
const address = (o) => fact('Deliver to', o.deliverTo.name, o.deliverTo.address);
const pieces = (o) => fact('Amount', money(o.totalAmount), `${count(total(o, 'quantityOrdered'))} pieces, ${o.items.length} products`);

const detail5 = detail(po5, {
  top: banner({ label: 'Waits for your answer', big: count(total(po5, 'quantityOrdered')), of: 'pieces to bring', art: art(fill('biscuit', 'mango')) }),
  facts: address(po5) + fact('Wanted by', weekday(po5.requestedDeliveryDate), 'In 3 days') + pieces(po5),
  products: po5.items.map((i) => product(i, figure('Pieces', count(i.quantityOrdered)) + figure('Your price', money(i.unitBuyingPrice)) + figure('Total', money(i.lineTotal)), '', 36)).join(''),
  foot: '<span class="b p">Answer PO-5</span>',
});

const good = total(po1, 'quantityGood');
const open = total(po1, 'quantityOutstanding');
const detail1 = detail(po1, {
  top: banner({ label: 'Still open', big: count(open), of: `of ${count(total(po1, 'quantityOrdered'))} pieces`, art: art(fill('mango', 'water', 'biscuit')) }),
  facts: address(po1) + fact('You promised', 'Today, 27 December', `${po1.receipts[0].grnNumber}: ${count(good)} good on ${day(po1.receipts[0].receivedAt)}`) + pieces(po1),
  products: po1.items.map((i) => product(i, figure('Ordered', count(i.quantityOrdered)) + figure('Good', count(i.quantityGood), '#067647') + figure('Broken', i.quantityDamaged, i.quantityDamaged ? '#c50000' : '#222'),
    i.quantityDamaged ? `<p class="st wn">${icon.warn(16)}${i.quantityOutstanding} still open</p>` : `<p class="st ok">${icon.tick(16)}All arrived</p>`, 24)).join(''),
  foot: '<span class="b">Open PO-1</span>',
});

const screenB = (no, body) => portalPage({ title: 'Purchase orders', line: 'From City Traders', body: `<div class="split">${list(no)}${body}</div>` });

const shadow = 'box-shadow:0 1px 6px rgba(0,0,0,.06)';
const css = `${portalCss}
h2{font-size:22px;font-weight:600;margin:0}h3{font-weight:600}
.card{background:#fff;border-radius:14px;${shadow};min-width:0;display:flex;flex-direction:column}
.chips{display:flex;gap:4px}.chips span{display:flex;align-items:center;gap:8px;height:36px;padding:0 14px;border-radius:99px;font-weight:500;color:#6a6a6a;white-space:nowrap}.chips span.on{background:#fdecf0;color:#c01240;font-weight:600}
.chips b{display:grid;place-items:center;width:18px;height:18px;border-radius:9px;background:#ff385c;color:#fff;font-size:11px}
.search{display:flex;align-items:center;gap:10px;width:260px;height:42px;padding:0 16px;border:1px solid #c1c1c1;border-radius:99px;color:#6a6a6a;background:#fff;flex:none}
.pill{height:26px;padding:0 12px;border-radius:99px;display:inline-flex;align-items:center;font-size:12px;font-weight:600;background:#fdecf0;color:#c01240;white-space:nowrap}.pill.ok{background:#e9f6ed;color:#067647}.pill.wait{background:#fff3dc;color:#8a4b00}
.amt{font-size:20px;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}.act{width:112px;flex:none}
.oa{flex:1;justify-content:space-between;padding:22px 28px 16px}.oa.need{background:#fff5f7}
.goods{display:flex;gap:24px;min-width:0}.goods .col{line-height:1.3;white-space:nowrap}.goods b{font-size:16px;font-weight:600}
.way{position:relative;height:108px;flex:none}.track{position:absolute;left:6%;right:6%;top:60px;height:12px;border-radius:99px;background:#ebebeb;overflow:hidden}.track i{position:absolute;left:0;top:0;bottom:0;background:#ffb3c0}
.track::after{content:'';position:absolute;left:0;right:0;top:5px;height:2px;background:repeating-linear-gradient(90deg,#fff 0 14px,transparent 14px 28px)}
.lorry{position:absolute;top:12px;transform:translateX(-50%)}
.stop{position:absolute;top:54px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:8px;white-space:nowrap;color:#6a6a6a}
.stop u{width:24px;height:24px;border-radius:12px;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.14);display:grid;place-items:center;text-decoration:none;z-index:1}
.stop.done{color:#222}.stop.done u{background:#fdecf0;color:#c01240}.stop.now{color:#222;font-weight:600}.stop.now u{background:#ff385c;box-shadow:0 0 0 4px #fdecf0}
.none{flex:1;align-items:center;justify-content:center;gap:24px}.park{display:flex;flex-direction:column;align-items:center}.park i{width:420px;height:12px;border-radius:99px;margin-top:-1px;background:repeating-linear-gradient(90deg,#ddd 0 26px,#ebebeb 26px 52px)}
.split{display:grid;grid-template-columns:316px 1fr;gap:16px;flex:1;min-height:0}
.list{padding:16px;gap:12px}.list .chips{display:grid;grid-template-columns:1fr 1fr}.list .chips span{justify-content:center;height:32px;padding:0 8px;font-size:13px;gap:6px}
.row{border-radius:14px;box-shadow:0 1px 8px rgba(0,0,0,.07);padding:16px;display:flex;flex-direction:column;gap:12px}.row.on{background:#fdecf0}.row.on .pill{background:#fff}.row h3{font-size:18px}
.det{overflow:hidden}.dh{padding:14px 24px;flex:none}.det .bnr{height:132px;padding:0 24px}
.facts{display:grid;grid-template-columns:1fr 1fr 1fr;padding:14px 24px;gap:16px;border-bottom:1px solid #ebebeb;flex:none}.facts>div+div{border-left:1px solid #ebebeb;padding-left:20px}
.steps{display:flex;align-items:center;gap:12px;padding:14px 24px;border-bottom:1px solid #ebebeb;flex:none}.steps span{display:flex;align-items:center;gap:8px;color:#6a6a6a;white-space:nowrap}.steps em{flex:1;height:2px;border-radius:2px;background:#ebebeb}
.steps u{width:26px;height:26px;border-radius:13px;background:#f2f2f2;display:grid;place-items:center;font-size:12px;font-weight:600;text-decoration:none}.steps .done{color:#222}.steps .done u{background:#fdecf0;color:#c01240}.steps .now{color:#222;font-weight:600}.steps .now u{background:#ff385c;color:#fff}
.prs{display:grid;gap:16px;padding:16px 24px;flex:1;min-height:0}.pr{padding:16px;gap:12px;justify-content:space-between;box-shadow:0 1px 8px rgba(0,0,0,.07)}
.packs{display:flex;flex-wrap:wrap;align-content:center;align-items:center;gap:5px 4px;flex:1;min-height:0;overflow:hidden}
.figs{display:flex;justify-content:space-between;gap:12px;border-top:1px solid #ebebeb;padding-top:10px;white-space:nowrap}
.det .ft{padding:14px 24px}.b{height:44px;font-size:15px;padding:0 22px}`;

export default {
  ...shared,
  base: shared.base + css,
  title: 'Supplier portal: purchase orders (18.3), Fresh Foods',
  note: 'Comes from: Purchase orders in the portal menu, Home, and a "new order" email. Both: Answer opens Yes or no (18.4), Open opens What arrived (18.5) or the order; chips and search filter here; Home, the company menu and Log out in the frame. A: each order is a card on a road. B: press an order on the left, it shows on the right.',
  variants: [
    { name: 'A: every order on its own road', html: screenA },
    { name: 'A: the "Finished" chip, nothing yet', html: emptyA },
    { name: 'B: the list beside one order (PO-5 waits for you)', html: screenB('PO-5', detail5) },
    { name: 'B: press PO-1, partly arrived', html: screenB('PO-1', detail1) },
  ],
};
