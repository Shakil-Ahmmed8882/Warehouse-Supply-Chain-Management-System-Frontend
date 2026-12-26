// 10.5 Record the supplier's answer, PO-5. Controls follow FollowView.tsx, NextStep.tsx and PhoneAnswerDrawer.tsx:
// Yes or No, a calendar (today onwards, the asked day marked), "Why not?", No answer, Save the answer, Call.
// The typed reason is the example of mock-data/commands/purchase-orders.phone-decline.json.
import { icon, shared } from './receive-window-kit.mjs';
import {
  button, card, count, factList, facts, head, history, kindOf, lines, money, orderCss, orderOf, orderPage,
  productMark, sidePanel, statusPill, steps, supplierOf, toast, weekday,
} from './po-order-kit.mjs';
import { pack } from './receive-window-kit.mjs';

const order = orderOf('PO-5');
const supplier = supplierOf(order);
const person = supplier.contactPerson;
const phone = supplier.phone;
const firstName = supplier.name;
const promised = weekday(order.requestedDeliveryDate);
const reason = 'Out of stock until next month';
const question = `Can you deliver everything on ${order.poNumber}, for ${money(order.totalAmount)}?`;
const initials = person.split(' ').map((w) => w[0]).join('');

const accepted = { ...order, status: 'ACCEPTED', promisedDeliveryDate: order.requestedDeliveryDate };
const declined = { ...order, status: 'DECLINED', declineReason: reason };
const saidYes = { title: `${supplier.name} accepted`, sub: `By phone for ${promised}, 27 December` };
const saidNo = { title: `${supplier.name} said no`, sub: `${reason}, 27 December` };

const phoneIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.200 2 19.800 19.800 0 0 1-8.600-3.100 19.500 19.500 0 0 1-6-6A19.800 19.800 0 0 1 2.100 4.200 2 2 0 0 1 4.100 2h3a2 2 0 0 1 2 1.700c.1 1 .400 1.900.700 2.800a2 2 0 0 1-.500 2.100L8.100 9.900a16 16 0 0 0 6 6l1.300-1.300a2 2 0 0 1 2.100-.400c.9.300 1.800.600 2.800.700a2 2 0 0 1 1.700 2z"/></svg>';
const printBtn = button(`${icon.print(18)}Print`);
const callBtn = button(`${phoneIcon}Call ${person}`);
const withPill = statusPill('With supplier');
const yesPill = statusPill('Accepted', 'ok');
const noPill = statusPill('Declined', 'bad');
const yesToast = toast(`${supplier.name} promised ${promised}.`);
const noToast = toast(`${order.poNumber} is declined.`);

// A declined order stops early (OrderSteps.tsx).
const stopped = `<section class="po-card po-steps">${['Ordered', 'Approved'].map((l) => `<div class="po-step done"><i>${icon.tick(14)}</i><span>${l}</span><u></u></div>`).join('')}<div class="po-step stop"><i>${icon.x(14)}</i><span>Declined</span></div><div style="flex:2"></div></section>`;
const stepsFor = (o) => (o.status === 'DECLINED' ? stopped : steps(o));

/* ---------- A: the order stays the page, the call is a drawer ---------- */
const next = (title, text, action) => `<div class="nx"><p style="font-size:16px;font-weight:600">${title}</p><p class="mu">${text}</p><div class="po-foot">${action}</div></div>`;
const cancelStep = next('Stop the order', 'Nothing has arrived yet.', button('Cancel order'));
const whatNow = {
  APPROVED: next(`Ask ${supplier.name}`, 'Call them and write their answer down, or wait for their answer in the portal.', button('Record the supplier\'s answer', 'p')) + cancelStep,
  ACCEPTED: next('Wait for the goods', `${supplier.name} promised ${promised}.`, callBtn) + cancelStep,
  DECLINED: next('Order it again', 'The same products go into a new order, for this supplier or another.', button('Copy into a new order')),
};
const bannerA = {
  APPROVED: { label: `${supplier.name} has not answered yet`, of: `for ${count(order.piecesOrdered)} pieces` },
  ACCEPTED: { label: `${supplier.name} promised ${promised}`, big: count(order.piecesOrdered), of: 'pieces on the way' },
  DECLINED: { label: `${supplier.name} said no`, big: '0', of: `of ${count(order.piecesOrdered)} pieces will come` },
};
const pageA = (o, { pill, step, overlay = '' }) => orderPage(o, {
  pill, actions: printBtn, overlay,
  body: `${stepsFor(o)}<div class="splitA"><div class="stackA"><section class="po-card">${head(o, { ...bannerA[o.status], height: 120, truckWidth: 130, packSize: 22 })}</section>
${lines(o, { drawn: 28 })}${facts(o)}</div><div class="stackA">${sidePanel('What now?', whatNow[o.status])}${history(o, { more: step ? [step] : [], cls: 'fill' })}</div></div>`,
});

