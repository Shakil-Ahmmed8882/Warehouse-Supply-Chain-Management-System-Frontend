// 13.5 Delivered order: the locked order page shape (so-confirm A) after the goods arrive.
// A: the banner counts the money still due. B: the banner is the proof of delivery, the money is the invoice paper.
// Records: assets/so-flow-data.json (SO-2 to pay, SO-1 paid, SO-3 on the road).
// Render A with --only 1,2,3,4,5 and B with --only 6,7,8,9,10.
import { icon, pack, shared, whiteTruck } from './receive-window-kit.mjs';
import {
  button, card, count, day, factList, facts, head, history, kindOf, lines, money, moment, productMark,
  resultBody, sheet, shopFront, sidePanel, soCss, soOf, soPage, statusPill, steps, weekday, windowFoot, windowHead,
} from './so-order-kit.mjs';

const toPay = soOf('SO-2');
const paidOne = soOf('SO-1');
const road = soOf('SO-3');

const left = (o) => Number(o.totalAmount) - Number(o.amountPaid);
const invoiceOf = (o) => o.invoices.find((i) => i.isCurrent).invoiceNumber;
const clock = (iso) => moment(iso).split(', ')[1];
const share = (o) => Math.round((Number(o.amountPaid) / Number(o.totalAmount)) * 100);
const isDelivered = (o) => o.status === 'DELIVERED';
const today = 'Sunday 27 December';

/* ---------- shared by A and B ---------- */
const pillOf = (o) => (isDelivered(o) ? statusPill('Delivered', 'ok') : statusPill('Out for delivery'));
const productsOf = (o) => {
  const table = lines(o, { drawn: 6 });
  return isDelivered(o) ? table.replace('<th>Pieces</th>', '<th>Pieces taken</th>') : table;
};
// The same rows as the waiting page, plus who brought it; two across so the page still fits.
const rowsOf = (o, { delivery }) => {
  const rows = factList(o).filter(([k]) => k !== 'Invoice');
  if (!delivery) return rows;
  const note = rows.pop();
  return [
    ...rows,
    ['Brought by', o.delivery.assignedTo.name],
    isDelivered(o) ? ['Delivered', moment(o.deliveredAt)] : ['Left', moment(o.delivery.dispatchedAt)],
    note,
  ];
};
const detailsOf = (o, opts) => facts(o, { cls: 'fill two-facts', rows: rowsOf(o, opts) });
const historyCard = (o) => {
  const more = !isDelivered(o)
    ? [{ title: `On the way to ${o.shop.name}`, open: true }]
    : o.paymentStatus === 'PAID'
      ? []
      : [{ title: `${money(left(o))} to collect by ${day(o.dueDate)}`, open: true }];
  return history(o, { more, cls: 'fill' });
};
const pageOf = (o, { hero, panel, delivery }, overlay = '') => soPage(o, {
  pill: pillOf(o),
  body: `${steps(o)}<div class="splitA"><div class="stackA">${hero}${productsOf(o)}${detailsOf(o, { delivery })}</div>
<div class="stackA">${panel}${historyCard(o)}</div></div>`,
  overlay,
});
const invoiceButton = button('Invoice');
const payButton = button('Record payment', 'p');
const tickDot = (size = 44) => `<span style="width:${size}px;height:${size}px;border-radius:${size / 2}px;background:#2f8a53;color:#fff;display:grid;place-items:center;flex:none">${icon.tick(Math.round(size * 0.55))}</span>`;
const bar = (percent) => `<div style="height:12px;border-radius:6px;background:${percent === 100 ? '#2f8a53' : '#fff3dc'};overflow:hidden"><div style="width:${percent}%;height:12px;background:#2f8a53"></div></div>`;
const moneyRow = (k, v, strong = false) => `<div class="rw sb"><span class="mu">${k}</span><span class="num" style="font-weight:600;${strong ? 'font-size:20px' : ''}">${v}</span></div>`;
const goodsOf = (o) => o.items.map(kindOf);

