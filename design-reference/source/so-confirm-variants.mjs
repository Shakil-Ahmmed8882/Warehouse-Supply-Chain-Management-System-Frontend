// 13.3 Order waiting for a yes and 13.4 Confirm and reserve stock, SO-9: one page and its windows.
// A keeps the approved order page shape (po-order-kit). B is "the road": shelf, truck and shop on one stage.
// Records: assets/so-flow-data.json. The rice shelf A-04, batch B-O-2-2, is where the demo holds rice (SO-2, SO-6).
// Render A with --only 1,2,3,4,5,6 and B with --only 7,8,9,10,11,12.
import { icon, pack, shared, whiteTruck } from './receive-window-kit.mjs';
import {
  button, card, count, day, facts, head, history, lines, money, moment, person, productMark, resultBody,
  sheet, shopFront, sidePanel, soCss, soOf, soPage, statusPill, steps, stopItems, weekday, windowFoot, windowHead,
} from './so-order-kit.mjs';

const order = soOf('SO-9');
const item = order.items[0];
const { shop } = order;
const qty = item.quantityOrdered;
const free = item.available;
const rep = order.enteredBy.name;
const owner = 'Karim Ahmed';
const shelf = { code: 'A-04', batch: 'B-O-2-2', best: '23 August 2027' };
const use = Math.round(((Number(shop.due) + Number(order.totalAmount)) / Number(shop.creditLimit)) * 100);
const reason = 'The shop changed its mind';
// The demo has no short order: 4 free is an example, only to draw that state.
const shortFree = 4;
const missing = qty - shortFree;

const pill = statusPill('Pending');
const answers = button('Cancel order') + button(`Confirm ${order.soNumber}`, 'p');
const lineOfWindow = `${shop.name}, entered by ${rep}`;
const reasonArea = `<p class="f6">Why is it cancelled?</p><div class="area">${reason}<span class="caret"></span></div>`;
const hold = `Confirm and hold ${qty}`;
const shortWords = `Only ${shortFree} ${item.product.name} are free. To send less, cancel this order and enter a new one.`;
const shortFoot = button('Close') + button('Cancel order') + button(hold, 'off');

/* =============== A: the approved order page shape =============== */
const decision = sidePanel('Your decision', `<p class="mu">Confirm it and ${qty} packs of rice are held for ${shop.name}. Or cancel the order.</p>`, { foot: answers });
const hero = `<section class="po-card">${head(order, { label: `${rep} took an order from ${shop.name}`, height: 140 })}</section>`;
const bodyA = `${steps(order)}<div class="splitA"><div class="stackA">${hero}${lines(order, { drawn: 6 })}${facts(order, { cls: 'fill' })}</div>
<div class="stackA">${decision}${history(order, { more: [{ title: 'You decide', sub: `Wanted ${day(order.requestedDeliveryDate)}`, open: true }], cls: 'fill' })}</div></div>`;
const screenA = (overlay = '') => soPage(order, { pill, body: bodyA, overlay });

const slot = (size) => `<span style="width:${size}px;height:${size}px;border:2px dashed #ff385c;border-radius:6px;background:#fdecf0"></span>`;
const holdBox = (have) => `<div style="display:grid;grid-template-columns:repeat(3,26px);gap:6px;background:#fff;border-radius:8px;padding:8px;margin-bottom:6px">${Array.from({ length: qty }, (_, i) => (i < have ? pack('rice', 26) : slot(26))).join('')}</div>`;
const bannerA = ({ label, big, of, have }) => `<div class="bn"><div class="bnr"><div style="padding-bottom:14px"><p class="lb">${label}</p><p class="nr"><b>${big}</b><span>${of}</span></p></div>
<div class="art" style="gap:12px">${whiteTruck(128)}${holdBox(have)}</div></div><div class="road"></div></div>`;
const goodsBox = (right, sub) => `<div class="box"><div class="rw sb"><div class="rw" style="gap:12px">${productMark(item)}<div><p class="f6">${item.product.name}</p><p class="cs mu">${item.product.sku}, ${money(item.unitSellingPrice)} each</p></div></div>
<div style="text-align:right"><p class="f6">${right}</p><p class="cs mu">${sub}</p></div></div>
<div class="rw sb split"><p><span class="mu">From</span> Shelf ${shelf.code}, batch ${shelf.batch}</p><p><span class="mu">Best before</span> ${shelf.best}</p></div></div>`;
const questionA = ({ banner, content, foot }) => sheet(`${windowHead(`Confirm ${order.soNumber}`, lineOfWindow)}${banner}<div class="bd">${content}</div>${windowFoot(foot)}`);