/* ---------- drawer parts ---------- */
const drawer = (body, ready, footLeft = '') => `<div class="dim"></div><aside class="dr"><header><h2 class="t20">Call the supplier</h2><span class="x">${icon.x(16)}</span></header>
<div class="drb">${body}</div><footer>${footLeft}${button('No answer')}${button('Save the answer', ready ? 'p' : 'off')}</footer></aside>`;

// December 2026 starts on a Tuesday; today is the 27th and the order asks for the 30th.
const calendar = (cell) => `<div class="cal" style="--c:${cell}px"><div class="calh"><span>&#171;&#160;&#160;&#8249;</span><b>December 2026</b><span>&#8250;&#160;&#160;&#187;</span></div><div class="calg">${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => `<small>${d}</small>`).join('')}${'<span></span>'.repeat(2)}${Array.from({ length: 31 }, (_, i) => i + 1).map((d) => `<i class="${d < 27 ? 'off' : d === 27 ? 'today' : d === 30 ? 'sel' : ''}">${d}</i>`).join('')}</div></div>`;

const whyNot = `<div class="col" style="gap:8px"><p style="font-weight:600">Why not?</p><div class="area">${reason}<span class="caret"></span></div></div>`;

/* A's drawer: the person on pink, then two numbered questions. */
const num = (n) => `<span class="qn">${n}</span>`;
const sheetA = (answer) => drawer(`<div class="who"><div class="rw" style="gap:12px"><span class="av">${initials}</span><div class="col" style="flex:1"><p style="font-size:16px;font-weight:600">${person}</p><p>${supplier.name}</p></div><span class="b white">${phoneIcon}Call</span></div><p class="tel">${phone}</p></div>
<h3>Ask these two things</h3>
<div class="rw" style="gap:12px">${num(1)}<p style="flex:1">${question}</p><span class="seg"><i class="${answer === 'yes' ? 'on' : ''}">Yes</i><i class="${answer === 'no' ? 'on' : ''}">No</i></span></div>
${answer === 'yes' ? `<div class="rw" style="gap:12px">${num(2)}<p>On which day?</p></div>${calendar(34)}<p class="prom"><span class="mu">They promise</span><b>${promised}</b></p>` : whyNot}`, true);

