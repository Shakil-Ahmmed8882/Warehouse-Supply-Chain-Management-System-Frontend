// 10.6 Follow a purchase order, close it or cancel it. PO-1 is partly received, PO-6 accepted, PO-2 received.
// Words and controls follow FollowView.tsx, ArrivalPanel.tsx, NextStep.tsx, OrderPeople.tsx, order-history.ts,
// CloseOrderModal.tsx and CancelOrderModal.tsx. Owner's rule: close and cancel are centred multi-page windows
// (question, then result), with no scrolling inside. The result page is the shape of successError.tsx.
// Typed reasons are the examples of mock-data/commands/purchase-orders.close.json and cancel.json.
import { icon, packsBox, shared, whiteTruck } from './receive-window-kit.mjs';
import {
  button, count, day, history, kindOf, lines, money, orderCss, orderOf, orderPage, productMark, sidePanel,
  statusPill, steps, supplierOf, weekday,
} from './po-order-kit.mjs';

const partly = orderOf('PO-1');
const closed = { ...partly, status: 'CLOSED' };
const accepted = orderOf('PO-6');
const received = orderOf('PO-2');
const closeReason = 'Supplier cannot send the rest';
const cancelReason = 'Ordered by mistake';

const sum = (list, key) => list.reduce((n, item) => n + item[key], 0);
const totals = (o) => ({ ordered: sum(o.items, 'quantityOrdered'), good: sum(o.items, 'quantityGood'), damaged: sum(o.items, 'quantityDamaged'), outstanding: sum(o.items, 'quantityOutstanding') });
const owed = (o) => o.items.reduce((n, item) => n + Number(item.unitBuyingPrice) * item.quantityGood, 0);
const due = (o) => Math.max(owed(o) - Number(o.paidAmount), 0);
const nothingHere = (t) => t.good + t.damaged === 0;

const phoneIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.200 2 19.800 19.800 0 0 1-8.600-3.100 19.500 19.500 0 0 1-6-6A19.800 19.800 0 0 1 2.100 4.200 2 2 0 0 1 4.100 2h3a2 2 0 0 1 2 1.700c.1 1 .400 1.900.700 2.800a2 2 0 0 1-.500 2.100L8.100 9.900a16 16 0 0 0 6 6l1.300-1.300a2 2 0 0 1 2.100-.400c.9.300 1.800.600 2.800.700a2 2 0 0 1 1.700 2z"/></svg>';
const printBtn = button(`${icon.print(18)}Print`);
const pillOf = { ACCEPTED: statusPill('Accepted', 'ok'), PARTLY_RECEIVED: statusPill('Partly received'), CLOSED: statusPill('Closed', 'grey'), RECEIVED: statusPill('Received', 'ok') };

/* ---------- the words of the app ---------- */
const headline = (o) => {
  const t = totals(o);
  return nothingHere(t) ? 'Nothing is here yet' : `${count(t.good)} of ${count(t.ordered)} pieces are here`;
};
const sentence = (o) => {
  const t = totals(o);
  if (o.status === 'ACCEPTED') return `${o.supplier.name} promised ${weekday(o.promisedDeliveryDate)}.`;
  if (o.status === 'RECEIVED') return 'Everything has arrived.';
  if (o.status === 'CLOSED') return `${count(t.outstanding)} never arrived. The order is closed.`;
  return `${count(t.damaged)} were broken. ${o.supplier.name} can send ${count(t.outstanding)} more, or you stop waiting.`;
};
const boxesOf = (o) => {
  const t = totals(o);
  const none = nothingHere(t);
  return [
    ['good', none ? 'Good' : `${count(t.good)} good`, none ? 'Not here yet' : `Received in ${o.warehouse.name}`],
    ['bad', none ? 'Broken' : `${count(t.damaged)} broken`, none ? 'Not here yet' : t.damaged ? 'In quarantine' : 'Nothing broken'],
    ['rest', `${count(t.outstanding)} still to come`, o.status === 'CLOSED' ? 'Will not come' : t.outstanding ? `If ${o.supplier.name} sends them` : 'Nothing is missing'],
  ];
};
// The bar of ArrivalBar.tsx, to scale. A small part keeps a sliver so it can be seen.
const bar = (t, h = 28) => `<div class="bar" style="height:${h}px">${[['good', t.good], ['bad', t.damaged], ['rest', t.outstanding]].filter(([, n]) => n > 0).map(([k, n]) => `<span class="${k}" style="flex-grow:${n}"></span>`).join('')}</div>`;

