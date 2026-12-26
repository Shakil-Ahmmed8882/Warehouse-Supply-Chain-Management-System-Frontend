// 15.8 Complete a delivery and take payment. A: one window, one question at a time. B: on the invoice.
// Records: SO-3, INV-3 (assets/so-flow-data.json). Render A with --only 1,2,3,4,5,6,7 and B with --only 8,9,10,11,12,13.
import {
  atPage, b, banner, count, css, doorCard, driver, goodsShop, house, icon, invoice, item, mk, money, order, radio,
  resultBody, shared, sheet, shop, shopFront, stepper, total, wall, windowFoot, windowHead,
} from './delivery-kit.mjs';

const due = Number(order.totalAmount);
const price = Number(item.unitSellingPrice);
const back = 2; // the example of "Some came back"
const took = order.pieces - back;
const tookMoney = money(took * price);
const until = '11 January'; // 27 December plus the shop's 15 days
const names = ['The goods', 'The money', 'The code'];

/* ---------- the three questions, used by A and B ---------- */
const came = (some) => `<p class="q">Did they take everything?</p><div class="g2">${radio(`All ${count(order.pieces)} pieces`, !some)}${radio('Some came back', some)}</div>`;
const reasons = `<div><p class="lab">How many came back?</p><span class="stp"><span>&minus;</span><b>${back}</b><span>+</span></span></div>
<div><p class="lab">Why?</p><div class="g4">${['Damaged', 'Not wanted', 'Wrong product', 'Expired'].map((r, i) => radio(r, i === 0)).join('')}</div></div>`;
const amountField = (v) => `<div><p class="lab">How much did they pay?</p><div class="in"><span class="mu">BDT</span>${v}</div></div>`;
const quick = (on, part = 'A part') => `<div class="g3">${radio('Nothing', on === 0, 'Pays later')}${radio(part, on === 1, on === 1 && part !== 'A part' ? 'A part' : 'Type it')}${radio(total, on === 2, 'All')}</div>`;
const methods = (on) => `<div><p class="lab">How did they pay?</p><div class="g4">${['Cash', 'bKash', 'Nagad', 'Bank'].map((m, i) => radio(m, i === on)).join('')}</div></div>`;
const reference = `<div><p class="lab">Reference <span class="mu">(optional)</span></p><div class="in ph">bKash transaction ID</div></div>`;
const code = `<p class="q" style="text-align:center">Ask ${shop.contactPerson} for the 6 digit code</p>
<div class="code"><i class="on"><span class="caret" style="height:32px"></span></i>${'<i></i>'.repeat(5)}</div>`;

/* =============== A: a calm page, then one window =============== */
const pageA = (overlay = '') => atPage({
  body: doorCard({ foot: b(`${icon.print(20)}Print`) + b('Not delivered') + b('Hand over the goods', 'p') }),
  overlay,
});
const winA = (at, content, foot) => pageA(sheet(`${windowHead(`Delivery to ${shop.name}`, `${order.soNumber}, invoice ${invoice}`)}
${banner({ label: `To collect at ${shop.name}`, big: total, of: `on ${order.soNumber}`, art: goodsShop(100), height: 112 })}
${stepper(names, at)}<div class="bd" style="height:376px;flex:none;gap:14px">${content}</div>${windowFoot(foot)}`, { width: 800 }));

const goodsAll = `${came(false)}<div class="box" style="flex:1;justify-content:center;gap:14px">${wall(72, 18, 28)}<p class="mu" style="text-align:center">${item.product.name}, ${count(order.pieces)} × ${money(price)}</p></div>`;
const goodsSome = `${came(true)}${reasons}<div class="rw sb split" style="margin-top:auto"><span>They pay for ${took} pieces</span><b class="num" style="font-size:22px;font-weight:600">${tookMoney}</b></div>`;

const jar = (paid) => `<div class="box" style="align-items:center;justify-content:space-between;text-align:center"><p class="f6">${shop.name}</p>
<div style="width:128px;height:150px;border-radius:8px 8px 22px 22px;background:#f2f2f2;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end"><div style="height:${(paid / due) * 100}%;background:#cdebd8;display:grid;place-items:center"><b class="num" style="font-size:18px;font-weight:600">${money(paid)}</b></div></div>
<div class="rw sb split" style="align-self:stretch"><span>Still owed</span><b class="num f6">${money(due - paid)}</b></div><p class="cs mu">${paid < due ? `To pay until ${until}` : 'Nothing is owed after this'}</p></div>`;
const moneyStep = (inner, paid) => `<div style="display:grid;grid-template-columns:1fr 204px;gap:20px;flex:1"><div class="col" style="gap:12px">${inner}</div>${jar(paid)}</div>`;
const compactMethods = (on) => `<div><p class="lab">How did they pay?</p><div class="g2">${['Cash', 'bKash', 'Nagad', 'Bank'].map((m, i) => radio(m, i === on)).join('')}</div></div>`;
const cash = moneyStep(`${amountField(count(due))}${quick(2)}${methods(0)}`, due);
const part = moneyStep(`${amountField('1,000')}${quick(1, money(1000))}${methods(1)}${reference}`, 1000);