/* ---------- B: the page is one call card, the drawer reads the order aloud ---------- */
const packRow = (item, n) => `<span class="po-drawn">${Array.from({ length: n }, () => pack(kindOf(item), 18)).join('')}<span class="cs mu">+${count(item.quantityOrdered - n)}</span></span>`;
const goods = (o) => `<div class="goods">${o.items.map((item) => `<div class="good"><div class="rw" style="gap:12px">${productMark(item)}<div class="col" style="flex:1"><h3>${item.product.name}</h3><span class="cs mu">${item.product.sku}</span></div></div>${packRow(item, 44)}
<div class="figs"><div><span class="cs mu">Pieces</span><b>${count(item.quantityOrdered)}</b></div><div><span class="cs mu">Buying price</span><b>${money(item.unitBuyingPrice)}</b></div><div><span class="cs mu">Total</span><b>${money(item.lineTotal)}</b></div></div></div>`).join('')}</div>`;
const cardB = {
  APPROVED: {
    title: `${supplier.name} has not answered yet`,
    sub: `Call ${person} and write the answer down, or wait for their answer in the portal.`,
    banner: { label: `Call ${person} on`, big: phone, of: `about ${order.poNumber}` },
    foot: button('Cancel order') + button(`${phoneIcon}Record the supplier's answer`, 'p'),
  },
  ACCEPTED: {
    title: `${supplier.name} accepted by phone`,
    sub: 'Staff receive the goods when they arrive.',
    banner: { label: 'They promised', big: promised, of: `${count(order.piecesOrdered)} pieces` },
    foot: button('Cancel order') + callBtn,
  },
  DECLINED: {
    title: `${supplier.name} said no`,
    sub: `${reason}.`,
    banner: { label: 'Will not come', big: count(order.piecesOrdered), of: 'pieces' },
    foot: button('Copy into a new order'),
  },
};
const strip = (o) => `<section class="po-card strip">${factList(o).slice(0, 4).map(([k, v]) => `<div><p class="cs mu">${k}</p><p class="v">${v}</p></div>`).join('')}<div><p class="cs mu">Total</p><p class="v">${money(o.totalAmount)}</p></div></section>`;
const trail = (step) => card('History', `<ol class="trail">${[{ title: 'Karim Ahmed made the order', sub: '26 December' }, { title: 'Sent for approval', sub: '26 December' }, { title: 'Karim Ahmed approved it', sub: '26 December' }, step].filter(Boolean).map((s) => `<li class="${s.open ? 'open' : ''}"><i>${s.open ? '' : icon.tick(12)}</i><div><p>${s.title}</p>${s.sub ? `<span class="cs mu">${s.sub}</span>` : ''}</div></li>`).join('')}</ol>`);
const pageB = (o, { pill, step, overlay = '' }) => {
  const c = cardB[o.status];
  return orderPage(o, {
    pill, actions: printBtn, overlay,
    body: `${stepsFor(o)}<section class="po-card"><header class="req"><h2 class="t20">${c.title}</h2><p class="mu">${c.sub}</p></header>
${head(o, { ...c.banner, height: 144, truckWidth: 180, packSize: 26 })}${goods(o)}<footer class="reqf">${c.foot}</footer></section>${strip(o)}${trail(step)}`,
  });
};

const pick = (title, sub, on) => `<div class="pick${on ? ' on' : ''}"><i></i><div><p>${title}</p><span class="cs mu">${sub}</span></div></div>`;
const sheetB = (answer) => drawer(`<div class="caller"><span class="av soft">${initials}</span><div class="col" style="flex:1"><p class="cs mu">${person}, ${supplier.name}</p><p class="tel">${phone}</p></div>${button(`${phoneIcon}Call`)}</div>
<div class="read"><p style="font-size:16px;font-weight:600">${question}</p>${order.items.map((item) => `<div class="rw" style="gap:12px">${productMark(item, 36)}<span style="flex:1">${count(item.quantityOrdered)} ${item.product.name}</span><span class="mu">${money(item.unitBuyingPrice)} each</span></div>`).join('')}</div>
<div class="two">${pick('Yes', 'They can deliver', answer === 'yes')}${pick('No', 'They cannot', answer === 'no')}</div>
${answer === 'yes' ? `<div class="col" style="gap:4px"><p style="font-weight:600">On which day?</p>${calendar(34)}</div>` : whyNot}`, true,
answer === 'yes' ? `<span class="fl"><span class="cs mu">They promise</span><b>${promised}</b></span>` : '');

// Joined, as approved: A's card on top and B's two large choices, both fixed; only what is under them changes.
const sheetJ = (answer) => drawer(`<div class="who"><div class="rw" style="gap:12px"><span class="av">${initials}</span><div class="col" style="flex:1"><p style="font-size:16px;font-weight:600">${person}</p><p>${supplier.name}</p></div><span class="b white">${phoneIcon}Call</span></div><p class="tel">${phone}</p></div>
<div class="read"><p style="font-size:16px;font-weight:600">${question}</p>${order.items.map((item) => `<div class="rw" style="gap:12px">${productMark(item, 36)}<span style="flex:1">${count(item.quantityOrdered)} ${item.product.name}</span><span class="mu">${money(item.unitBuyingPrice)} each</span></div>`).join('')}</div>
<div class="two">${pick('Yes', 'They can deliver', answer === 'yes')}${pick('No', 'They cannot', answer === 'no')}</div>
${answer === 'yes' ? `<div class="col" style="gap:4px"><p style="font-weight:600">On which day?</p>${calendar(30)}</div><p class="prom"><span class="mu">They promise</span><b>${promised}</b></p>` : whyNot}`, true);