const confirmA = questionA({
  banner: bannerA({ label: `Held for ${shop.name}`, big: `${qty} packs`, of: `of ${count(free)} free`, have: qty }),
  content: `${goodsBox(`${money(order.totalAmount)}`, `Wanted ${weekday(order.requestedDeliveryDate)}`)}
<p class="f6" style="margin-top:4px">What happens next</p>
${person('GC', `${order.warehouse.name} picks and packs it`, `${shop.name} will owe ${money(order.totalAmount)}. That uses ${use} percent of the ${money(shop.creditLimit)} limit.`)}`,
  foot: button('Cancel') + button(`${icon.tick(18)}${hold}`, 'p'),
});
const shortA = questionA({
  banner: bannerA({ label: 'Not enough stock', big: `${shortFree} packs`, of: `free, the order needs ${qty}`, have: shortFree }),
  content: `${goodsBox(`${missing} packs short`, `${shortFree} free in ${order.warehouse.name}`)}
<div class="note-wn">${icon.warn(20)}<p>${shortWords}</p></div>`,
  foot: shortFoot,
});
const doneA = sheet(`${resultBody({
  title: `${order.soNumber} is confirmed`,
  line: `${qty} packs of rice are held for ${shop.name}.`,
  content: `<div class="box rw" style="gap:14px">${productMark(item)}<div><p class="f6">Shelf ${shelf.code}, batch ${shelf.batch}</p><p class="mu">Next: picking at ${order.warehouse.name}</p></div></div>`,
})}${windowFoot(button('Close'))}`);

const askA = sheet(`${windowHead(`Cancel ${order.soNumber}?`, 'A cancelled order cannot be opened again.')}
${bannerA({ label: 'You are cancelling', big: money(order.totalAmount), of: `for ${qty} pieces`, have: qty })}
<div class="bd">${reasonArea}</div>${windowFoot(button('Keep the order') + button('Cancel order', 'p'))}`);
const goneA = sheet(`${resultBody({
  title: `${order.soNumber} is cancelled`,
  line: `Nothing goes to ${shop.name}.`,
  content: person('KA', owner, `Reason: ${reason}`),
})}${windowFoot(button('Close'))}`);

/* =============== B: the road from the shelf to the shop =============== */
// Every free pack of the shelf: the held ones are pink, missing ones are dashed pink places.
const shelfGrid = ({ total, held, short = 0, per, size, gap }) => `<div style="display:grid;grid-template-columns:repeat(${per},${size}px);gap:${gap}px">${Array.from({ length: total + short }, (_, i) => {
  const isMissing = short && i >= held && i < held + short;
  const isHeld = i < held;
  return `<span style="width:${size}px;height:${size}px;border-radius:5px;display:grid;place-items:center;background:${isHeld ? '#ff385c' : isMissing ? '#fdecf0' : '#fff3dc'};${isMissing ? 'border:2px dashed #ff385c' : ''}">${isMissing ? '' : isHeld ? `<span style="background:#fff;border-radius:3px;display:grid;place-items:center;width:${size - 4}px;height:${size - 4}px">${pack('rice', size - 6)}</span>` : pack('rice', size - 4)}</span>`;
}).join('')}</div>`;

