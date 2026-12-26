// 10.3 A draft order and "Send for approval", PO-3. Fields and words follow DraftView.tsx, SendOrderModal.tsx
// and useSendOrder (submit, then approve when the sender may). The viewer is Nadia Rahman, the manager who made
// PO-3; her limit of BDT 50,000 is the demo seed's. PO-4 (BDT 84,000) is the real order above that limit.
import { icon, packsBox, shared, whiteTruck } from './receive-window-kit.mjs';
import {
  button, card, count, factList, facts, head, history, kindOf, lines, moment, money, orderCss, orderOf, orderPage,
  productMark, sidePanel, statusPill, steps, supplierOf, toast,
} from './po-order-kit.mjs';

const order = orderOf('PO-3');
const supplier = supplierOf(order);
const big = orderOf('PO-4');
const bigDraft = { ...big, status: 'DRAFT', statusHistory: big.statusHistory.slice(0, 1) };
const approved = {
  ...order,
  status: 'APPROVED',
  statusHistory: [...order.statusHistory, { toStatus: 'WAITING_FOR_APPROVAL', changedBy: order.createdBy }, { toStatus: 'APPROVED', changedBy: order.createdBy }],
};
const limit = money(50000);
const made = order.statusHistory[0];

// page-kit draws the owner at the foot of the sidebar; this screen is the manager's.
const asNadia = (html) => html.replace('<i>KA</i><div><strong>Karim Ahmed</strong><span>Owner</span>', '<i>NR</i><div><strong>Nadia Rahman</strong><span>Manager</span>');
const draftPage = (o, { actions, body, overlay = '' }) => asNadia(orderPage(o, { pill: statusPill('Draft', 'grey'), actions, body, overlay }));

const more = '<span class="b dots"><i></i><i></i><i></i></span>';
const sendButton = button('Send for approval', 'p');

/* ---------- A: the order on the left, "Ready to send?" on the right ---------- */
const stop = (name, title, text, tone) => `<li><i class="${tone}">${name}</i><div><p>${title}</p><span class="cs mu">${text}</span></div></li>`;
const ready = (o, within) => sidePanel('Ready to send?', `<ol class="way">
${stop('NR', within ? 'You approve it' : 'You send it', within ? `Within your limit of ${limit}` : `Above your limit of ${limit}`, 'me')}
${within ? '' : stop('O', 'The owner decides', 'They approve it or send it back', 'them')}
${stop('MH', o.supplier.name, `Call ${supplier.contactPerson} on ${supplier.phone}`, 'them')}</ol>`, { foot: sendButton });

const actionsA = button('Edit') + more;
const bodyA = (o, within) => `<div class="splitA full"><div class="stackA"><section class="po-card">${head(o, { label: 'Your draft order', height: 232, truckWidth: 156, packSize: 22 })}</section>
${lines(o, { drawn: within ? 48 : 36 })}${facts(o, { cls: 'fill' })}</div>
<div class="stackA">${ready(o, within)}${history(o, { cls: 'fill' })}</div></div>`;
const pageA = (o = order, within = true, overlay = '') => draftPage(o, { actions: actionsA, body: bodyA(o, within), overlay });

/* ---------- B: one order card, sent from its foot ---------- */
const strip = (o) => `<section class="po-card strip">${[...factList(o).filter(([k]) => k !== 'Made by'), ['History', `${o.createdBy.name} made the order, ${moment(made.createdAt ?? o.createdAt)}`]].map(([k, v]) => `<div><p class="cs mu">${k}</p><p class="v">${v}</p></div>`).join('')}</section>`;
const sheet = ({ o, title, sub, label, foot, drawn = 36 }) => `<section class="po-card"><header class="req"><h2 class="t20">${title}</h2><p class="mu">${sub}</p></header>
${head(o, { label, height: 226, truckWidth: 250 })}${lines(o, { bare: true, drawn })}<footer class="reqf">${foot}</footer></section>`;
const pageB = (o = order, overlay = '') => draftPage(o, {
  actions: '', overlay,
  body: `${steps(o)}${sheet({
    o,
    title: `${o.poNumber} is not sent yet`,
    sub: `You made it for ${o.supplier.name}. You can still change it.`,
    label: 'Order total',
    foot: more + button('Edit') + sendButton,
  })}${strip(o)}`,
});

/* ---------- the send window ---------- */
const close = `<span class="x">${icon.x(16)}</span>`;
const wording = (o, within) => within
  ? {
    to: o.supplier.name,
    why: 'It is within your limit, so it goes straight to them.',
    after: `${o.supplier.name} has no portal. After this, you call ${supplier.contactPerson}.`,
    go: 'Approve and send',
  }
  : {
    to: 'the owner',
    why: `The total is above your limit of ${limit}, so the owner decides.`,
    after: 'You cannot change it while it waits. The owner can send it back.',
    go: 'Send to the owner',
  };