/* ---------- css ---------- */
const css = `${orderCss}
.splitA{display:grid;grid-template-columns:1fr 368px;gap:16px;align-items:stretch;flex:1;min-height:0}.stackA{display:flex;flex-direction:column;gap:16px;min-width:0}.fill{flex:1}
.two{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.t20{font-size:20px;font-weight:600;line-height:1.3;letter-spacing:-.2px}
.nx{display:flex;flex-direction:column;gap:4px}.nx+.nx{border-top:1px solid #ebebeb;padding-top:14px;margin-top:2px}
.po-pill.bad{background:#fdeae8;color:#c50000}.po-step.stop i{background:#c50000;color:#fff}.po-step.stop span{font-weight:600}
.req{padding:14px 24px}.reqf{display:flex;justify-content:flex-end;gap:12px;padding:14px 24px}
.goods{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:16px 24px 2px}.good{border-radius:14px;box-shadow:0 1px 6px rgba(0,0,0,.06);padding:14px 16px;display:flex;flex-direction:column;gap:8px}
.figs{display:grid;grid-template-columns:1fr 1fr 1fr;border-top:1px solid #ebebeb;padding-top:8px}.figs div{display:flex;flex-direction:column}.figs b{font-size:16px;font-weight:600}
.strip{flex-direction:row;justify-content:space-between;gap:24px;padding:14px 24px}.strip .v{font-weight:600;white-space:nowrap}
.trail{list-style:none;display:grid;grid-template-columns:repeat(4,1fr);gap:16px;padding:4px 24px 16px}.trail li{display:flex;gap:10px}.trail i{width:22px;height:22px;border-radius:11px;background:#fdecf0;color:#c01240;display:grid;place-items:center;flex:none}.trail p{font-weight:600;line-height:1.35}.trail .open i{width:14px;height:14px;margin:4px;background:#ff385c;box-shadow:0 0 0 4px #fdecf0}
.po-toast.high{bottom:auto;top:5px;right:160px;height:48px}
.dim{position:absolute;inset:0;background:rgba(0,0,0,.5)}
.dr{position:absolute;top:0;right:0;bottom:0;width:576px;background:#fff;display:flex;flex-direction:column}
.dr header{display:flex;align-items:center;justify-content:space-between;padding:16px 32px;border-bottom:1px solid #ebebeb}.dr .x{width:32px;height:32px;border-radius:16px;border:1px solid #ff385c;color:#ff385c;display:grid;place-items:center}
.drb{flex:1;min-height:0;display:flex;flex-direction:column;gap:14px;padding:18px 32px}
.dr footer{display:flex;justify-content:flex-end;align-items:center;gap:12px;padding:14px 32px;border-top:1px solid #ebebeb}.fl{margin-right:auto;display:flex;flex-direction:column}.fl b{font-weight:600}
.who{background:#ff385c;color:#fff;border-radius:14px;padding:16px 20px;display:flex;flex-direction:column;gap:6px}.who .tel{font-size:40px;font-weight:600;line-height:1.2;font-variant-numeric:tabular-nums}.b.white{background:#fff;border-color:#fff;color:#c01240}
.av{width:44px;height:44px;border-radius:22px;background:#fff;color:#c01240;display:grid;place-items:center;font-weight:600;flex:none}.av.soft{background:#fdecf0}
.qn{width:30px;height:30px;border-radius:15px;background:#fdecf0;color:#c01240;display:grid;place-items:center;font-size:12px;font-weight:600;flex:none}
.seg{display:flex;background:#f2f2f2;border-radius:99px;padding:4px;flex:none}.seg i{width:60px;height:34px;border-radius:99px;display:grid;place-items:center;font-weight:500}.seg i.on{background:#ff385c;color:#fff;font-weight:600}
.cal{width:calc(var(--c) * 7 + 72px);margin:0 auto;display:flex;flex-direction:column;gap:4px}.calh{display:flex;justify-content:space-between;align-items:center;height:28px;font-size:16px;color:#6a6a6a}.calh b{color:#222;font-weight:600}
.calg{display:grid;grid-template-columns:repeat(7,1fr);justify-items:center;row-gap:2px}.calg small{font-size:12px;color:#6a6a6a;padding:2px 0}.calg i{width:var(--c);height:var(--c);border-radius:50%;display:grid;place-items:center}.calg i.off{color:#c1c1c1}.calg i.today{border:1px solid #ddd}.calg i.sel{background:#ff385c;color:#fff;font-weight:600;box-shadow:0 0 0 3px #ffd1da}
.prom{display:flex;justify-content:space-between;background:#f7f7f7;border-radius:14px;padding:10px 20px}.prom b{font-weight:600}
.area{height:96px;border:1px solid #ff385c;box-shadow:0 0 0 3px #fdecf0;border-radius:14px;padding:12px 16px;font-size:16px;background:#fff;margin:0 3px}.caret{display:inline-block;width:1px;height:18px;background:#ff385c;vertical-align:-3px;margin-left:1px}
.caller{display:flex;align-items:center;gap:12px}.caller .tel{font-size:30px;font-weight:600;line-height:1.2;font-variant-numeric:tabular-nums}
.read{box-shadow:0 1px 6px rgba(0,0,0,.08);border-radius:14px;padding:14px 16px;display:flex;flex-direction:column;gap:10px}
.pick{display:flex;align-items:center;gap:12px;border-radius:14px;padding:10px 16px;background:#f7f7f7}.pick p{font-size:16px;font-weight:600;line-height:1.3}.pick i{width:20px;height:20px;border-radius:10px;border:1px solid #c1c1c1;background:#fff;flex:none}.pick.on{background:#fdecf0}.pick.on i{border:6px solid #ff385c}
`;