const codeStep = `<div class="col" style="gap:20px;flex:1;justify-content:center">${code}<div class="box rw" style="gap:14px">${mk()}<div style="flex:1"><p class="f6">${count(order.pieces)} pieces handed over</p><p class="mu">${total} in cash, nothing owed</p></div></div></div>`;
const doneBtns = b('Open the invoice') + b('Back to deliveries', 'p');
const doneA = pageA(sheet(`${resultBody({
  title: 'Delivered',
  line: `${total} taken. Nothing is owed.`,
  content: `<div class="box rw" style="gap:14px">${shopFront(84, { goods: ['mango', 'mango', 'mango'], awning: '#ff385c', stripe: '#fdecf0' })}<div style="flex:1"><p class="f6">${shop.name}</p><p class="mu">${order.soNumber}, ${count(order.pieces)} pieces, paid</p></div></div>`,
})}${windowFoot(doneBtns)}`, { width: 560 }));

/* =============== B: the invoice is the page, one question beside it =============== */
const paper = ({ pieces = order.pieces, paid = null, method = 'in cash' } = {}) => {
  const sum = pieces * price;
  const owed = sum - (paid ?? 0);
  const row = (k, v, strong) => `<div class="rw sb"><span class="${strong ? 'f6' : 'mu'}">${k}</span><b class="num" style="font-weight:600;${strong ? 'font-size:20px' : ''}">${v}</b></div>`;
  return `<section class="po-card" style="padding:28px 32px;gap:18px"><div class="rw sb" style="align-items:flex-start"><div><p style="font-size:28px;font-weight:600">${invoice}</p><p class="mu">City Traders, 27 December 2026</p></div><div style="text-align:right"><p class="f6">${shop.name}</p><p class="mu">${order.deliveryAddress}</p></div></div>
<div class="rw" style="gap:14px;border-top:1px solid #ebebeb;border-bottom:1px solid #ebebeb;padding:14px 0">${mk()}<div style="flex:1"><p class="f6">${item.product.name}</p><p class="mu num">${pieces} × ${money(price)}${pieces < order.pieces ? `, ${order.pieces - pieces} came back` : ''}</p></div><b class="num f6">${money(sum)}</b></div>
<div style="flex:1;display:grid;place-items:center">${wall(72, 12, 28, order.pieces - pieces)}</div>
<div class="col" style="gap:10px">${row('Total', money(sum))}${row(`Paid ${method}`, paid === null ? 'Not yet' : money(paid))}<div class="split">${row('Still owed', money(owed), true)}</div><p class="cs mu">${owed ? `To pay until ${until}` : 'Nothing is owed'}</p></div>
<div class="rw" style="justify-content:flex-end">${b(`${icon.print(20)}Print`)}</div></section>`;
};
const pageB = ({ at, content, foot, paperOpts, overlay = '' }) => atPage({
  body: `<div style="display:grid;grid-template-columns:1fr 540px;gap:16px;flex:1;min-height:0">${paper(paperOpts)}
<section class="po-card">${banner({ label: `${driver} takes payment from ${shop.contactPerson}`, big: money((paperOpts?.pieces ?? order.pieces) * price), of: 'to collect', art: goodsShop(84), height: 112 })}${stepper(names, at)}
<div style="padding:24px 32px;display:flex;flex-direction:column;gap:18px;flex:1">${content}</div><div class="cfoot">${foot}</div></section></div>`,
  overlay,
});
const moneyB = (on, method) => `${quick(on)}${amountField(on === 0 ? '0' : count(due))}${on === 0 ? `<div class="note-wn">${icon.warn(20)}<span>${shop.name} pays later, until ${until}</span></div>` : compactMethods(method)}`;
const codeB = `<div class="col" style="gap:24px;flex:1;justify-content:center">${code}<p class="mu" style="text-align:center">The code shows that the shop has the goods.</p></div>`;
const goodsB = (some) => `${came(some)}${some ? reasons.replace('class="g4"', 'class="g2"') : `<div class="box" style="flex:1;align-items:center;justify-content:center;gap:16px">${shopFront(190, { goods: ['mango', 'mango', 'mango'], awning: '#ff385c', stripe: '#fdecf0' })}<p class="mu">Everything on the paper goes to the shop.</p></div>`}`;
const doneB = pageB({
  at: 3, content: codeB, foot: b('Back') + b(`Delivered, ${total} paid`, 'p'), paperOpts: { paid: due },
  overlay: sheet(`${resultBody({
    title: 'Delivered',
    line: `${total} taken. Nothing is owed.`,
    content: `<div class="box rw" style="gap:14px"><div style="flex:1"><p class="f6">${invoice}</p><p class="mu">${shop.name}, ${total}</p></div><span style="background:#e9f6ed;color:#067647;border-radius:8px;padding:4px 14px;font-weight:600;transform:rotate(-8deg)">Paid</span></div>`,
  })}${windowFoot(doneBtns)}`, { width: 560 }),
});