const foot = (w) => `<footer>${button('Not yet')}${button(w.go, 'p')}</footer>`;
const line = (item) => `<div class="rw" style="gap:12px">${productMark(item)}<div class="col"><b style="font-weight:600">${item.product.name}</b><span class="cs mu">${count(item.quantityOrdered)} × ${money(item.unitBuyingPrice)}</span></div></div>`;

// A: the short question the app has.
const askA = (o, within) => {
  const w = wording(o, within);
  return `<div class="dim"></div><div class="dlgw"><div class="dlg"><header><h2 class="t20">Send ${o.poNumber}</h2>${close}</header>
<div class="ask"><div class="rw" style="gap:16px"><i class="av me">NR</i><span class="mu">${icon.arrow(20)}</span><i class="av them">${within ? 'MH' : 'O'}</i></div>
<div><h3 class="q">Send ${o.poNumber} to ${w.to}?</h3><p class="mu">${w.why}</p></div>
<div class="sum">${o.items.map(line).join('')}<p class="sumt"><span class="mu">Total</span><b class="num">${money(o.totalAmount)}</b></p></div>
<p class="mu">${w.after}</p></div>${foot(w)}</div></div>`;
};

// B: the same question in the look of the receive window: the goods in the banner, then the way they go.
const way = (rows) => `<ol class="way wide">${rows.map(([mark, title, text, tone]) => stop(mark, title, text, tone)).join('')}</ol>`;
const askB = (o, within) => {
  const w = wording(o, within);
  const rows = within
    ? [
      ['NR', 'You approve it now', 'It is within your limit, so it goes straight to them.', 'me'],
      ['MH', `It goes to ${o.supplier.name}`, 'They have no portal.', 'them'],
      [icon.arrow(16), `You call ${supplier.contactPerson}`, `${supplier.phone}, then you write the answer down.`, 'them'],
    ]
    : [
      ['NR', 'You send it', w.why, 'me'],
      ['O', 'The owner decides', w.after, 'them'],
      ['MH', `Then ${o.supplier.name}`, 'They get it only after the owner approves.', 'them'],
    ];
  const art = `<div class="rw" style="gap:14px;align-items:flex-end">${whiteTruck(108)}<div style="margin-bottom:6px">${packsBox(Array.from({ length: 10 }, () => kindOf(o.items[0])), 18)}</div></div>`;
  return `<div class="dim"></div><div class="dlgw"><div class="dlg" style="width:560px;overflow:hidden"><header><div><h2 class="t20">Send ${o.poNumber} to ${w.to}?</h2><p class="mu">${o.items[0].product.name} for ${o.warehouse.name}</p></div>${close}</header>
<div class="bn"><div class="bnr" style="height:120px;padding:0 28px"><div style="padding-bottom:12px"><p class="lb">${count(o.piecesOrdered)} pieces</p><p class="nr"><b style="font-size:40px">${money(o.totalAmount)}</b></p></div>${art}</div><div class="road"></div></div>
${way(rows)}${foot(w)}</div></div>`;
};

/* ---------- after sending ---------- */
const next = (title, text, action) => `<div class="nx"><p style="font-size:16px;font-weight:600">${title}</p><p class="mu">${text}</p><div class="po-foot">${action}</div></div>`;
const sentToast = toast(`${order.poNumber} is with ${order.supplier.name}.`);
const call = `Call ${supplier.contactPerson} on ${supplier.phone} and write the answer down.`;
const record = button('Record the supplier\'s answer', 'p');
const approvedPage = (body) => asNadia(orderPage(approved, { pill: statusPill('With supplier'), actions: button('Print'), body, overlay: sentToast }));

const afterA = approvedPage(`<div class="splitA"><div class="stackA">${steps(approved)}${lines(approved)}
<div class="two">${facts(approved)}${history(approved)}</div></div><div class="stackA">${sidePanel('What now?', `${next(`Ask ${order.supplier.name}`, call, record)}
${next('Stop the order', 'Nothing has arrived yet.', button('Cancel order'))}`)}</div></div>`);
const afterB = approvedPage(`${steps(approved)}${sheet({
  o: approved,
  title: `Ask ${order.supplier.name}`,
  sub: call,
  label: 'Order total',
  foot: button('Cancel order') + record,
})}${strip(approved)}`);

/* ---------- css ---------- */
const noteA = 'Comes from the Purchase orders board, or "Save and continue" on New order (the window opens at once). "Purchase orders" goes to the list, the supplier name opens the supplier. Edit opens New order with this draft. The three dots hold "Cancel order", which asks first. "Send for approval" opens the short window.';
const noteB = 'Comes from the same places. One card: the goods, then the dots ("Cancel order", asks first), Edit and "Send for approval" together at its foot. "Send for approval" opens the window.';