const choicesOf = (o) => {
  const t = totals(o);
  const call = button(`${phoneIcon}Call ${supplierOf(o).contactPerson}`);
  if (o.status === 'ACCEPTED') return [
    ['Wait for the goods', `${o.supplier.name} promised ${weekday(o.promisedDeliveryDate)}.`, call],
    ['Stop the order', 'Nothing has arrived yet.', button('Cancel order')],
  ];
  if (o.status === 'PARTLY_RECEIVED') return [
    [`Wait for ${count(t.outstanding)} more`, 'The order stays open. New goods are received on this same order.', call],
    ['Stop waiting', `The order closes. You pay ${money(owed(o))} for ${count(t.good)} pieces.`, button('Close the order', 'p')],
  ];
  return [[o.status === 'CLOSED' ? 'The order is closed' : 'All goods are here', `You owe ${money(due(o))} for this order.`, button(`Open ${o.supplier.name}`)]];
};

const answerOf = (o) => {
  const on = ` for ${day(o.promisedDeliveryDate)}`;
  return o.acceptedVia === 'PORTAL' ? `Accepted in the portal${on}` : `Accepted by phone${on}, written down by ${o.responseRecordedBy.name}`;
};
const peopleOf = (o) => {
  const receipt = o.receipts.at(-1);
  return [
    [o.supplier.name, answerOf(o)],
    receipt ? [receipt.receivedBy.name, `Received it, ${receipt.grnNumber}`] : ['Nobody yet', 'Nothing is received'],
    [o.approvedBy.name, `Approved it on ${day(o.approvedAt)}`],
  ];
};
const initials = (name) => name.split(' ').map((w) => w[0]).slice(0, 2).join('');
const people = (o) => `<ul class="ppl">${peopleOf(o).map(([name, text]) => `<li><span class="av">${initials(name)}</span><div><p>${name}</p><span class="cs mu">${text}</span></div></li>`).join('')}</ul>`;

// History with the delivery, as order-history.ts tells it.
const trail = (o, opts) => {
  const receipts = o.receipts.map((r) => ({
    title: `${r.receivedBy.name} received ${count(sum(r.items, 'quantityArrived'))} pieces`,
    sub: `${count(sum(r.items, 'quantityGood'))} good, ${count(sum(r.items, 'quantityDamaged'))} broken, 26 December`,
  }));
  const end = o.status === 'CLOSED' ? [{ title: `${o.createdBy.name} closed it`, sub: `${closeReason}, 27 December` }] : [];
  const record = { ...o, statusHistory: o.statusHistory.filter((entry) => entry.toStatus !== 'CLOSED') };
  return history(record, { more: [...receipts, ...end], ...opts });
};

const banner = (o, { height, truckWidth, packSize }) => {
  const t = totals(o);
  const label = o.status === 'CLOSED' ? 'The order is closed' : o.status === 'ACCEPTED' ? 'Nothing is here yet' : `Arrived from ${o.supplier.name}`;
  const kinds = o.items.map(kindOf);
  const items = Array.from({ length: 10 }, (_, i) => kinds[Math.floor((i * kinds.length) / 10)]);
  if (t.damaged) items[9] = 'bad';
  return `<div class="bn"><div class="bnr" style="height:${height}px"><div style="padding-bottom:16px"><p class="lb">${label}</p><p class="nr"><b>${count(t.good)}</b><span>of ${count(t.ordered)} pieces are here</span></p></div>
<div class="art" style="gap:16px">${whiteTruck(truckWidth)}<div style="margin-bottom:6px">${packsBox(items, packSize)}</div></div></div><div class="road"></div></div>`;
};