/* =============== A: the banner counts the money =============== */
const heroA = (o) => {
  const paid = o.paymentStatus === 'PAID';
  const content = !isDelivered(o)
    ? { label: `${o.delivery.assignedTo.name} is bringing it to ${o.shop.name}`, of: `for ${count(o.pieces)} pieces` }
    : paid
      ? { label: `${o.shop.name} took all ${count(o.pieces)} and paid`, big: money(o.amountPaid), of: 'paid in full' }
      : { label: `${o.shop.name} took all ${count(o.pieces)}. Still to pay`, big: money(left(o)), of: `of ${money(o.totalAmount)}` };
  return `<section class="po-card">${head(o, { ...content, height: 132 })}</section>`;
};
const panelA = (o) => {
  if (!isDelivered(o)) {
    return sidePanel('On the road', `<p class="mu">Left ${o.warehouse.name} at ${clock(o.delivery.dispatchedAt)}. Nothing is owed until the goods arrive.</p>${moneyRow('Invoice', invoiceOf(o))}`, { foot: invoiceButton });
  }
  if (o.paymentStatus === 'PAID') {
    return sidePanel('Paid in full', `<div class="rw" style="gap:14px">${tickDot()}<p class="mu">Nothing waits for you on this order.</p></div>${bar(100)}${moneyRow('Paid', money(o.amountPaid), true)}${moneyRow('Invoice', invoiceOf(o))}`, { foot: invoiceButton });
  }
  return sidePanel('Collect the money', `${bar(share(o))}${moneyRow('Paid', money(o.amountPaid))}${moneyRow('Still to pay', money(left(o)), true)}${moneyRow('Last day to pay', weekday(o.dueDate))}${moneyRow('Invoice', invoiceOf(o))}`, { foot: invoiceButton + payButton });
};
const screenA = (o, overlay = '') => pageOf(o, { hero: heroA(o), panel: panelA(o), delivery: true }, overlay);

/* ---------- the payment window ---------- */
const field = (label, value, { unit = '', ghost = false } = {}) => `<label class="fd"><span>${label}</span><i style="gap:10px;${ghost ? 'color:#929292' : ''}">${unit ? `<span class="mu">${unit}</span>` : ''}${value}</i></label>`;
const methods = `<div class="fd"><span>How did they pay?</span><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${['Cash', 'bKash', 'Nagad', 'Bank transfer'].map((m, i) => `<div class="choice${i === 0 ? ' on' : ''}"><u></u>${m}</div>`).join('')}</div></div>`;
const amount = field('How much did they pay?', count(left(toPay)), { unit: 'BDT' });
const when = `<div class="two">${field('Paid on', '27 December 2026')}${field('Reference <em>(optional)</em>', 'bKash transaction ID', { ghost: true })}</div>`;
const writeOnly = '<p class="cs mu">StockFlow only writes the payment down.</p>';
const payFoot = windowFoot(button('Cancel') + button('Save payment', 'p'));
const saved = {
  title: `${money(left(toPay))} saved`,
  line: `${money(left(toPay))} to ${toPay.soNumber}. ${toPay.shop.name} now owes BDT 0.`,
};

const glass = `<div style="display:flex;flex-direction:column;align-items:center;gap:8px">
<div style="width:132px;height:176px;border-radius:6px 6px 18px 18px;background:#e9f6ed;box-shadow:0 1px 8px rgba(0,0,0,.09);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px">
<b class="num" style="font-size:18px;font-weight:600">${money(left(toPay))}</b><span class="cs" style="color:#067647">Paid in full</span></div>
<p class="f6">${toPay.soNumber}</p><p class="cs mu">Pay by ${day(toPay.dueDate)}</p></div>`;
const askA = sheet(`${windowHead(`Payment from ${toPay.shop.name}`, `${toPay.soNumber}, invoice ${invoiceOf(toPay)}`)}
<div class="bn"><div class="bnr" style="height:120px"><div style="padding-bottom:12px"><p class="lb">${toPay.shop.name} owes</p><p class="nr"><b>${money(left(toPay))}</b><span>on ${toPay.soNumber}</span></p></div>
<div class="art" style="gap:14px">${shopFront(100, { goods: goodsOf(toPay) })}</div></div><div class="road"></div></div>
<div class="bd"><div style="display:grid;grid-template-columns:1fr 280px;gap:24px">
<div style="display:flex;flex-direction:column;gap:14px">${amount}${methods}${when}</div>
<div class="box" style="align-items:center;justify-content:space-between"><div style="text-align:center"><p class="f6">The money fills ${toPay.soNumber} first</p><p class="cs mu">Tap another order to start there</p></div>${glass}
<div class="rw sb split" style="align-self:stretch"><span>Owes after that</span><span class="num f6">BDT 0</span></div></div></div>${writeOnly}</div>${payFoot}`, { width: 768 });
const doneA = sheet(`${resultBody({
  ...saved,
  content: `<div class="box rw" style="gap:14px">${shopFront(84, { goods: goodsOf(toPay), awning: '#ff385c', stripe: '#fdecf0' })}<div style="flex:1"><p class="f6">${toPay.shop.name}</p><p class="mu">${toPay.soNumber} is paid</p></div>${tickDot(36)}</div>`,
})}${windowFoot(button('Close'))}`, { width: 560 });