const stageShelf = `<div style="background:#fff;border-radius:10px;padding:12px 14px;color:#222">
<div class="rw sb" style="margin-bottom:8px"><b style="font-weight:600">${order.warehouse.name}</b><span class="cs mu">${count(free)} packs free</span></div>
${shelfGrid({ total: 80, held: qty, per: 16, size: 19, gap: 4 })}
<p class="cs mu" style="margin-top:8px">${qty} in pink would be held</p></div>`;
const stageShop = `<div style="display:flex;flex-direction:column;align-items:center;gap:6px">${shopFront(190, { goods: ['rice', 'rice', 'rice'] })}<p style="font-weight:600;font-size:16px">${shop.name}</p><p class="cs" style="font-weight:500">${shop.area}, wanted today</p></div>`;
const stage = `<section class="po-card">
<div class="rw sb" style="padding:18px 24px"><div><p class="mu">${rep} took this order, ${moment(order.createdAt)}</p><p style="font-size:22px;font-weight:600;line-height:1.3">${shop.name} waits for your yes</p></div>
<div style="text-align:right"><p class="num" style="font-size:36px;font-weight:600;line-height:1.15">${money(order.totalAmount)}</p><p class="mu">${qty} packs of rice</p></div></div>
<div class="bn"><div class="scene">${stageShelf}<div class="mid">${whiteTruck(230)}</div>${stageShop}</div><div class="road"></div></div>
<div class="po-steps stops">${stopItems(order)}</div>
<div class="rw sb act"><p class="mu">Confirm it and ${qty} packs are held until they leave ${order.warehouse.name}.</p><div class="rw" style="gap:12px">${answers}</div></div></section>`;

const creditBar = `<div><div style="height:10px;border-radius:5px;background:#f2f2f2;overflow:hidden"><div style="width:${use}%;height:10px;background:#2f8a53"></div></div>
<p class="cs mu" style="margin-top:6px">With this order: ${use} percent of the ${money(shop.creditLimit)} limit</p></div>`;
const goodsCard = card('Products', `<div style="padding:4px 24px 20px;display:flex;flex-direction:column;gap:14px"><div class="rw sb"><div class="rw" style="gap:12px">${productMark(item)}<div><p class="f6">${item.product.name}</p><p class="cs mu">${qty} × ${money(item.unitSellingPrice)}</p></div></div><p class="f6 num">${money(item.lineTotal)}</p></div>
<div class="rw sb split"><p class="mu">Total</p><p class="num" style="font-size:22px;font-weight:600">${money(order.totalAmount)}</p></div></div>`);
const shopCard = card(shop.name, `<div style="padding:4px 24px 20px;display:flex;flex-direction:column;gap:12px"><div><p class="f6">${shop.contactPerson}, ${shop.phone}</p><p class="mu">${order.deliveryAddress}</p></div>
<p class="split"><span class="mu">Owes you now</span> <b style="font-weight:600">${money(shop.due)}</b></p>${creditBar}</div>`);
const bodyB = `${stage}<div class="three">${goodsCard}${shopCard}${history(order, { more: [{ title: 'You decide', open: true }] })}</div>`;
const screenB = (overlay = '') => soPage(order, { pill, body: bodyB, overlay });

const shopSide = (extra) => `<div class="box side">
<div style="display:flex;justify-content:center">${shopFront(150, { goods: ['rice', 'rice', 'rice'], awning: '#ff385c', stripe: '#fdecf0' })}</div>
<div><p class="f6">${shop.name}</p><p class="cs mu">${shop.contactPerson}, ${shop.phone}</p></div>
<div class="rw sb split"><p class="mu">Order total</p><p class="num" style="font-size:20px;font-weight:600">${money(order.totalAmount)}</p></div>${extra}</div>`;
const shelfSide = ({ title, grid, keys }) => `<div class="box" style="flex:1"><div><p style="font-size:20px;font-weight:600;line-height:1.3">${title}</p><p class="cs mu">Shelf ${shelf.code}, batch ${shelf.batch}, best before ${shelf.best}</p></div>
${grid}<div class="rw" style="gap:24px">${keys.map(([color, text, dashed]) => `<span class="rw" style="gap:8px"><i style="width:14px;height:14px;border-radius:4px;background:${color};${dashed ? 'border:2px dashed #ff385c' : ''}"></i>${text}</span>`).join('')}</div>
<p class="cs mu split">Goods that expire first are held first.</p></div>`;
const questionB = ({ left, right, under = '', foot }) => sheet(`${windowHead(`Confirm ${order.soNumber}`, lineOfWindow)}<div class="bd"><div class="rw" style="gap:16px;align-items:stretch">${left}${right}</div>${under}</div>${windowFoot(foot)}`, { width: 920 });

