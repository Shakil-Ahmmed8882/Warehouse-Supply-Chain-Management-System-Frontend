// Screen 18.4, the supplier accepts or declines an order, in two arrangements and what each one opens.
// Owner rule: yes and no always open a centred window (a multi-page modal: question, then result),
// the same from the order page and from the list, and no window page scrolls inside.
// Controls follow AnswerOrder.tsx, YesPanel.tsx, NoPanel.tsx, SayNoModal.tsx, AnsweredOrder.tsx,
// OrderHead.tsx, OrderSteps.tsx and promise-days.ts. Records: assets/po-flow-data.json (PO-5).
// "Change the day" (API-18-1) has no API yet, so it is not drawn.
// "Out of stock until next month" is the example of mock-data/commands/purchase-orders.phone-decline.json.
import { banner, icon, mark, pack, packsBox, shared, whiteTruck } from './receive-window-kit.mjs';
import orderList from './portal-orders-variants.mjs';
import { companyMark, count, kindOf, line, money, orderOf, portalCss, portalPage, total, weekday } from './portal-kit.mjs';

const order = orderOf('PO-5');
const pieces = total(order, 'quantityOrdered');
const reason = 'Out of stock';
const words = 'Out of stock until next month';
const question = `Can you bring ${pieces} pieces to ${order.deliverTo.name}?`;
const saidYes = 'You said yes. Bring it on 30 December';
const saidNo = 'You said no to this order';
const inShort = `${pieces} pieces, ${money(order.totalAmount)}, to ${order.deliverTo.name}`;
const chevron = line('M9 6l6 6-6 6', 14);

// After an answer nothing waits, so the menu loses its number.
const page = (body, { answered = false, overlay = '' } = {}) => {
  const html = portalPage({ body, overlay });
  return answered ? html.replace('<b>1</b>', '') : html;
};

/* ---------- parts both versions use ---------- */
const crumbs = `<p class="crumb"><span>Purchase orders</span>${chevron}<strong>${order.poNumber}</strong></p>`;
const head = (title) => `<div class="hd1">${crumbs}<div class="rw" style="gap:16px">${companyMark(52)}<div style="min-width:0"><h1>${title}</h1>
<p class="mu">${order.poNumber} from City Traders, ${money(order.totalAmount)}. Wanted by ${weekday(order.requestedDeliveryDate)}.</p>
<p class="mu">Deliver to ${order.deliverTo.name}, ${order.deliverTo.address}</p></div></div></div>`;

const load = Array.from({ length: 10 }, (_, i) => (i < 5 ? 'biscuit' : 'mango'));
const art = `<div class="rw" style="gap:18px;align-items:flex-end">${whiteTruck(176)}<div style="margin-bottom:6px">${packsBox(load, 28)}</div></div>`;
const asks = banner({ label: 'Waits for your answer', big: pieces, of: 'pieces to bring', art });
const promised = banner({ label: 'You promised', big: '30 December', of: `${pieces} pieces to bring`, art });

const radio = (on) => `<u class="radio${on ? ' on' : ''}"></u>`;
const choice = (title, on = false, note = '') => `<div class="ch${on ? ' on' : ''}">${radio(on)}<strong>${title}</strong><span class="mu">${note}</span></div>`;
const dayList = [['Monday', '28 December', '2 days early'], ['Tuesday', '29 December', '1 day early'], ['Wednesday', '30 December', 'On the wanted day']];
const reasonList = ['Out of stock', 'The price has changed', `We cannot deliver to ${order.deliverTo.name}`, 'Something else'];
const typed = `<label class="why"><strong>Tell City Traders why</strong><span>${words}</span></label>`;

// December 2026 starts on a Tuesday. Days before today cannot be picked; the wanted day is marked.
const calendar = (picked) => `<div class="cal"><div class="rw sb"><span class="nav">${line('M11 7l-5 5 5 5M18 7l-5 5 5 5', 18)}${line('M15 6l-6 6 6 6', 18)}</span><strong>December 2026</strong><span class="nav">${line('M9 6l6 6-6 6', 18)}${line('M6 7l5 5-5 5M13 7l5 5-5 5', 18)}</span></div>
<div class="grid">${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => `<em>${d}</em>`).join('')}<span></span><span></span>${Array.from({ length: 31 }, (_, i) => i + 1)
  .map((d) => `<span class="${d < 27 ? 'off' : ''}${d === 27 ? ' today' : ''}${d === 30 ? ' wanted' : ''}${d === picked ? ' picked' : ''}">${d}</span>`).join('')}</div></div>`;

