// 15.7 Send the goods out: the window of SendOutModal.tsx over a lightly drawn Dispatch page.
// A: the money to collect leads on a pink banner. B: the van is loaded on the right, the orders sit on the left.
// Records: assets/so-flow-data.json. One order is packed for Rana Hossain (SO-4), so one is drawn.
// The 409 words come from the planned screen (screens/15, 15.7 States).
import { icon, pack, shared, truck, whiteTruck } from './receive-window-kit.mjs';
import { page } from './page-kit.mjs';
import { button, count, money, resultBody, sheet, shopFront, soCss, soData, soOf, windowFoot, windowHead } from './so-order-kit.mjs';

const order = soOf('SO-4');
const { shop, delivery } = order;
const driver = delivery.assignedTo.name;
const pieces = order.pieces;
const total = money(order.totalAmount);
const product = order.items[0].product.name;

/* ---------- the Dispatch page, lightly (another drawing designs it) ---------- */
const open = soData['owner GET /deliveries?limit=50'].filter((d) => d.status === 'ASSIGNED' || d.status === 'OUT');
const taken = new Set(open.map((d) => d.salesOrder.id));
const waiting = soData['owner GET /sales-orders?limit=50'].filter((o) => (o.status === 'PACKED' && !taken.has(o.id)) || o.status === 'PICKING');
const own = open.map((d) => [d.shop.name, `${d.salesOrder.soNumber}, ${d.status === 'OUT' ? 'On the road' : 'Ready to go'}`]);
const all = [...own, ...waiting.map((o) => [o.shop.name, `${o.soNumber}, ${o.status === 'PICKING' ? 'Being picked' : 'Needs a person'}`])];
const stopsBody = (rows) => `<div class="bgp"><section class="po-card" style="padding:6px 0">${rows.map(([name, sub], i) => `<div class="bgrow"><i>${i + 1}</i><div><p>${name}</p><span>${sub}</span></div></div>`).join('')}</section><section class="po-card bgmap"></section></div>`;
const staffSide = `<aside class="pk-side"><div class="pk-co">${truck(40, { a: '#ff385c', b: '#222', wheel: '#222' })}<div><strong>City Traders</strong><span>StockFlow</span></div></div>
${[['Buying', ['Arrivals', 'Put on a shelf']], ['Selling', ['Sales orders', 'Pick and pack', 'Dispatch', 'Invoices', 'Shops and dues']], ['Stock', ['Products']]].map(([g, rows]) => `<div class="pk-g">${g}</div><div class="pk-sub">${rows.map((r) => `<div class="pk-i${r === 'Dispatch' ? ' on' : ''}">${r}</div>`).join('')}</div>`).join('')}
<div class="pk-me"><i>RH</i><div><strong>${driver}</strong><span>Staff</span></div></div></aside>`;
const staffPage = (overlay) => page({ active: 'Dispatch', title: 'My deliveries', line: `${own.length} stops`, actions: button('Send out', 'p'), body: stopsBody(own), overlay }).replace(/<aside class="pk-side">[\s\S]*?<\/aside>/, staffSide);
const ownerPage = (overlay) => page({ active: 'Dispatch', title: 'Dispatch', line: `${all.length} stops`, actions: button('Waiting to leave'), body: stopsBody(all), overlay });

/* ---------- shared parts ---------- */
const check = (on) => `<i class="ck ${on ? 'on' : ''}">${on ? icon.tick(16) : ''}</i>`;
const toCollect = (value = total) => `<div style="text-align:right;flex:none"><p class="num" style="font-size:20px;font-weight:600">${value}</p><p class="cs mu">to collect</p></div>`;
const off = (t) => button(t, 'off');
const go = button(`${truckIcon()}Leave with 1 order`, 'p');
const goOff = off(`${truckIcon()}Leave with 0 orders`);
function truckIcon() {
  return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.650a1 1 0 0 0-.220-.624l-3.480-4.350A1 1 0 0 0 17.520 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>';
}
const failed = resultFail('Nothing left', `${order.soNumber} did not leave: This delivery has left already`);
function resultFail(title, line) {
  return `<div class="res bad"><i>${icon.warn(48)}</i><div><h2>${title}</h2><p class="bm mu">${line}</p></div></div>`;
}
const errorFoot = windowFoot(button('Close') + button('Go back and fix', 'p'));

