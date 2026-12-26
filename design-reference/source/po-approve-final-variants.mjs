// 10.4 Approve or send back, PO-4: the one final design after the owner's pick (version A, changed).
// Approve and send back always open a multi-page window, from the order page and from the list.
// The list is version B "one road" of po-list-variants.mjs. Records: assets/po-flow-data.json.
import list from './po-list-variants.mjs';
import { banner, icon, packsBox, shared, whiteTruck } from './receive-window-kit.mjs';
import {
  button, count, facts, head, history, lines, money, orderCss, orderOf, orderPage, productMark,
  sidePanel, statusPill, supplierOf, weekday,
} from './po-order-kit.mjs';

const order = orderOf('PO-4');
const supplier = supplierOf(order);
const item = order.items[0];
const maker = order.createdBy.name.split(' ')[0];
const owner = 'Karim Ahmed';
const reason = 'Too many';
const quickReasons = ['Too many', 'Wrong price', 'Other supplier'];

const answers = button(`Send back to ${maker}`) + button(`Approve ${order.poNumber}`, 'p');

/* ---------- the order page: version A, two buttons in "Your decision" ---------- */
const decision = sidePanel('Your decision', `<p class="mu">Approve it, then you call ${supplier.name}. Or send it back and it becomes a draft again.</p>`, { foot: answers });
const hero = `<section class="po-card">${head(order, { label: `${order.createdBy.name} asks you to buy`, height: 184, truckWidth: 140, packSize: 22 })}</section>`;
const body = `<div class="splitA"><div class="stackA">${hero}${lines(order, { drawn: 56 })}${facts(order, { cls: 'fill' })}</div>
<div class="stackA">${decision}${history(order, { more: [{ title: 'You decide', open: true }], cls: 'fill' })}</div></div>`;
const orderScreen = (overlay = '') => orderPage(order, { pill: statusPill('Waiting for approval'), body, overlay });

/* ---------- the window ---------- */
const sheet = (inner) => `<div class="dim"><div class="wd">${inner}<span class="cl">${icon.x(16)}</span></div></div>`;
const step = ({ title, line, label, content, foot }) => sheet(`<header class="mh"><h2>${title}</h2><p class="bm mu">${line}</p></header>
${banner({ label, big: money(order.totalAmount), of: `for ${count(order.piecesOrdered)} pieces`, art: `<div class="rw" style="gap:12px;align-items:flex-end">${whiteTruck(128)}<div style="margin-bottom:6px">${packsBox(Array(10).fill('soap'), 22)}</div></div>` })}
<div class="bd">${content}</div><footer class="ft">${foot}</footer>`);
const result = ({ title, line, content, foot }) => sheet(`<div class="done"><i>${icon.tick(48)}</i><div><h2>${title}</h2><p class="bm mu">${line}</p></div>${content}</div><footer class="ft">${foot}</footer>`);

const person = (letters, name, sub) => `<div class="box rw" style="gap:14px"><i class="who">${letters}</i><div><p class="f6">${name}</p><p class="mu">${sub}</p></div></div>`;

const approve = step({
  title: `Approve ${order.poNumber}`,
  line: `${supplier.name}, asked by ${order.createdBy.name}`,
  label: 'You would pay',
  content: `<div class="box"><div class="rw sb"><div class="rw" style="gap:12px">${productMark(item)}<div><p class="f6">${item.product.name}</p><p class="cs mu">${item.product.sku}</p></div></div>
<div style="text-align:right"><p class="f6">${count(item.quantityOrdered)} pieces</p><p class="cs mu">${money(item.unitBuyingPrice)} each</p></div></div>
<div class="rw sb split"><p><span class="mu">Deliver to</span> ${order.warehouse.name} (${order.warehouse.code})</p><p><span class="mu">Wanted by</span> ${weekday(order.requestedDeliveryDate)}</p></div></div>
<p class="f6" style="margin-top:4px">What happens next</p>
${person('MH', `You call ${supplier.name}`, `${supplier.contactPerson}, ${supplier.phone}. They have no portal, so you write their answer down.`)}`,
  foot: button('Cancel') + button(`${icon.tick(18)}Approve ${order.poNumber}`, 'p'),
});

const approvedResult = result({
  title: `${order.poNumber} is approved`,
  line: `Call ${supplier.name} next.`,
  content: person('MH', supplier.contactPerson, `${supplier.name}, ${supplier.phone}`),
  foot: button('Close') + button('Record the supplier\'s answer', 'p'),
});

const sendBack = step({
  title: `Send ${order.poNumber} back to ${maker}`,
  line: 'It becomes a draft again. Nothing goes to the supplier.',
  label: 'You are sending back',
  content: `<p class="f6">Tell ${maker} why</p><div class="area">${reason}<span class="caret"></span></div>
<div class="rw" style="gap:8px">${quickReasons.map((t) => `<span class="qr${t === reason ? ' on' : ''}">${t}</span>`).join('')}</div>`,
  foot: button('Cancel') + button(`Send back to ${maker}`, 'p'),
});