/* ---------- A: what arrived on the left, what now on the right ---------- */
const pageA = (o, { overlay = '' } = {}) => orderPage(o, {
  pill: pillOf[o.status], actions: printBtn, overlay,
  body: `${steps(o)}<div class="splitA"><div class="stackA">
<section class="po-card">${banner(o, { height: 110, truckWidth: 126, packSize: 21 })}<div class="arr"><p style="font-size:16px;font-weight:600">${sentence(o)}</p>${bar(totals(o), 24)}
<ul class="boxes">${boxesOf(o).map(([k, title, text]) => `<li><i class="${k}"></i><div><p>${title}</p><span class="cs mu">${text}</span></div></li>`).join('')}</ul></div></section>
${lines(o)}
<section class="po-card who">${people(o)}<p class="paid"><span class="mu">Paid ${money(o.paidAmount)}</span><b>You owe ${money(due(o))}</b></p></section></div>
<div class="stackA">${sidePanel('What now?', choicesOf(o).map(([title, text, action]) => `<div class="nx"><p style="font-size:16px;font-weight:600">${title}</p><p class="mu">${text}</p><div class="po-foot">${action}</div></div>`).join(''))}${trail(o, { cls: 'fill' })}</div></div>`,
});

/* ---------- B: one card per product, then three cards: what now, money and people, history ---------- */
const prod = (o, item) => {
  const t = { good: item.quantityGood, damaged: item.quantityDamaged, outstanding: item.quantityOutstanding };
  const last = o.status === 'CLOSED' && t.outstanding ? 'will not come' : 'still to come';
  const state = nothingHere(t)
    ? `<p class="st mu">Not here yet</p>`
    : t.damaged || t.outstanding
      ? `<p class="st wn">${icon.warn(16)}${count(t.damaged)} broken, ${count(t.outstanding)} ${last}</p>`
      : `<p class="st ok">${icon.tick(16)}All here, nothing broken</p>`;
  return `<div class="prod"><div class="rw" style="gap:12px">${productMark(item)}<div class="col" style="flex:1"><h3>${item.product.name}</h3><span class="cs mu">${money(item.unitBuyingPrice)} each, ${money(item.lineTotal)}</span></div></div>
<p class="got"><b>${count(t.good)}</b><span class="mu">of ${count(item.quantityOrdered)} good</span></p>${bar(t, 12)}${state}</div>`;
};
const pageB = (o, { overlay = '' } = {}) => orderPage(o, {
  pill: pillOf[o.status], actions: printBtn, overlay,
  body: `${steps(o)}<section class="po-card">${banner(o, { height: 108, truckWidth: 124, packSize: 21 })}
<p class="say">${sentence(o)}</p><div class="prods" style="grid-template-columns:repeat(${o.items.length},1fr)">${o.items.map((item) => prod(o, item)).join('')}</div></section>
<div class="three">${sidePanel('What now?', choicesOf(o).map(([title, text, action]) => `<div class="choice"><p style="font-size:16px;font-weight:600">${title}</p><p class="mu">${text}</p><div class="po-foot">${action}</div></div>`).join(''))}
<section class="po-card po-side"><h3 class="po-st">Money and people</h3><dl class="cash"><div><dt>Order total</dt><dd>${money(o.totalAmount)}</dd></div><div><dt>Paid</dt><dd>${money(o.paidAmount)}</dd></div><div class="big"><dt>You owe</dt><dd>${money(due(o))}</dd></div></dl>${people(o)}</section>
${trail(o)}</div>`,
});