/* ---------- the windows: a question page, then a result page ---------- */
const close = `<span class="x">${icon.x(16)}</span>`;
const windowOf = ({ width, title, sub, top = '', body, foot }) => `<div class="veil"><div class="dlg" style="width:${width}px"><header><h2>${title}</h2><p class="mu">${sub}</p>${close}</header>${top}
<div class="dbd">${body}</div><footer>${foot}</footer></div></div>`;
const result = ({ bad = false, title, message, foot }) => `<div class="veil"><div class="dlg res" style="width:448px"><span class="big-mark${bad ? ' bad' : ''}">${bad ? icon.x(48) : icon.tick(48)}</span>
<div><h2>${title}</h2><p class="mu">${message}</p></div><footer>${foot}</footer></div></div>`;
const yesDone = result({ title: 'You said yes', message: `City Traders will see it. Bring ${pieces} pieces to ${order.deliverTo.name} on 30 December.`, foot: '<span class="b">Close</span>' });
const noDone = result({ title: 'You said no', message: `City Traders will see your reason for ${order.poNumber}.`, foot: '<span class="b">Close</span>' });
const failed = result({ bad: true, title: 'That did not work', message: 'Nothing was saved. Please try again.', foot: '<span class="b">Close</span><span class="b p">Go back and fix</span>' });
const movedOn = result({ bad: true, title: 'That did not work', message: 'City Traders cancelled this order. Your answer was not saved.', foot: '<span class="b">Close</span>' });

// A: narrow windows, one choice under the other.
const yesA = (other = false) => windowOf({
  width: 480, title: `Say yes to ${order.poNumber}?`, sub: inShort,
  body: `<p class="lead">We bring all ${pieces} on</p><div class="chs">${dayList.map(([w, d, note]) => choice(`${w} ${d}`, !other && d.startsWith('30'), note)).join('')}${choice('Another day', other)}</div>${other ? calendar(31) : ''}`,
  foot: `<span class="b">Go back</span><span class="b p">Yes, on ${other ? '31' : '30'} December</span>`,
});
const noA = windowOf({
  width: 480, title: `Say no to ${order.poNumber}?`, sub: 'This cannot be taken back. City Traders will see your reason.',
  body: `<p class="lead">Because</p><div class="chs">${reasonList.map((name) => choice(name, name === reason)).join('')}</div>`,
  foot: '<span class="b">Go back</span><span class="b red-b">Say no</span>',
});

// B: wide windows, the day or the goods drawn on top, choices as tiles.
const truckArt = (w) => `<div class="rw" style="gap:18px;align-items:flex-end">${whiteTruck(w)}<div style="margin-bottom:6px">${packsBox(load, 22)}</div></div>`;
const tile = (on, top, main, note) => `<div class="tile${on ? ' on' : ''}">${radio(on)}<span class="cs mu">${top}</span><strong>${main}</strong><span class="cs mu">${note}</span></div>`;
const yesB = (other = false) => windowOf({
  width: 760, title: `Say yes to ${order.poNumber}?`, sub: inShort,
  top: banner({ label: 'We bring it on', big: `${other ? '31' : '30'} December`, of: `all ${pieces} pieces`, art: truckArt(138) }),
  body: `<div class="tiles">${dayList.map(([w, d, note]) => tile(!other && d.startsWith('30'), w, d, note)).join('')}${tile(other, 'Another day', 'Pick one', 'From today')}</div>${other ? calendar(31) : ''}`,
  foot: `<span class="b">Go back</span><span class="b p">Yes, on ${other ? '31' : '30'} December</span>`,
});
const goodsLine = `<div class="rw" style="gap:28px">${order.items.map((i) => `<span class="rw" style="gap:10px">${mark(kindOf(i), 40)}<span><b class="num">${count(i.quantityOrdered)}</b> ${i.product.name}</span></span>`).join('')}</div>`;
const noB = windowOf({
  width: 720, title: `Say no to ${order.poNumber}?`, sub: 'This cannot be taken back. City Traders will see your reason.',
  body: `${goodsLine}<p class="lead">Because</p><div class="chs two">${reasonList.map((name) => choice(name, name === 'Something else')).join('')}</div>${typed}`,
  foot: '<span class="b">Go back</span><span class="b red-b">Say no</span>',
});