const from = 'Comes from the Purchase orders board (With supplier), the dashboard "Call Fresh Foods" Open, or right after approving.';
const noteA = `${from} "Record the supplier's answer" opens the drawer. Call dials ${phone}. Yes shows the calendar, No asks why. No answer and X close it, nothing saved. Save the answer: Accepted or Declined page. "Cancel order" asks first. Print prints. "Copy into a new order" opens a filled new order.`;
const noteB = `${from} The one card shows the number to call and what to ask; "Record the supplier's answer" opens a drawer that reads the order out. Same exits as A: No answer or X close, Save shows the result, "Cancel order" asks first, the supplier name opens the supplier.`;

// B's history sits at the bottom, so its message shows under the top bar.
const high = (t) => t.replace('class="po-toast"', 'class="po-toast high"');
const v = (name, html, note) => ({ name, note, css, html });
const waiting = { pill: withPill };
const yes = { pill: yesPill, step: saidYes, overlay: yesToast };
const no = { pill: noPill, step: saidNo, overlay: noToast };

export default {
  ...shared,
  section: 'po-answer',
  title: '10.5 Record the supplier\'s answer, PO-5: version A and version B',
  note: 'If the supplier answered in the portal a moment ago, Save shows that answer instead. Staff never see these buttons.',
  variants: [
    v('A. The order stays, "What now?" on the right', pageA(order, waiting), noteA),
    v('B. One call card: who to ring and what to ask', pageB(order, waiting), noteB),
    v('A. Drawer: they accept, pick the day', pageA(order, { ...waiting, overlay: sheetA('yes') })),
    v('B. Drawer: they accept, pick the day', pageB(order, { ...waiting, overlay: sheetB('yes') })),
    v('A. Drawer: they say no, write why', pageA(order, { ...waiting, overlay: sheetA('no') })),
    v('B. Drawer: they say no, write why', pageB(order, { ...waiting, overlay: sheetB('no') })),
    v('A. Saved yes: the order is accepted', pageA(accepted, yes)),
    v('B. Saved yes: the order is accepted', pageB(accepted, { ...yes, overlay: high(yesToast) })),
    v('A. Saved no: the order is declined', pageA(declined, no)),
    v('B. Saved no: the order is declined', pageB(declined, { ...no, overlay: high(noToast) })),
    v('Joined drawer: yes', pageA(order, { ...waiting, overlay: sheetJ('yes') })),
    v('Joined drawer: no', pageA(order, { ...waiting, overlay: sheetJ('no') })),
  ],
};