// A carton of the chosen order, with its bottles.
const carton = (w, h) => `<span class="crt" style="width:${w}px;height:${h}px"><span>${pack('water', Math.round(h * 0.42))}${pack('water', Math.round(h * 0.42))}</span></span>`;

/* =============== A: the money first =============== */
const loadBanner = (on) => `<div class="bn"><div class="bnr" style="height:140px"><div style="padding-bottom:16px"><p class="lb">${on ? '1 order' : '0 orders'} in the van, to collect</p><p class="nr"><b>${on ? total : 'BDT 0'}</b><span>for ${on ? count(pieces) : 0} pieces</span></p></div>
<div class="art" style="gap:16px">${whiteTruck(168)}<div class="stack">${Array.from({ length: 3 }, () => (on ? carton(52, 46) : '<span class="slot"></span>')).join('')}</div></div></div><div class="road"></div></div>`;
const orderCard = ({ on, tick = true, who = '' }) => `<div class="box ${on && tick ? 'sel' : ''}">
<div class="rw" style="gap:14px">${tick ? check(on) : ''}${shopFront(72, { goods: ['water', 'water', 'water'], awning: '#ff385c', stripe: '#fdecf0' })}<div style="flex:1;min-width:0"><p class="f6">${shop.name}</p><p class="mu">${order.soNumber}, ${shop.area}, ${count(pieces)} pieces</p></div>${toCollect()}</div>
<div class="rw sb split"><p><span class="mu">${who ? 'Takes it' : 'Deliver to'}</span> ${who || order.deliveryAddress}</p><p><span class="mu">In it</span> ${product}</p></div></div>`;
const aWindow = ({ title = 'What do you load?', line, on, card, foot }) => sheet(`${windowHead(title, line)}${loadBanner(on)}<div class="bd">${card}</div>${windowFoot(foot)}`);

const aAsk = aWindow({ line: '1 order packed for you.', on: true, card: orderCard({ on: true }), foot: button('Not yet') + go });
const aNone = aWindow({ line: '1 order packed for you.', on: false, card: orderCard({ on: false }), foot: button('Not yet') + goOff });
const aDone = sheet(`${resultBody({
  title: 'You are on the way.',
  line: `1 order, ${count(pieces)} pieces.`,
  content: `<div class="box rw" style="gap:14px">${shopFront(64, { goods: ['water', 'water', 'water'], awning: '#ff385c', stripe: '#fdecf0' })}<div style="flex:1"><p class="f6">${shop.name}</p><p class="mu">${order.deliveryAddress}</p></div>${toCollect()}</div>`,
})}${windowFoot(button('Close'))}`, { width: 560 });
const aFail = sheet(`${failed}${errorFoot}`, { width: 560 });
const aRead = aWindow({ title: 'Waiting to leave', line: '1 order packed and waiting to leave.', on: true, card: orderCard({ on: true, tick: false, who: driver }), foot: button('Close') });