/* ---------- the order page: it shows, the two buttons open the windows ---------- */
const buttons = '<div class="rw" style="gap:12px;justify-content:flex-end"><span class="b">Say no</span><span class="b p">Say yes</span></div>';
const lineCard = (i) => `<div class="rw" style="gap:14px;min-width:0">${mark(kindOf(i), 48)}<div style="flex:1;min-width:0"><h3>${i.product.name}</h3><p class="cs mu">${money(i.unitBuyingPrice)} a piece</p></div>
<div style="text-align:right"><p><b class="num big">${count(i.quantityOrdered)}</b> <span class="mu">pieces</span></p><p class="cs mu">${money(i.lineTotal)}</p></div></div>`;
const boxes = (i, size = 34) => `<div class="qp">${Array.from({ length: i.quantityOrdered / 10 }, () => pack(kindOf(i), size)).join('')}</div>`;
const headA = (title, more) => `<section class="qc">${head(title)}${more}</section>`;
const goodsA = (right = '') => `<section class="qc qg"><div class="two">${order.items.map((i) => `<div class="pc">${lineCard(i)}${boxes(i)}</div>`).join('')}</div>
<div class="rw sb foot"><span class="cs mu">Each drawn pack is 10 pieces</span>${right}</div></section>`;

const stepsAcross = (no) => {
  const names = no ? ['Sent to you', 'You said no', '', ''] : ['Sent to you', 'You said yes', 'On the way', 'Arrived'];
  const at = no ? ['done', 'bad', '', ''] : ['done', 'done', 'now', ''];
  return `<ol class="across">${names.map((name, i) => `<li class="${at[i]}"><u>${at[i] === 'done' ? icon.tick(14) : at[i] === 'bad' ? icon.x(14) : ''}</u><span>${name}</span></li>`).join('')}</ol>`;
};
const stepsDown = (state) => {
  const names = { ask: ['Sent to you', 'Your answer', 'On the way', 'Arrived'], yes: ['Sent to you', 'You said yes', 'On the way', 'Arrived'], no: ['Sent to you', 'You said no', '', ''] }[state];
  const at = { ask: ['done', 'now', '', ''], yes: ['done', 'done', 'now', ''], no: ['done', 'bad', '', ''] }[state];
  return `<ol class="down">${names.map((name, i) => `<li class="${at[i]}"><u>${at[i] === 'done' ? icon.tick(14) : at[i] === 'bad' ? icon.x(14) : ''}</u><span>${name}</span></li>`).join('')}</ol>`;
};

const pageA = headA(question, asks) + goodsA(buttons);
const yesAnsweredA = headA(saidYes, promised + stepsAcross(false)) + goodsA('<span class="mu">City Traders has not counted yet.</span>');
const noAnsweredA = `${headA(saidNo, stepsAcross(true))}<section class="qc rsn"><h3>Your reason</h3><p>${reason}</p></section>${goodsA()}`;

/* ---------- B: the order on the left, where it is and the two buttons on the right ---------- */
const product = (i) => `<div class="pc"><div class="rw" style="gap:12px">${mark(kindOf(i), 44)}<div><h3>${i.product.name}</h3><p class="cs mu">${money(i.unitBuyingPrice)} a piece</p></div></div>
${boxes(i)}<div class="rw sb qf"><div><p class="cs mu">Pieces</p><p class="num big">${count(i.quantityOrdered)}</p></div><div style="text-align:right"><p class="cs mu">Total</p><p class="num big">${money(i.lineTotal)}</p></div></div></div>`;
const sheet = (title, top, note = '') => `<section class="qc sheet">${head(title)}${top}<div class="two qpr">${order.items.map(product).join('')}</div>
<div class="rw sb foot"><span class="cs mu">Each drawn pack is 10 pieces</span><span class="mu">${note}</span></div></section>`;
const split = (left, right) => `<div class="qs">${left}<aside class="qc side">${right}</aside></div>`;
const fact = (k, v) => `<div><p class="cs mu">${k}</p><p style="font-size:16px;font-weight:600">${v}</p></div>`;

const pageB = split(sheet(question, asks), `<h2>Where it is</h2>${stepsDown('ask')}<div class="facts2">${fact('Wanted by', weekday(order.requestedDeliveryDate))}${fact('Your total', money(order.totalAmount))}</div><div style="margin-top:auto">${buttons}</div>`);
const yesAnsweredB = split(sheet(saidYes, promised, 'City Traders has not counted yet.'), `<h2>Where it is</h2>${stepsDown('yes')}`);
const noAnsweredB = split(sheet(saidNo, ''), `<h2>Where it is</h2>${stepsDown('no')}<div class="quote"><p class="cs mu">Your reason</p><p>${words}</p></div>`);