const from = `Comes from: Dispatch, the row ${order.soNumber} on the road (after "Send out"). ${driver} is at the shop, on a phone.`;
const goes = '"Not delivered" opens 15.9. "Print" prints the invoice only. "Deliveries" goes back to Dispatch.';
const f = (name, note, html) => ({ name, note, css, html });
// What can be built today: no shop code and no returns until the backend has them (API-15-4), so no steps.
const nowB = atPage({
  body: `<div style="display:grid;grid-template-columns:1fr 540px;gap:16px;flex:1;min-height:0">${paper({ paid: due })}
<section class="po-card">${banner({ label: `${driver} takes payment from ${shop.contactPerson}`, big: total, of: 'to collect', art: goodsShop(84), height: 112 })}
<div style="padding:24px 32px;display:flex;flex-direction:column;gap:18px;flex:1">${moneyB(2, 0)}</div><div class="cfoot">${b('Not delivered') + b(`Delivered, ${total} paid`, 'p')}</div></section></div>`,
});
export default {
  ...shared,
  section: 'complete-delivery',
  title: `15.8 Complete a delivery and take payment. A: one window, one question at a time. B: on the invoice (${order.soNumber})`,
  note: `${from} ${goes} A is frames 01 to 07, B is frames 08 to 13. The code and "Some came back" wait for the backend (API-15-4).`,
  variants: [
    f('A: at the door', `${from} "Hand over the goods" opens the window. ${goes}`, pageA()),
    f('A opens 1: all taken', '"Cancel" and X close, nothing is saved. "Next: the money" goes on.', winA(0, goodsAll, b('Cancel') + b('Next: the money', 'p'))),
    f('A opens 1: some came back (example of 2)', 'Top and choices stay. The sum follows the pieces taken.', winA(0, goodsSome, b('Cancel') + b('Next: the money', 'p'))),
    f('A opens 2: all paid in cash', '"Back" keeps what was typed. "Next: the code" goes on.', winA(1, cash, b('Back') + b('Next: the code', 'p'))),
    f('A opens 2: a part by bKash (example 1,000)', 'Reference shows for bKash, Nagad and Bank. The rest is owed.', winA(1, part, b('Back') + b('Next: the code', 'p'))),
    f('A opens 3: the code of the shop', 'A wrong code says "2 tries are left"; after five only a manager can go on.', winA(2, codeStep, b('Back') + b(`Delivered, ${total} paid`, 'p'))),
    f('A: result', '"Open the invoice" opens the invoice page. "Back to deliveries" goes to Dispatch.', doneA),
    f('B: step 1, all taken', `${from} The invoice stays on the left. ${goes}`, pageB({ at: 0, content: goodsB(false), foot: b('Not delivered') + b('Next: the money', 'p') })),
    f('B: step 1, some came back (example of 2)', 'The paper and the sum change at once.', pageB({ at: 0, content: goodsB(true), foot: b('Not delivered') + b('Next: the money', 'p'), paperOpts: { pieces: took } })),
    f('B: step 2, all paid', 'What is typed stands in the paper.', pageB({ at: 1, content: moneyB(2, 0), foot: b('Back') + b('Next: the code', 'p'), paperOpts: { paid: due } })),
    f('B: step 2, nothing now', 'The paper shows the last day to pay.', pageB({ at: 1, content: moneyB(0), foot: b('Back') + b('Next: the code', 'p'), paperOpts: { paid: 0 } })),
    f('B: step 3, the code', 'The button saves and names the money.', pageB({ at: 2, content: codeB, foot: b('Back') + b(`Delivered, ${total} paid`, 'p'), paperOpts: { paid: due } })),
    f('B: result window', '"Open the invoice" opens the invoice page. "Back to deliveries" goes to Dispatch.', doneB),
    f('As built today: the money only', 'No code and no returns yet. "Delivered" saves and opens the result window.', nowB),
  ],
};