/* =============== B: load the van =============== */
const van = (on) => `<svg width="380" height="180" viewBox="0 0 380 180"><rect x="6" y="14" width="250" height="134" rx="14" fill="#fff"/>
<path d="M264 58h56l52 52v38H264z" fill="#fff"/><path d="M280 72h34l30 32h-64z" fill="#ffc2cd"/><rect x="6" y="128" width="366" height="20" fill="#222"/>
${[0, 1, 2].map((i) => (on
  ? `<rect x="${22 + i * 76}" y="66" width="68" height="60" rx="6" fill="#fff3dc"/><rect x="${50 + i * 76}" y="66" width="12" height="14" fill="#f0c98a"/>${[0, 1].map((j) => `<svg x="${30 + i * 76 + j * 26}" y="88" width="28" height="28" viewBox="0 0 48 48">${pack('water', 48)}</svg>`).join('')}`
  : `<rect x="${22 + i * 76}" y="66" width="68" height="60" rx="6" fill="#fdecf0" stroke="#ff385c" stroke-width="2" stroke-dasharray="6 5"/>`)).join('')}
${[68, 318].map((x) => `<circle cx="${x}" cy="150" r="27" fill="#222"/><circle cx="${x}" cy="150" r="11" fill="#fff"/>`).join('')}</svg>`;
const stage = (on) => `<div class="stage"><div class="say"><p class="big">${on ? '1 order' : '0 orders'} in the van</p><p>${on ? count(pieces) : 0} pieces, ${on ? total : 'BDT 0'} to collect</p></div>
<div class="vanw">${van(on)}</div><div class="road"></div></div>`;
const pick = ({ on, tick = true, who = '' }) => `<div class="box ${on && tick ? 'sel' : ''}" style="flex:1;justify-content:space-between">
<div class="rw" style="gap:12px">${tick ? check(on) : ''}<div style="flex:1;min-width:0"><p class="f6">${shop.name}</p><p class="cs mu">${order.soNumber}, ${shop.area}</p></div></div>
<div class="split"><p class="cs mu">${who ? 'Takes it' : 'Deliver to'}</p><p>${who || order.deliveryAddress}</p></div>
<div class="rw split" style="gap:10px"><span class="mk" style="width:40px;height:40px;background:#fdeae8">${pack('water', 28)}</span><div><p class="f6">${count(pieces)} pieces</p><p class="cs mu">${product}</p></div></div>
<div class="rw sb split"><p class="mu">To collect</p><p class="num" style="font-size:22px;font-weight:600">${total}</p></div></div>`;
const bWindow = ({ title = 'What do you load?', line, on, card, foot }) => sheet(`${windowHead(title, line)}<div class="bd"><div class="load"><div class="list">${card}</div>${stage(on)}</div></div>${windowFoot(foot)}`, { width: 920 });

const bAsk = bWindow({ line: '1 order packed for you.', on: true, card: pick({ on: true }), foot: button('Not yet') + go });
const bNone = bWindow({ line: '1 order packed for you.', on: false, card: pick({ on: false }), foot: button('Not yet') + goOff });
const trip = `<div class="trip">${whiteTruck(180)}<div style="display:flex;flex-direction:column;align-items:center">${shopFront(112, { goods: ['water', 'water', 'water'] })}</div></div>`;
const bDone = sheet(`<div class="bn">${trip}<div class="road"></div></div><div class="res" style="padding-top:24px"><div><h2>You are on the way.</h2><p class="bm mu">1 order, ${count(pieces)} pieces.</p></div>
<div class="box rw" style="gap:14px"><i class="who">BB</i><div style="flex:1"><p class="f6">${shop.name}</p><p class="mu">${order.deliveryAddress}</p></div>${toCollect()}</div></div>${windowFoot(button('Close'))}`, { width: 560 });
const bFail = sheet(`<div class="bn warnbar"><div class="trip">${whiteTruck(180)}<span class="stop">${icon.warn(40)}</span></div><div class="road"></div></div><div class="res" style="padding-top:24px"><div><h2>Nothing left</h2><p class="bm mu">${order.soNumber} did not leave: This delivery has left already</p></div></div>${errorFoot}`, { width: 560 });
const bRead = bWindow({ title: 'Waiting to leave', line: '1 order packed and waiting to leave.', on: true, card: pick({ on: true, tick: false, who: driver }), foot: button('Close') });