const css = `${orderCss}
.splitA{display:grid;grid-template-columns:1fr 368px;gap:16px;align-items:start;min-height:0}.stackA{display:flex;flex-direction:column;gap:16px;min-width:0}
.splitA.full{flex:1;align-items:stretch}.fill{flex:1}
.two{display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:stretch}
.t20{font-size:20px;font-weight:600;line-height:1.3;letter-spacing:-.2px}
.b.dots{width:44px;padding:0;gap:3px}.b.dots i{width:4px;height:4px;border-radius:2px;background:#222}
.way{list-style:none;display:flex;flex-direction:column;gap:18px;padding:4px 0}.way li{display:flex;gap:12px;align-items:center;position:relative}.way li+li::before{content:'';position:absolute;left:17px;top:-16px;height:14px;width:2px;background:#ffb3c0}
.way i,.av{border-radius:99px;display:grid;place-items:center;flex:none;font-weight:600;font-style:normal}.way i{width:36px;height:36px;font-size:12px}.way p{font-weight:600;line-height:1.35}.me{background:#e9f6ed;color:#067647}.them{background:#fdecf0;color:#c01240}
.way.wide{padding:22px 28px}
.nx{display:flex;flex-direction:column;gap:4px}.nx+.nx{border-top:1px solid #ebebeb;padding-top:16px;margin-top:4px}
.req{padding:16px 24px}.reqf{display:flex;justify-content:flex-end;gap:12px;padding:14px 24px;border-top:1px solid #ebebeb}
.strip{flex-direction:row;justify-content:space-between;gap:24px;padding:16px 24px}.strip .v{font-weight:600;white-space:nowrap}
.dim{position:absolute;inset:0;background:rgba(0,0,0,.5)}
.dlgw{position:absolute;inset:0;display:grid;place-items:center}
.dlg{width:512px;background:#fff;border-radius:20px;display:flex;flex-direction:column}
.dlg header{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:20px 28px 16px}.dlg .x{width:32px;height:32px;border-radius:16px;border:1px solid #ff385c;color:#ff385c;display:grid;place-items:center;flex:none}
.dlg footer{display:flex;justify-content:flex-end;gap:12px;padding:16px 28px 20px;border-top:1px solid #ebebeb}
.ask{display:flex;flex-direction:column;align-items:center;text-align:center;gap:16px;padding:4px 28px 20px}.av{width:64px;height:64px;font-size:16px}.q{font-size:22px;line-height:1.3;margin-bottom:4px}
.sum{width:100%;background:#f7f7f7;border-radius:14px;padding:16px 20px;display:flex;flex-direction:column;gap:14px;text-align:left}.sumt{display:flex;justify-content:space-between;align-items:baseline;border-top:1px solid #ebebeb;padding-top:12px}.sumt b{font-size:22px;font-weight:600}
`;

export default {
  ...shared,
  section: 'po-send',
  title: '10.3 A draft order and "Send for approval", PO-3: version A and version B',
  note: 'Nadia Rahman (manager, limit BDT 50,000) made PO-3 for BDT 16,800, so sending also approves it. Above the limit (PO-4, BDT 84,000) the same window sends it to the owner. "Not yet" and the X close the window and nothing is sent.',
  variants: [
    { name: 'A. The order on the left, "Ready to send?" on the right', note: noteA, css, html: pageA() },
    { name: 'B. One order card, sent from its foot', note: noteB, css, html: pageB() },
    { name: 'A. "Send for approval": the short question', note: '"Approve and send" sends and approves, then shows the frame below.', css, html: pageA(order, true, askA(order, true)) },
    { name: 'B. "Send for approval": the goods and the way they go', note: 'Same two answers. "Approve and send" shows the frame below.', css, html: pageB(order, askB(order, true)) },
    { name: 'A. After "Approve and send": the same order page, with the supplier', note: '"Record the supplier\'s answer" opens the answer drawer. "Cancel order" asks first. Print prints the order.', css, html: afterA },
    { name: 'B. After "Approve and send": the card asks for the supplier\'s answer', note: 'Same controls, at the foot of the card.', css, html: afterB },
    { name: 'A. Above your limit (PO-4): the owner decides', note: '"Send to the owner" sends it. The page then waits for the owner: "PO-4 waits for the owner."', css, html: pageA(bigDraft, false, askA(bigDraft, false)) },
    { name: 'B. Above your limit (PO-4): the owner decides', note: 'Same answers and the same result as A.', css, html: pageB(bigDraft, askB(bigDraft, false)) },
  ],
};