/* ---------- the windows: a question page, then a result page ---------- */
const modal = (width, inner) => `<div class="dim"></div><div class="wrap"><div class="win" style="width:${width}px">${inner}</div></div>`;
const ask = (width, title, line, body, foot) => modal(width, `<header><h2 class="t22">${title}</h2><p class="mu">${line}</p><span class="x">${icon.x(16)}</span></header>${body}<footer>${foot}</footer>`);
const done = (width, title, message, { extra = '', foot = '<span class="b soft wide">Close</span>' } = {}) => modal(width, `<div class="res"><span class="ok-mark">${icon.tick(56)}</span>
<div><p class="t22">${title}</p><p class="mu">${message}</p></div>${extra}<div class="resf">${foot}</div></div>`);
const field = (text) => `<div class="col" style="gap:6px"><p style="font-weight:600">Reason <span class="mu" style="font-weight:400">(optional)</span></p><div class="area">${text}<span class="caret"></span></div></div>`;
const rowsBox = (rows) => `<dl class="soft-box">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const tiles = (rows, hot) => `<div class="tiles">${rows.map(([k, v], i) => `<div class="tile${i === hot ? ' hot' : ''}"><span class="cs">${k}</span><b>${v}</b></div>`).join('')}</div>`;

// Close PO-1.
const t = totals(partly);
const short = partly.items.find((item) => item.quantityOutstanding > 0);
const closeRows = [['You keep', `${count(t.good)} pieces`], ['You pay', money(owed(partly))], [`${partly.supplier.name} sees`, 'The order is closed']];
const closeInfo = `<p class="info">${icon.warn(16)}<span>A closed order cannot be opened again. The ${count(t.damaged)} broken pieces stay in quarantine until you send them back.</span></p>`;
const closeFoot = button('Keep waiting') + button('Close the order', 'p');
const closeTitle = `Stop waiting for ${count(t.outstanding)} pieces?`;
const closeLine = `${partly.poNumber} from ${partly.supplier.name}`;
const askCloseA = ask(560, closeTitle, closeLine, `<div class="bn"><div class="bnr" style="height:104px"><div style="padding-bottom:12px"><p class="lb">Will not come</p><p class="nr"><b>${count(t.outstanding)}</b><span>of ${count(t.ordered)} pieces</span></p></div>
<div class="art" style="gap:14px">${whiteTruck(118)}<div style="margin-bottom:4px">${packsBox(Array(t.outstanding).fill(kindOf(short)), 20, 3)}</div></div></div><div class="road"></div></div>
<div class="wbd">${bar(t, 20)}${rowsBox(closeRows)}${field(closeReason)}${closeInfo}</div>`, closeFoot);
const askCloseB = ask(720, closeTitle, closeLine, `<div class="wbd"><div class="shortrow">${productMark(short, 52)}<div class="col" style="flex:1"><h3>${short.product.name}</h3><span class="cs mu">${count(short.quantityGood)} of ${count(short.quantityOrdered)} good, ${count(short.quantityDamaged)} broken, ${count(short.quantityOutstanding)} still to come</span></div>${packsBox(Array(short.quantityOutstanding).fill('bad'), 24, 6)}</div>
${tiles(closeRows, 1)}${field(closeReason)}${closeInfo}</div>`, closeFoot);
const doneCloseA = done(560, `${partly.poNumber} is closed.`, `You keep ${count(t.good)} pieces and pay ${money(owed(partly))}.`);
const doneCloseB = done(560, `${partly.poNumber} is closed.`, `${partly.supplier.name} sees that the order is closed.`, {
  extra: tiles([['You keep', `${count(t.good)} pieces`], ['You owe', money(due(closed))]], 1).replace('class="tiles"', 'class="tiles two-up"'),
  foot: `<span class="b soft wide">Close</span><span class="b p wide">Open ${partly.supplier.name}</span>`,
});

// Cancel PO-6.
const c = totals(accepted);
const water = accepted.items[0];
const cancelTitle = `Cancel ${accepted.poNumber}?`;
const cancelLine = `${accepted.supplier.name}, ${money(accepted.totalAmount)}`;
const cancelFoot = button('Keep it') + button('Cancel order', 'danger');
const cancelInfo = `<p class="info">${icon.warn(16)}<span>A cancelled order cannot be opened again.</span></p>`;
const askCancelA = ask(448, cancelTitle, cancelLine, `<div class="wbd">${cancelInfo}${field(cancelReason)}</div>`, cancelFoot);
const askCancelB = ask(560, cancelTitle, `${accepted.supplier.name} promised ${weekday(accepted.promisedDeliveryDate)}`, `<div class="wbd"><div class="shortrow">${productMark(water, 52)}<div class="col" style="flex:1"><h3>${water.product.name}</h3><span class="cs mu">${count(water.quantityOrdered)} pieces, nothing has arrived</span></div><b style="font-size:20px;font-weight:600">${money(accepted.totalAmount)}</b></div>
${field(cancelReason)}${cancelInfo}</div>`, cancelFoot);
const doneCancelA = done(448, `${accepted.poNumber} is cancelled.`, 'No goods are expected.');
const doneCancelB = done(560, `${accepted.poNumber} is cancelled.`, 'No goods are expected. The same products can go into a new order.', {
  foot: '<span class="b soft wide">Close</span><span class="b p wide">Copy into a new order</span>',
});

/* ---------- css ---------- */
const css = `${orderCss}
.splitA{display:grid;grid-template-columns:1fr 368px;gap:16px;align-items:stretch;flex:1;min-height:0}.stackA{display:flex;flex-direction:column;gap:16px;min-width:0}.fill{flex:1}
.po-steps{padding:11px 28px}.splitA .po-table td{height:50px;padding-top:3px;padding-bottom:3px}.splitA .po-total{padding:9px 24px 10px}.splitA .po-ch{padding-top:12px;padding-bottom:4px}
.arr{display:flex;flex-direction:column;gap:10px;padding:10px 24px 12px}
.bar{display:flex;gap:4px;border-radius:8px;overflow:hidden}.bar span{flex-basis:0;min-width:6px}.bar .good{background:#067647}.bar .bad{background:#c50000}.bar .rest{background:#dddddd}
.boxes{list-style:none;display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px}.boxes li{display:flex;gap:10px}.boxes i{width:12px;height:12px;border-radius:3px;margin-top:4px;flex:none}.boxes .good{background:#067647}.boxes .bad{background:#c50000}.boxes .rest{background:#dddddd}.boxes p{font-weight:600}
.ppl{list-style:none;display:flex;gap:20px}.ppl li{display:flex;align-items:center;gap:10px;flex:1;min-width:0}.ppl p{font-weight:600;line-height:1.3}.ppl .cs{display:block}
.av{width:36px;height:36px;border-radius:18px;background:#fdecf0;color:#c01240;display:grid;place-items:center;font-size:12px;font-weight:600;flex:none}
.who{padding:12px 24px;gap:8px}.paid{display:flex;justify-content:space-between;border-top:1px solid #ebebeb;padding-top:10px}.paid b{font-weight:600}
.nx{display:flex;flex-direction:column;gap:4px}.nx+.nx{border-top:1px solid #ebebeb;padding-top:14px;margin-top:2px}
.say{font-size:16px;font-weight:600;padding:9px 24px 0}
.prods{display:grid;gap:16px;padding:8px 24px 12px}.prod{border-radius:14px;box-shadow:0 1px 6px rgba(0,0,0,.06);padding:10px 16px;display:flex;flex-direction:column;gap:6px;min-width:0}
.got{display:flex;align-items:baseline;gap:8px}.got b{font-size:30px;font-weight:600;line-height:1.2}
.three{display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;flex:1;min-height:0;align-items:stretch}
.three .po-hist{gap:8px;padding-bottom:10px}.three .po-side{gap:8px;padding:12px 20px}.three .po-ch{padding-top:12px;padding-bottom:4px}.three .b{height:36px;font-size:14px}.three .po-foot{padding-top:4px}
.choice{display:flex;flex-direction:column;gap:2px;background:#f7f7f7;border-radius:14px;padding:8px 14px;line-height:1.35}
.three .ppl{flex-direction:column;gap:8px;border-top:1px solid #ebebeb;padding-top:10px}.three .ppl li{flex:none}
.cash{display:flex;flex-direction:column;gap:4px}.cash div{display:flex;justify-content:space-between;align-items:baseline}.cash dt{color:#6a6a6a}.cash dd{font-weight:600}.cash .big dt{color:#222;font-weight:600}.cash .big dd{font-size:20px}
.dim{position:absolute;inset:0;background:rgba(0,0,0,.5)}
.wrap{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.win{background:#fff;border-radius:20px;overflow:hidden;display:flex;flex-direction:column}
.win header{position:relative;padding:18px 64px 14px 32px}.t22{font-size:22px;font-weight:600;line-height:1.25;letter-spacing:-.3px}
.win .x{position:absolute;right:20px;top:20px;width:32px;height:32px;border-radius:16px;border:1px solid #ff385c;color:#ff385c;display:grid;place-items:center}
.wbd{display:flex;flex-direction:column;gap:14px;padding:18px 32px}
.win footer{display:flex;justify-content:flex-end;gap:12px;padding:16px 32px;border-top:1px solid #ebebeb}
.soft-box{background:#f7f7f7;border-radius:14px;padding:12px 20px;display:flex;flex-direction:column;gap:8px}.soft-box div{display:flex;justify-content:space-between;gap:16px}.soft-box dt{color:#6a6a6a}.soft-box dd{font-weight:600}
.area{height:76px;border:1px solid #ff385c;box-shadow:0 0 0 3px #fdecf0;border-radius:14px;padding:12px 16px;font-size:16px;margin:0 3px}.caret{display:inline-block;width:1px;height:18px;background:#ff385c;vertical-align:-3px;margin-left:1px}
.info{display:flex;gap:10px;color:#6a6a6a}
.shortrow{display:flex;align-items:center;gap:14px;border-radius:14px;box-shadow:0 1px 6px rgba(0,0,0,.08);padding:14px 16px}
.tiles{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px}.tiles.two-up{grid-template-columns:1fr 1fr;width:100%;text-align:left}.tile{background:#f7f7f7;border-radius:14px;padding:12px 16px;display:flex;flex-direction:column;gap:4px;color:#6a6a6a}.tile b{font-size:20px;font-weight:600;line-height:1.3;color:#222}.tile.hot{background:#fdecf0;color:#c01240}.tile.hot b{color:#c01240}
.b.danger{background:#c50000;border-color:#c50000;color:#fff}.b.soft{background:#f2f2f2;border-color:#f2f2f2}.b.wide{flex:1}
.res{display:flex;flex-direction:column;align-items:center;gap:24px;padding:36px 40px 28px;text-align:center}.ok-mark{width:112px;height:112px;border-radius:56px;background:#067647;color:#fff;display:grid;place-items:center}.resf{display:flex;gap:12px;width:100%}
`;

const from = 'Comes from the Purchase orders board (On the way, or Finished) and from the Arrivals pages.';
const top = '"Purchase orders" in the top bar goes back to the board. Print prints.';
const person = (o) => `"Call ${supplierOf(o).contactPerson}" dials ${supplierOf(o).phone}.`;
const partlyNote = `${from} ${top} ${person(partly)} "Close the order" opens the close window.`;
const askCloseNote = '"Keep waiting" and X shut the window, nothing changes. "Close the order" saves and moves to the result page. If the save fails, the reason shows in the window and nothing is lost.';
const doneCloseNote = '"Close" shuts the window on the same page, now Closed.';
const closedNote = `"Open ${partly.supplier.name}" opens the supplier. Print prints. A closed order cannot be opened again.`;
const acceptedNote = `${from} ${top} ${person(accepted)} "Cancel order" opens the cancel window.`;
const askCancelNote = '"Keep it" and X shut the window, nothing changes. "Cancel order" saves and moves to the result page. If the save fails, the reason shows in the window.';
const doneCancelNote = '"Close" shuts the window on the same page, now Cancelled, with "Copy into a new order".';
const receivedNote = `${from} "Open ${received.supplier.name}" opens the supplier. Print prints. A received order has no close button in the app.`;
const v = (name, html, note) => ({ name, note, css, html });

// Joined: the banner of A over the product row and tiles of B (both were ticked).
const askCloseJoined = ask(560, closeTitle, closeLine, `<div class="bn"><div class="bnr" style="height:104px"><div style="padding-bottom:12px"><p class="lb">Will not come</p><p class="nr"><b>${count(t.outstanding)}</b><span>of ${count(t.ordered)} pieces</span></p></div>
<div class="art" style="gap:14px">${whiteTruck(118)}<div style="margin-bottom:4px">${packsBox(Array(t.outstanding).fill(kindOf(short)), 20, 3)}</div></div></div><div class="road"></div></div>
<div class="wbd"><div class="shortrow">${productMark(short, 52)}<div class="col" style="flex:1"><h3>${short.product.name}</h3><span class="cs mu">${count(short.quantityGood)} of ${count(short.quantityOrdered)} good, ${count(short.quantityDamaged)} broken, ${count(short.quantityOutstanding)} still to come</span></div>${packsBox(Array(short.quantityOutstanding).fill('bad'), 24, 6)}</div>
${tiles(closeRows, 1)}${field(closeReason)}${closeInfo}</div>`, closeFoot);

export default {
  ...shared,
  section: 'po-follow',
  title: '10.6 Follow a purchase order, close or cancel it: version A and version B',
  note: 'Owner and manager only; staff get "no access". Close and cancel are centred windows: a question page, then a result page.',
  variants: [
    v('A. PO-1 partly received: the goods, "What now?" on the right', pageA(partly), partlyNote),
    v('B. PO-1 partly received: one card per product, three cards under it', pageB(partly), partlyNote),
    v('A. Close, page 1: what will not come', pageA(partly, { overlay: askCloseA }), askCloseNote),
    v('B. Close, page 1: the product that is short, what closing means', pageB(partly, { overlay: askCloseB }), askCloseNote),
    v('A. Close, page 2: done', pageA(closed, { overlay: doneCloseA }), doneCloseNote),
    v('B. Close, page 2: done, with what you owe', pageB(closed, { overlay: doneCloseB }), `${doneCloseNote} "Open ${partly.supplier.name}" goes to the supplier.`),
    v('A. After closing', pageA(closed), closedNote),
    v('B. After closing', pageB(closed), closedNote),
    v('A. PO-6 accepted, nothing here yet', pageA(accepted), acceptedNote),
    v('B. PO-6 accepted, nothing here yet', pageB(accepted), acceptedNote),
    v('A. Cancel, page 1: a short question', pageA(accepted, { overlay: askCancelA }), askCancelNote),
    v('B. Cancel, page 1: with the goods that will not come', pageB(accepted, { overlay: askCancelB }), askCancelNote),
    v('A. Cancel, page 2: done', pageA(accepted, { overlay: doneCancelA }), doneCancelNote),
    v('B. Cancel, page 2: done, order it again', pageB(accepted, { overlay: doneCancelB }), `${doneCancelNote} "Copy into a new order" opens a filled new order.`),
    v('A. PO-2 received: nothing left to do', pageA(received), receivedNote),
    v('B. PO-2 received: nothing left to do', pageB(received), receivedNote),
    v('Joined close window: A on top, B below', pageA(partly, { overlay: askCloseJoined }), askCloseNote),
  ],
};
