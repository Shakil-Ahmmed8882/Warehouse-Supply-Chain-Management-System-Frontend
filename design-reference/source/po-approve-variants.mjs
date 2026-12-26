// 10.4 Approve or send back, PO-4. Fields and actions follow DecisionView.tsx, NextStep.tsx and NextWaiting.tsx.
// Commands: approve, and send-back with a reason. There is no decline. Meghna Home Care has no portal.
import { icon, shared } from './receive-window-kit.mjs';
import {
  button, card, factList, facts, head, history, lines, moment, nothingWaits, orderCss, orderOf, orderPage,
  sidePanel, statusPill, steps, supplierOf, toast,
} from './po-order-kit.mjs';

const order = orderOf('PO-4');
const supplier = supplierOf(order);
const maker = order.createdBy.name.split(' ')[0];
const sent = order.statusHistory.at(-1);
const reason = 'Too many';
const quickReasons = ['Too many', 'Wrong price', 'Other supplier'];
const approved = { ...order, status: 'APPROVED', statusHistory: [...order.statusHistory, { toStatus: 'APPROVED', changedBy: { name: 'Karim Ahmed' } }] };
const back = { ...order, status: 'DRAFT' };
const waitingPill = statusPill('Waiting for approval');
const approvedToast = toast(`${order.poNumber} is approved. Call ${supplier.name} next.`);

const reasonBox = `<div class="col" style="gap:10px"><p style="font-weight:600">Tell ${maker} why</p>
<div class="area">${reason}<span class="caret"></span></div>
<div class="rw" style="gap:8px;flex-wrap:wrap">${quickReasons.map((t) => `<span class="chip${t === reason ? ' on' : ''}">${t}</span>`).join('')}</div></div>`;

/* ---------- A: the order on the left, "Your decision" stays on the right ---------- */
const choice = (title, text, on) => `<div class="choice${on ? ' on' : ''}"><i></i><div><p>${title}</p><span class="cs mu">${text}</span></div></div>`;
const decision = (picked) => sidePanel('Your decision', `${choice('Approve', `Then you call ${supplier.name}`, picked === 'approve')}
${choice(`Send back to ${maker}`, 'It becomes a draft again', picked === 'back')}${picked === 'back' ? reasonBox : ''}`,
{ foot: picked === 'approve' ? button(`${icon.tick(18)}Approve ${order.poNumber}`, 'p') : button(`Send back to ${maker}`, 'p') });

const hero = (o, label) => `<section class="po-card">${head(o, { label, height: 184, truckWidth: 140, packSize: 22 })}</section>`;
const askedLabel = `${order.createdBy.name} asks you to buy`;
const bodyA = (o, label, side, moreSteps) => `<div class="splitA full"><div class="stackA">${hero(o, label)}${lines(o, { drawn: 56 })}
${facts(o, { cls: 'fill' })}</div><div class="stackA">${side}${history(o, { more: moreSteps, cls: 'fill' })}</div></div>`;

const youDecide = [{ title: 'You decide', open: true }];
const screenA = (picked) => orderPage(order, { pill: waitingPill, body: bodyA(order, askedLabel, decision(picked), youDecide) });

const next = (title, text, action) => `<div class="nx"><p style="font-size:16px;font-weight:600">${title}</p><p class="mu">${text}</p><div class="po-foot">${action}</div></div>`;
const whatNow = sidePanel('What now?', `${next(`Ask ${supplier.name}`, `Call ${supplier.contactPerson} on ${supplier.phone} and write the answer down.`, button('Record the supplier\'s answer', 'p'))}
${next('Stop the order', 'Nothing has arrived yet.', button('Cancel order'))}`);
const afterApprove = orderPage(approved, {
  pill: statusPill('Approved', 'ok'), waiting: 0, overlay: approvedToast,
  body: `${nothingWaits}<div class="splitA"><div class="stackA">${steps(approved)}${lines(approved)}
<div class="two">${facts(approved)}${history(approved)}</div></div><div class="stackA">${whatNow}</div></div>`,
});

/* ---------- B: one request card, read top to bottom, answered at its foot ---------- */
const strip = (o) => `<section class="po-card strip">${[...factList(o).slice(0, 4), ['Sent for approval', moment(sent.createdAt)]].map(([k, v]) => `<div><p class="cs mu">${k}</p><p class="v">${v}</p></div>`).join('')}</section>`;
const request = ({ o, title, sub, label, foot }) => `<section class="po-card"><header class="req"><div><h2 class="t20">${title}</h2><p class="mu">${sub}</p></div></header>
${head(o, { label, height: 250, truckWidth: 250 })}${lines(o, { bare: true, drawn: 36 })}<footer class="reqf">${foot}</footer></section>`;
const asked = (overlay = '') => orderPage(order, {
  pill: waitingPill, overlay,
  body: `${steps(order)}${request({
    o: order,
    title: `${order.createdBy.name} asks you to approve this order`,
    sub: `${supplier.name} has no portal. After you approve, you call them.`,
    label: 'You would pay',
    foot: button(`Send back to ${maker}`) + button(`${icon.tick(18)}Approve ${order.poNumber}`, 'p'),
  })}${strip(order)}`,
});