/* =============== B: the delivery is the banner, the money is the invoice paper =============== */
const atShop = (o, width = 116) => `<div style="position:relative">${shopFront(width, { goods: goodsOf(o) })}${isDelivered(o) ? `<span style="position:absolute;right:-12px;top:-12px;border-radius:99px;border:3px solid #fff;display:block">${tickDot(34)}</span>` : ''}</div>`;
const place = (title, sub, align = 'left') => `<div style="text-align:${align}"><p class="f6">${title}</p><p class="cs mu">${sub}</p></div>`;
const heroB = (o) => {
  const done = isDelivered(o);
  const d = o.delivery;
  return `<section class="po-card"><div class="bn"><div class="bnr" style="height:124px"><div style="padding-bottom:14px"><p class="lb">${done ? `${o.shop.name} took the goods` : `On the way to ${o.shop.name}`}</p><p class="nr"><b>${count(o.pieces)}</b><span>${done ? `of ${count(o.pieces)} pieces taken` : 'pieces on the road'}</span></p></div>
<div class="art" style="gap:${done ? 14 : 90}px">${whiteTruck(124)}${atShop(o, 100)}</div></div><div class="road"></div></div>
<div class="proof">${place(`Left ${o.warehouse.name}`, moment(d.dispatchedAt))}<u></u>
<div class="rw" style="gap:10px"><i class="who">RH</i>${place(d.assignedTo.name, done ? 'took it there' : 'is bringing it')}</div><u class="${done ? '' : 'wait'}"></u>
${place(done ? `At ${o.shop.name}` : o.shop.name, done ? moment(d.completedAt) : 'Not there yet', 'right')}</div></section>`;
};
const paperRow = (k, v, strong = false) => moneyRow(k, v, strong);
const paper = (o, rows, { stamp = '' } = {}) => `<div class="paper"><div class="rw sb"><div><p class="f6">${invoiceOf(o)}</p><p class="cs mu">City Traders to ${o.shop.name}</p></div>${stamp}</div>${rows}</div>`;
const paidStamp = `<span style="background:#e9f6ed;color:#067647;border-radius:8px;padding:4px 12px;font-weight:600;transform:rotate(-8deg)">Paid</span>`;
const rowsPaper = (o) => {
  if (!isDelivered(o)) return `${paperRow('Total', money(o.totalAmount), true)}<p class="cs mu split">Nothing to pay until the goods arrive.</p>`;
  if (o.paymentStatus === 'PAID') return `${paperRow('Total', money(o.totalAmount))}${paperRow('Paid', money(o.amountPaid))}<div class="split">${paperRow('Still to pay', 'BDT 0', true)}</div>`;
  return `${paperRow('Total', money(o.totalAmount))}${paperRow('Paid', money(o.amountPaid))}<div class="split">${paperRow('Still to pay', money(left(o)), true)}</div>${bar(share(o))}<p class="cs mu">Last day to pay ${weekday(o.dueDate)}</p>`;
};
const panelB = (o) => {
  const paid = o.paymentStatus === 'PAID';
  const title = !isDelivered(o) ? 'Invoice' : paid ? 'Nothing waits for you' : 'Collect the money';
  return sidePanel(title, paper(o, rowsPaper(o), { stamp: paid ? paidStamp : '' }), {
    foot: invoiceButton + (isDelivered(o) && !paid ? payButton : ''),
  });
};
const screenB = (o, overlay = '') => pageOf(o, { hero: heroB(o), panel: panelB(o), delivery: false }, overlay);

const askB = sheet(`${windowHead(`Payment from ${toPay.shop.name}`, `${toPay.soNumber}, invoice ${invoiceOf(toPay)}`)}
<div class="bd"><div style="display:grid;grid-template-columns:1fr 328px;gap:24px">
<div style="display:flex;flex-direction:column;gap:14px">${amount}${methods}${when}${writeOnly}</div>
<div class="box" style="justify-content:space-between;gap:16px"><div style="display:flex;justify-content:center">${shopFront(150, { goods: goodsOf(toPay), awning: '#ff385c', stripe: '#fdecf0' })}</div>
${paper(toPay, `${paperRow('They owe', money(left(toPay)))}${paperRow('This payment', money(left(toPay)))}<div class="split">${paperRow('Owes after that', 'BDT 0', true)}</div>${bar(100)}`)}
<p class="cs mu">The money fills ${toPay.soNumber} first.</p></div></div></div>${payFoot}`, { width: 824 });
const doneB = sheet(`${resultBody({
  ...saved,
  content: paper(toPay, `${paperRow('Total', money(toPay.totalAmount))}${paperRow('Paid', money(toPay.totalAmount))}<div class="split">${paperRow('Still to pay', 'BDT 0', true)}</div>`, { stamp: paidStamp }),
})}${windowFoot(button('Close'))}`, { width: 560 });