/* ---------- the same windows over the orders list (18.3) ---------- */
const withButtons = (html, one) => html.replace(one, '<span class="b">Say no</span><span class="b p">Say yes</span>');
const over = (html, overlay) => `${html.slice(0, html.lastIndexOf('</div>'))}${overlay}</div>`;
const listA = withButtons(orderList.variants[0].html, '<span class="b p act">Answer</span>');
const listB = withButtons(orderList.variants[2].html, '<span class="b p">Answer PO-5</span>');

const css = `${portalCss}
h1{font-size:22px;font-weight:600;line-height:1.25}h2{font-size:22px;font-weight:600;letter-spacing:0;margin:0}h3{font-weight:600}
.qc{background:#fff;border-radius:14px;box-shadow:0 1px 6px rgba(0,0,0,.06);min-width:0;display:flex;flex-direction:column;overflow:hidden;flex:none}
.big{font-size:20px;font-weight:600}.b{height:48px}
.hd1{padding:16px 24px;display:flex;flex-direction:column;gap:12px}.crumb{display:flex;align-items:center;gap:6px;font-size:12px;color:#6a6a6a}.crumb strong{color:#222;font-weight:400}
.hd1+.bn .bnr{height:112px;padding:0 24px}
.lead{font-size:16px;font-weight:600}
.chs{display:flex;flex-direction:column;gap:8px}.chs.two{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.ch{display:flex;align-items:center;gap:12px;height:46px;padding:0 16px;border-radius:14px;border:1px solid #ebebeb;flex:none}.ch strong{flex:1;font-size:15px;font-weight:600}.ch.on{background:#fdecf0;border-color:#fdecf0}
.radio{display:block;width:20px;height:20px;border-radius:99px;border:1px solid #c1c1c1;background:#fff;flex:none;text-decoration:none}.radio.on{border:6px solid #ff385c}
.tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.tile{display:flex;flex-direction:column;gap:2px;padding:12px 14px;border-radius:14px;border:1px solid #ebebeb}.tile .radio{margin-bottom:6px}.tile strong{font-size:16px;font-weight:600}.tile.on{background:#fdecf0;border-color:#fdecf0}
.cal{width:300px;margin:0 auto;flex:none}.cal .nav{display:flex;gap:12px;color:#6a6a6a}.cal .grid{display:grid;grid-template-columns:repeat(7,1fr);justify-items:center;margin-top:4px}
.cal em{font-size:12px;color:#6a6a6a;height:22px}.cal .grid span{width:34px;height:34px;border-radius:99px;display:grid;place-items:center;font-size:13px}
.cal .off{color:#c1c1c1}.cal .today{border:1px solid #c1c1c1}.cal .wanted{background:#fdecf0;color:#c01240;font-weight:600}.cal .picked{background:#ff385c;color:#fff;font-weight:600}
.why{display:flex;flex-direction:column;gap:6px}.why strong{font-weight:600}.why>span{display:block;height:80px;border:1px solid #c1c1c1;border-radius:14px;padding:12px 16px;font-size:15px}
.veil{position:absolute;inset:0;background:rgba(0,0,0,.45);display:grid;place-items:center;z-index:5}
.dlg{background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 4px 8px rgba(0,0,0,.1)}.dlg header{position:relative;padding:18px 64px 16px 28px;border-bottom:1px solid #ebebeb}
.dlg .x{position:absolute;right:20px;top:20px;width:32px;height:32px;border-radius:99px;border:1px solid #c1c1c1;display:grid;place-items:center}
.dlg .bnr{height:112px;padding:0 28px}.dlg .nr b{font-size:40px;white-space:nowrap}.dlg .nr span{white-space:nowrap}
.dbd{padding:18px 28px;display:flex;flex-direction:column;gap:12px}
.dlg footer{display:flex;justify-content:flex-end;gap:12px;padding:16px 28px;border-top:1px solid #ebebeb}.b.red-b{background:#c50000;border-color:#c50000;color:#fff}
.dlg.res{display:flex;flex-direction:column;align-items:center;gap:24px;padding-top:36px;text-align:center}.res>div{padding:0 32px;display:flex;flex-direction:column;gap:8px}.res footer{align-self:stretch}
.big-mark{width:104px;height:104px;border-radius:99px;background:#067647;color:#fff;display:grid;place-items:center}.big-mark.bad{background:#fdeae8;color:#c50000}
.quote{background:#f7f7f7;border-radius:8px;padding:12px 16px}
.across{display:grid;grid-template-columns:repeat(4,1fr);list-style:none;margin:0;padding:18px 24px}
.across li{position:relative;display:flex;flex-direction:column;align-items:center;gap:8px;min-height:56px;color:#6a6a6a}.across li+li::before{content:'';position:absolute;right:50%;top:14px;width:100%;height:2px;background:#ebebeb}
.across li.done::before,.across li.now::before,.across li.bad::before{background:#ffb3c0}
.across u,.down u{position:relative;z-index:1;width:30px;height:30px;border-radius:99px;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.14);display:grid;place-items:center;text-decoration:none;flex:none}
li.done,li.now,li.bad{color:#222}li.done u{background:#fdecf0;color:#c01240}li.now{font-weight:600}li.now u{background:#ff385c;box-shadow:0 0 0 4px #fdecf0}li.bad{font-weight:600}li.bad u{background:#c50000;color:#fff}
.qg{flex:1;min-height:0;padding:16px 24px;gap:12px}.qg .two{flex:1;min-height:0}
.two{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.pc{border-radius:14px;box-shadow:0 1px 8px rgba(0,0,0,.07);padding:16px;display:flex;flex-direction:column;gap:12px;min-width:0;min-height:0}
.qp{display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:4px;flex:1;min-height:0;overflow:hidden}
.foot{border-top:1px solid #ebebeb;padding-top:12px;flex:none}
.rsn{padding:14px 24px;gap:2px}
.qs{display:grid;grid-template-columns:1fr 340px;gap:16px;flex:1;min-height:0}
.sheet{min-height:0}.sheet .qpr{flex:1;min-height:0;padding:16px 24px}.sheet .foot{margin:0 24px;padding:12px 0 14px}.qf{border-top:1px solid #ebebeb;padding-top:10px;white-space:nowrap}
.sheet .nr,.sheet .nr b,.sheet .nr span{white-space:nowrap}.sheet .nr b{font-size:40px}
.side{padding:20px 24px;gap:20px;min-height:0}.facts2{display:flex;flex-direction:column;gap:14px;border-top:1px solid #ebebeb;padding-top:16px}
.down{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:32px}
.down li{position:relative;display:flex;align-items:center;gap:14px;min-height:30px;color:#6a6a6a}.down li+li::before{content:'';position:absolute;left:14px;bottom:30px;height:32px;width:2px;background:#ebebeb}
.down li.done::before,.down li.now::before,.down li.bad::before{background:#ffb3c0}.down li.done,.down li.now,.down li.bad{color:#222}`;