/* =============== css and notes =============== */
const css = `${soCss}
.bgp{display:grid;grid-template-columns:2fr 3fr;gap:16px;flex:1;min-height:0;opacity:.7}.bgrow{display:flex;gap:12px;align-items:center;padding:12px 18px}.bgrow i{width:28px;height:28px;border-radius:14px;background:#f2f2f2;display:grid;place-items:center;font-style:normal;font-size:12px}.bgrow p{font-weight:600}.bgrow span{font-size:12px;color:#6a6a6a}
.bgmap{background:repeating-linear-gradient(0deg,transparent 0 78px,#f1f1f1 78px 88px),repeating-linear-gradient(90deg,transparent 0 118px,#f1f1f1 118px 128px),#fff}
.ck{width:24px;height:24px;border-radius:7px;border:1px solid #c1c1c1;background:#fff;display:grid;place-items:center;flex:none}.ck.on{background:#ff385c;border-color:#ff385c;color:#fff}
.box.sel{background:#fff5f7}
.wd .b.off{background:#ffc2cd;border-color:#ffc2cd;color:#fff}
.stack{display:flex;gap:6px;margin-bottom:6px;background:#fff;border-radius:8px;padding:8px}.slot{width:52px;height:46px;border:2px dashed #ff385c;border-radius:6px;background:#fdecf0}
.crt{background:#fff3dc;border-radius:6px;display:flex;align-items:flex-end;justify-content:center;padding-bottom:4px}.crt>span{display:flex;gap:2px}
.res.bad>i{background:#c50000}
.load{display:grid;grid-template-columns:344px 1fr;gap:16px;align-items:stretch}.list{display:flex;flex-direction:column;gap:12px}
.stage{background:#ff385c;color:#fff;border-radius:14px;overflow:hidden;display:flex;flex-direction:column;height:320px}.say{padding:20px 24px 0}.say .big{font-size:28px;font-weight:600;line-height:1.25}.say p+p{font-size:16px;font-weight:500}
.vanw{flex:1;display:flex;align-items:flex-end;justify-content:center;margin-bottom:-6px;position:relative;z-index:1}
.trip{background:#ff385c;height:140px;display:flex;align-items:flex-end;justify-content:space-between;padding:0 48px}.trip>svg,.trip>div{margin-bottom:2px}
.stop{width:72px;height:72px;border-radius:36px;background:#fff;color:#c50000;display:grid;place-items:center;align-self:center}`;

const from = 'Comes from: "Send out" at the top of Dispatch, or "Load and leave" on the ready stop.';
const notes = {
  ask: `${from} Ticking or unticking an order changes the van and the button. "Not yet" and X close, nothing changes. "Leave with 1 order" goes to the result.`,
  none: 'Nothing is ticked: the van is empty and the button is off. The top and the order card stay where they are.',
  done: 'Close returns to Dispatch. SO-4 is now "On the road" and its stop shows "I am there" (15.8).',
  fail: 'The app shows this when the order has left already. "Go back and fix" returns to the load step, "Close" returns to Dispatch.',
  read: 'Comes from: "Waiting to leave" at the top of Dispatch. The owner or manager only reads; the only way on is Close. The assigned person leaves with it.',
};
const frames = (tag, list) => [
  { name: `${tag}: the question (staff, ${driver})`, note: notes.ask, css, html: staffPage(list[0]) },
  { name: `${tag}: nothing ticked, button off`, note: notes.none, css, html: staffPage(list[1]) },
  { name: `${tag}: the result`, note: notes.done, css, html: staffPage(list[2]) },
  { name: `${tag}: it did not leave`, note: notes.fail, css, html: staffPage(list[3]) },
  { name: `${tag}: owner or manager, only reads`, note: notes.read, css, html: ownerPage(list[4]) },
];

export default {
  ...shared,
  section: 'send-out',
  title: '15.7 Send the goods out. A: the money first. B: load the van',
  note: `${from} A is frames 01 to 05, B is frames 06 to 10.`,
  variants: [...frames('A', [aAsk, aNone, aDone, aFail, aRead]), ...frames('B', [bAsk, bNone, bDone, bFail, bRead])],
};