const sentBackResult = result({
  title: `${order.poNumber} went back to ${maker}`,
  line: 'It is a draft again.',
  content: person('NR', order.createdBy.name, `Reason from ${owner}: ${reason}`),
  foot: button('Close'),
});

/* ---------- the list: version B "one road", with the two buttons on the waiting row ---------- */
const road = list.variants[2];
const marker = '<div class="lane need">';
const at = road.html.indexOf(marker);
if (at < 0) throw new Error('The waiting row of the road list was not found.');
const listHtml = road.html.slice(0, at) + road.html.slice(at).replace('<div class="track">', `<div class="track"><span class="acts">${answers}</span>`);
// The window sits inside the page frame, so it goes before the frame's closing tag.
const listWith = (overlay) => `${listHtml.slice(0, -'</div>'.length)}${overlay}</div>`;

/* ---------- css ---------- */
const windowCss = `.dim{position:absolute;inset:0;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;z-index:5}
.wd{position:relative;width:768px;background:#fff;border-radius:20px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 4px 20px rgba(0,0,0,.14)}
.wd h2{font-size:22px;font-weight:600;line-height:1.25;letter-spacing:-.3px;margin:0 0 2px}
.wd .lb{font-size:16px;font-weight:500}.wd .nr{white-space:nowrap}.wd .nr b{font-size:48px}
.wd .bd{gap:12px;padding:20px 32px 24px}
.wd .b{height:48px;font-size:16px;padding:0 24px}
.box{border-radius:14px;box-shadow:0 1px 8px rgba(0,0,0,.09);padding:16px;display:flex;flex-direction:column;gap:12px;background:#fff}.box.rw{flex-direction:row;align-items:center}
.split{border-top:1px solid #ebebeb;padding-top:12px}
.f6{font-weight:600;font-size:16px;line-height:1.35}
.who{width:44px;height:44px;border-radius:22px;background:#f7ede3;color:#a8672b;display:grid;place-items:center;font:600 13px Roboto;flex:none}
.area{height:96px;border:1px solid #ff385c;box-shadow:0 0 0 3px #fdecf0;border-radius:14px;padding:12px 16px;font-size:16px;background:#fff}.caret{display:inline-block;width:1px;height:18px;background:#ff385c;vertical-align:-3px;margin-left:1px}
.qr{height:36px;padding:0 16px;border-radius:99px;border:1px solid #ddd;display:inline-flex;align-items:center;white-space:nowrap}.qr.on{background:#fdecf0;border-color:#fdecf0;color:#c01240;font-weight:600}
.done{display:flex;flex-direction:column;align-items:center;gap:20px;text-align:center;padding:40px 32px 28px}.done>i{width:96px;height:96px;border-radius:48px;background:#2f8a53;color:#fff;display:grid;place-items:center}.done h2{font-size:28px}.done .box{align-self:stretch;text-align:left}
`;
const pageCss = `${orderCss}
.splitA{display:grid;grid-template-columns:1fr 384px;gap:16px;flex:1;min-height:0}.stackA{display:flex;flex-direction:column;gap:16px;min-width:0}.fill{flex:1}
.po-side .po-foot{gap:10px}.po-side .b{padding:0 18px}
${windowCss}`;
const listCss = `${road.css}
.track{position:relative}.acts{position:absolute;right:0;top:50%;transform:translateY(-50%);display:flex;gap:10px;z-index:2}.acts .b{height:40px;font-size:14px;padding:0 18px}
${windowCss}`;

const note = `Comes from: the dashboard "Approve" button, a row of Purchase orders, or the order page. "Approve ${order.poNumber}" and "Send back to ${maker}" always open the same window, from the list and from the order page. Cancel or X closes it and nothing changes. Close on the last page shows the page or list behind, already updated. "Record the supplier's answer" opens the phone answer panel. The row opens the order page. A manager above the limit sees "The owner decides" and no buttons.`;

export default {
  ...shared,
  section: 'po-approve',
  title: '10.4 Approve or send back, PO-4: final design',
  note: 'Comes from: the dashboard "Approve" button, a list row, or the order page. Both buttons always open the same window. Close returns to where you were; the row opens the order.',
  variants: [
    { name: 'Order page: two buttons in "Your decision", both open a window', note, css: pageCss, html: orderScreen() },
    { name: 'Approve, page 1: confirm', note: `Cancel closes. Approve ${order.poNumber} goes to page 2.`, css: pageCss, html: orderScreen(approve) },
    { name: 'Approve, page 2: result', note: 'Close shows the approved order. Record the supplier\'s answer opens the phone answer panel.', css: pageCss, html: orderScreen(approvedResult) },
    { name: 'Send back, page 1: the reason', note: `Cancel closes. Send back to ${maker} goes to page 2.`, css: pageCss, html: orderScreen(sendBack) },
    { name: 'Send back, page 2: result', note: 'Close shows the order as a draft again.', css: pageCss, html: orderScreen(sentBackResult) },
    { name: 'Purchase orders, one road: the same two buttons on the waiting row', note, css: listCss, html: listWith('') },
    { name: 'The same Approve window, opened over the list', note: 'Cancel closes it and the list is as before.', css: listCss, html: listWith(approve) },
  ],
};