const done = { answered: true };
export default {
  ...shared,
  base: orderList.base + css,
  title: 'Supplier portal: accept or decline an order (18.4), PO-5',
  note: 'From: PO-5 in Purchase orders, Home, the order email. "Say yes" and "Say no" always open a window, here and on the list; its second page says what happened. "Go back" and Close shut it; the breadcrumb goes to the list.',
  variants: [
    { name: 'A: the order, it waits for the answer', html: page(pageA) },
    { name: 'A: "Say yes", the wanted day chosen', html: page(pageA, { overlay: yesA() }) },
    { name: 'A: "Say yes", "Another day"', html: page(pageA, { overlay: yesA(true) }) },
    { name: 'A: yes, the result page', html: page(yesAnsweredA, { answered: true, overlay: yesDone }) },
    { name: 'A: "Say no" asks the reason', html: page(pageA, { overlay: noA }) },
    { name: 'A: no, the result page', html: page(noAnsweredA, { answered: true, overlay: noDone }) },
    { name: 'A: the error page', html: page(pageA, { overlay: failed }) },
    { name: 'A: the same window over the list', html: over(listA, yesA()) },
    { name: 'A: the order after yes', html: page(yesAnsweredA, done) },
    { name: 'A: the order after no', html: page(noAnsweredA, done) },
    { name: 'B: the order, it waits for the answer', html: page(pageB) },
    { name: 'B: "Say yes", the wanted day chosen', html: page(pageB, { overlay: yesB() }) },
    { name: 'B: "Say yes", "Another day"', html: page(pageB, { overlay: yesB(true) }) },
    { name: 'B: yes, the result page', html: page(yesAnsweredB, { answered: true, overlay: yesDone }) },
    { name: 'B: "Say no" asks the reason, "Something else"', html: page(pageB, { overlay: noB }) },
    { name: 'B: no, the result page', html: page(noAnsweredB, { answered: true, overlay: noDone }) },
    { name: 'B: the error page, when City Traders cancelled meanwhile', html: page(pageB, { overlay: movedOn }) },
    { name: 'B: the same window over the list', html: over(listB, noB) },
    { name: 'B: the order after yes', html: page(yesAnsweredB, done) },
    { name: 'B: the order after no', html: page(noAnsweredB, done) },
  ],
};