const confirmB = questionB({
  left: shelfSide({
    title: `Hold ${qty} of the ${count(free)} ${item.product.name}`,
    grid: shelfGrid({ total: free, held: qty, per: 20, size: 22, gap: 4 }),
    keys: [['#ff385c', `${qty} for ${shop.name}`], ['#fff3dc', `${count(free - qty)} free after that`]],
  }),
  right: shopSide(creditBar),
  foot: button('Cancel') + button(`${icon.tick(18)}${hold}`, 'p'),
});
const shortB = questionB({
  left: shelfSide({
    title: `Only ${shortFree} of ${qty} ${item.product.name} are free`,
    grid: `${shelfGrid({ total: shortFree, held: shortFree, short: missing, per: 20, size: 22, gap: 4 })}`,
    keys: [['#ff385c', `${shortFree} free`], ['#fdecf0', `${missing} missing`, true]],
  }),
  right: shopSide(creditBar),
  under: `<div class="note-wn">${icon.warn(20)}<p>${shortWords}</p></div>`,
  foot: shortFoot,
});
const trip = `<div class="box rw" style="justify-content:space-between;gap:20px;padding:16px 24px"><div><p class="f6">Shelf ${shelf.code}</p><p class="cs mu">${qty} packs held</p><div class="rw" style="gap:4px;margin-top:8px">${Array.from({ length: qty }, () => pack('rice', 24)).join('')}</div></div>
<div style="flex:1;display:flex;flex-direction:column;align-items:center">${whiteTruckPink(96)}<div class="road" style="align-self:stretch;border-radius:4px"></div></div>
<div style="display:flex;flex-direction:column;align-items:center;gap:4px">${shopFront(90, { goods: ['rice', 'rice', 'rice'], awning: '#ff385c', stripe: '#fdecf0' })}<p class="cs mu">${shop.name}</p></div></div>`;
function whiteTruckPink(width) {
  return `<div style="background:#ff385c;border-radius:10px;padding:6px 10px">${whiteTruck(width)}</div>`;
}
const doneB = sheet(`${resultBody({
  title: `${qty} packs are held`,
  line: `${order.soNumber} is confirmed. Picking is next.`,
  content: trip,
})}${windowFoot(button('Close'))}`);

const askB = sheet(`${windowHead(`Cancel ${order.soNumber}?`, 'A cancelled order cannot be opened again.')}
<div class="bd"><div class="box rw" style="gap:14px">${shopFront(84, { goods: ['rice', 'rice', 'rice'], awning: '#ff385c', stripe: '#fdecf0' })}<div style="flex:1"><p class="f6">${shop.name}</p><p class="mu">${qty} × ${item.product.name}</p></div><p class="num" style="font-size:20px;font-weight:600">${money(order.totalAmount)}</p></div>
${reasonArea}</div>${windowFoot(button('Keep the order') + button('Cancel order', 'p'))}`, { width: 560 });
const goneB = sheet(`${resultBody({
  title: `${order.soNumber} is cancelled`,
  line: `Nothing goes to ${shop.name}.`,
  content: `<div class="box" style="gap:4px"><p class="f6">${reason}</p><p class="mu">${owner}</p></div>`,
})}${windowFoot(button('Close'))}`, { width: 560 });