/* =============== css and notes =============== */
const css = `${soCss}
.stackA{gap:14px}.po-table td{height:60px}
.two-facts .po-facts{display:grid;grid-template-columns:1fr 1fr;column-gap:40px;row-gap:9px;padding-bottom:16px}.two-facts .po-facts div{gap:10px}
.po-hist{gap:10px;padding-bottom:16px}.po-hist p{line-height:1.3}.po-hist li+li::before{top:-9px;height:8px}
.choice{height:44px;border:1px solid #ddd;border-radius:14px;display:flex;align-items:center;gap:10px;padding:0 14px;font-size:15px;font-weight:500}.choice u{width:16px;height:16px;border-radius:8px;border:1px solid #c1c1c1;text-decoration:none}
.choice.on{background:#fdecf0;border-color:#fdecf0;color:#c01240}.choice.on u{border:5px solid #ff385c;background:#fff}
.wd .fd i{font-size:16px}
.paper{border-radius:10px 10px 0 0;background:#fff;box-shadow:0 1px 8px rgba(0,0,0,.09);padding:12px 16px;display:flex;flex-direction:column;gap:6px;text-align:left}
.paper .split{padding-top:8px}
.proof{display:flex;align-items:center;gap:14px;padding:12px 20px}.proof>u{flex:1;height:2px;border-radius:2px;background:#ffb3c0;min-width:12px}.proof>u.wait{background:#ebebeb}.proof .who{width:38px;height:38px;font-style:normal}`;

const from = `Comes from: a row of Sales orders (13.1), the delivery, or the invoice. Today is ${today}.`;
const goes = `"Invoice" opens the invoice page. "Record payment" opens the payment window (owner, manager, sales). "Sales orders" goes back to the list, the shop name opens the shop. No cancel once the goods have left.`;
const frames = (tag, screen, pageName, ask, done) => [
  { name: `${tag}: delivered, not paid (SO-2), ${pageName}`, note: `${from} ${goes}`, css, html: screen(toPay) },
  { name: `${tag}: record payment (shown with the full due typed)`, note: 'Cancel and X close it, nothing changes. "Save payment" goes to the result.', css, html: screen(toPay, ask) },
  { name: `${tag}: payment saved`, note: 'Close shows the order, now paid.', css, html: screen(toPay, done) },
  { name: `${tag}: delivered and paid (SO-1)`, note: 'Only "Invoice" is left, it opens the invoice page.', css, html: screen(paidOne) },
  { name: `${tag}: the same layout on the road (SO-3)`, note: 'No payment before it arrives. The delivery itself is finished from Dispatch, not here.', css, html: screen(road) },
];

// The app keeps tries that did not work. In the locked layout they are one card under the products (example try).
const triesCard = card('Tries that did not work', `<div style="padding:0 24px 18px"><div style="background:#fdecf0;border-radius:10px;padding:12px 16px"><p class="f6">Try 1: The shop was closed</p><p class="cs mu">Rana Hossain, 26 December, 8:17 pm</p></div></div>`);
const screenTries = (o) => soPage(o, {
  pill: pillOf(o),
  body: `${steps(o)}<div class="splitA"><div class="stackA">${heroA(o)}${productsOf(o)}${triesCard}${detailsOf(o, { delivery: true })}</div>
<div class="stackA">${panelA(o)}${historyCard(o)}</div></div>`,
});
export default {
  ...shared,
  section: 'so-delivered',
  title: '13.5 Delivered order. A: the money still due. B: proof of delivery and the invoice',
  note: `${from} The locked order page shape stays: steps, pink banner, products and details, action panel and history. A is frames 01 to 05, B is frames 06 to 10.`,
  variants: [
    ...frames('A', screenA, 'money first', askA, doneA),
    ...frames('B', screenB, 'delivery first', askB, doneB),
    { name: 'A: a try did not work (SO-3, example try)', note: 'Read only. A new try is made from Dispatch.', css, html: screenTries(road) },
  ],
};