const dialog = `<div class="dim"></div><div class="dlg"><header><div><h2 class="t20">Send ${order.poNumber} back to ${maker}</h2><p class="mu">It becomes a draft again. Nothing goes to the supplier.</p></div><span class="x">${icon.x(16)}</span></header>
<div style="padding:4px 28px 8px">${reasonBox}</div><footer>${button('Cancel')}${button(`Send back to ${maker}`, 'p')}</footer></div>`;

const afterBack = orderPage(back, {
  pill: statusPill('Draft', 'grey'), waiting: 0, overlay: toast(`${order.poNumber} went back to ${maker}.`),
  body: `${nothingWaits}${steps(back)}${request({
    o: back,
    title: `You sent this back to ${order.createdBy.name}`,
    sub: `Your reason: ${reason}`,
    label: 'Order total',
    foot: button('Edit') + button('Send for approval', 'p'),
  })}`,
});

/* ---------- css ---------- */
const noteA = 'Comes from the Purchase orders board or the dashboard "Approve" button. Supplier name opens the supplier. Pick an answer, then one button: Approve goes to "Record the supplier\'s answer", Send back asks why and makes it a draft.';
const noteB = 'Comes from the same places. "Approve PO-4" approves at once. "Send back to Nadia" opens a short window: Cancel closes it, Send back makes it a draft. "Purchase orders" goes to the list.';

const css = `${orderCss}
.splitA{display:grid;grid-template-columns:1fr 368px;gap:16px;align-items:start;min-height:0}.stackA{display:flex;flex-direction:column;gap:16px;min-width:0}
.splitA.full{flex:1;align-items:stretch}.fill{flex:1}
.two{display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:stretch}
.t20{font-size:20px;font-weight:600;line-height:1.3;letter-spacing:-.2px}
.choice{display:flex;align-items:flex-start;gap:12px;border:1px solid #ddd;border-radius:14px;padding:16px}.choice p{font-size:16px;font-weight:600;line-height:1.3}.choice i{width:20px;height:20px;border-radius:10px;border:1px solid #c1c1c1;flex:none;margin-top:1px}
.choice.on{background:#fdecf0;border-color:#fdecf0}.choice.on i{border:6px solid #ff385c;background:#fff}
.area{height:88px;border:1px solid #ff385c;box-shadow:0 0 0 3px #fdecf0;border-radius:14px;padding:12px 16px;font-size:16px;background:#fff;margin:0 3px}.caret{display:inline-block;width:1px;height:18px;background:#ff385c;vertical-align:-3px;margin-left:1px}
.chip{height:36px;padding:0 14px;border-radius:99px;border:1px solid #ddd;display:inline-flex;align-items:center;white-space:nowrap}.chip.on{background:#fdecf0;border-color:#fdecf0;color:#c01240;font-weight:600}
.nx{display:flex;flex-direction:column;gap:4px}.nx+.nx{border-top:1px solid #ebebeb;padding-top:16px;margin-top:4px}
.req{padding:16px 24px}.reqf{display:flex;justify-content:flex-end;gap:12px;padding:14px 24px;border-top:1px solid #ebebeb}
.strip{flex-direction:row;justify-content:space-between;gap:24px;padding:16px 24px}.strip .v{font-weight:600;white-space:nowrap}
.dim{position:absolute;inset:0;background:rgba(0,0,0,.5)}
.dlg{position:absolute;left:460px;top:240px;width:520px;background:#fff;border-radius:20px;display:flex;flex-direction:column;gap:12px}
.dlg header{display:flex;justify-content:space-between;gap:16px;padding:24px 28px 4px}.dlg .x{width:32px;height:32px;border-radius:16px;border:1px solid #ff385c;color:#ff385c;display:grid;place-items:center;flex:none}
.dlg footer{display:flex;justify-content:flex-end;gap:12px;padding:16px 28px 20px;border-top:1px solid #ebebeb}
`;

export default {
  ...shared,
  section: 'po-approve',
  title: '10.4 Approve or send back, PO-4: version A and version B',
  note: 'Comes from: the Purchase orders board and the dashboard "Approve" button. Goes to: Purchase orders, the supplier page, the approved order (next: record the supplier\'s answer), or back to a draft with a reason. A manager above the limit sees "The owner decides" and no buttons.',
  variants: [
    { name: 'A. The order on the left, your decision on the right', note: noteA, css, html: screenA('approve') },
    { name: 'A. "Send back to Nadia" picked: the reason opens in the panel', css, html: screenA('back') },
    { name: 'B. One request card, answered at its foot', note: noteB, css, html: asked() },
    { name: 'B. "Send back to Nadia" opens a short window', css, html: asked(dialog) },
    { name: 'A. After Approve: the page shows what comes next', css, html: afterApprove },
    { name: 'B. After Send back: the order is a draft again', css, html: afterBack },
  ],
};