/* =============== css and notes =============== */
const css = soCss;
const cssB = `${soCss}
.scene{height:248px;display:flex;align-items:flex-end;gap:24px;padding:0 28px}.scene>div:first-child{margin-bottom:12px}.mid{flex:1;display:flex;justify-content:center}.scene>div:last-child{margin-bottom:4px}
.stops{display:flex;padding:14px 24px 10px}
.act{padding:8px 24px 18px}
.three{display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;flex:1;min-height:0}
.box.side{width:272px;flex:none;justify-content:space-between}`;

const from = 'Comes from: a row of Sales orders (13.1) or the dashboard "Confirm".';
const goes = `"Confirm ${order.soNumber}" opens the confirm window. "Cancel order" opens the cancel window. "Sales orders" goes back to the list, the shop name opens the shop. A staff member sees no Confirm button, only "A manager says yes"; the person who entered it keeps "Cancel order". The same confirm window opens from the list.`;
const frames = (tag, screen, style, pageName, windows) => [
  { name: `${tag}: ${pageName}`, note: `${from} ${goes}`, css: style, html: screen() },
  { name: `${tag}: confirm, the question`, note: `Cancel and X close it, nothing changes. "${hold}" goes to the result. Above the credit limit a required reason field is added here.`, css: style, html: screen(windows[0]) },
  { name: `${tag}: confirm, the result`, note: 'Close shows the confirmed order.', css: style, html: screen(windows[1]) },
  { name: `${tag}: stock is short (example numbers, the demo has no short order)`, note: 'The confirm button is off. "Cancel order" opens the cancel window, Close returns to the order.', css: style, html: screen(windows[2]) },
  { name: `${tag}: cancel, the reason`, note: '"Keep the order" closes it. "Cancel order" needs a reason and goes to the result.', css: style, html: screen(windows[3]) },
  { name: `${tag}: cancel, the result`, note: 'Close shows the cancelled order.', css: style, html: screen(windows[4]) },
];

// The same window when the shop would pass its credit limit (example numbers): the app asks for a reason.
const owes = 49000;
const exposure = owes + Number(order.totalAmount);
const overBar = `<div><div style="height:10px;border-radius:5px;background:#f0b429"></div><p class="cs mu" style="margin-top:6px">With this order: ${money(exposure)}, above the ${money(shop.creditLimit)} limit</p></div>`;
const overB = questionB({
  left: shelfSide({
    title: `Hold ${qty} of the ${count(free)} ${item.product.name}`,
    grid: shelfGrid({ total: free, held: qty, per: 20, size: 18, gap: 4 }),
    keys: [['#ff385c', `${qty} for ${shop.name}`], ['#fff3dc', `${count(free - qty)} free after that`]],
  }),
  right: shopSide(overBar),
  under: `<div class="note-wn">${icon.warn(20)}<p>This order takes ${shop.name} to ${money(exposure)}, above the limit of ${money(shop.creditLimit)}. Give a reason to confirm it.</p></div><p class="f6" style="margin-top:12px">Why do you confirm it?</p><div class="area" style="margin-top:8px">They pay the old bill on Thursday<span class="caret"></span></div>`,
  foot: button('Cancel') + button(`${icon.tick(18)}${hold}`, 'p'),
});
export default {
  ...shared,
  section: 'so-confirm',
  title: '13.3 and 13.4: SO-9 waits for a yes. A: order page shape. B: the road',
  note: `${from} Confirm and Cancel always open a centred window: question, then result. A is frames 01 to 06, B is frames 07 to 12.`,
  variants: [
    ...frames('A', screenA, css, 'order page, "Your decision" on the right', [confirmA, doneA, shortA, askA, goneA]),
    ...frames('B', screenB, cssB, 'shelf, truck and shop on one stage', [confirmB, doneB, shortB, askB, goneB]),
    { name: 'Joined: the shop is over its limit (example numbers)', note: 'The app asks for a reason before it confirms.', css: cssB, html: screenA(overB) },
    { name: 'Joined: confirm, the question', note: 'The picked window over the picked page.', css: cssB, html: screenA(confirmB) },
    { name: 'Joined: cancel, the reason', note: 'The picked window over the picked page.', css: cssB, html: screenA(askB) },
  ],
};
