// Round 3 of the company dashboard. The owner ticked 3 (pink banner) and 6 (figures and charts):
// "this board, and at the top of it a banner". White page, every piece of content in a panel, one icon
// set (the app's own Lucide icons) and one colour rule: pink needs you, ink is fine.
// Figures: dash-data.json, read from the running backend by dash-data.mjs.
import fs from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as L from 'lucide-react';
import { accent, fonts, INK, n, pack, products as art, truck } from './app-dash-kit.mjs';
const D = JSON.parse(fs.readFileSync(new URL('./dash-data.json', import.meta.url), 'utf8'));
const d = D.dashboard, c = d.counts, ROSE = '#c01240';
const today = D.arrivals.map((a) => a.day).sort()[0];
const plus = (k) => new Date(Date.parse(today) + k * 864e5).toISOString().slice(0, 10);
const dm = (iso) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const sum = (list, f) => list.reduce((s, x) => s + Number(f(x)), 0);
const art1 = (name) => art.find((p) => p.name === name);
const short = (name) => name.replace(/ \d.*/, '');
const I = (name, size = 20) => renderToStaticMarkup(createElement(L[name], { size, strokeWidth: 1.75 }));
const tk = (v) => `<span class="cur">BDT</span> ${n(Number(v))}`;

const by = (...s) => D.sales.filter((x) => s.includes(x.status));
const po = (...s) => D.orders.filter((x) => s.includes(x.status));
const arriving = D.arrivals.filter((a) => a.day === today), next = D.arrivals.filter((a) => a.day === plus(1));
const road = by('OUT_FOR_DELIVERY')[0], low = D.stock.filter((s) => s.isLow), soon = D.stock.filter((s) => s.isExpiringSoon);
const open = by('PENDING', 'CONFIRMED', 'PICKING', 'PACKED', 'OUT_FOR_DELIVERY');
const worth = D.stock.map((s) => ({ name: s.name, low: s.isLow, v: (s.onHand - s.quarantined) * Number(s.price) })).sort((a, b) => b.v - a.v);
const split = (list, k, wait) => Object.values(list.reduce((m, x) => { const g = (m[x[k]] ||= { name: x[k], a: 0, b: 0 }); g[x.status === wait ? 'b' : 'a'] += Number(x.totalAmount); return m; }, {})).sort((x, y) => y.a + y.b - x.a - x.b);
const shelves = [sum(d.warehouses, (w) => w.shelvesUsed), sum(d.warehouses, (w) => w.shelvesTotal)];
const inToday = sum(arriving, (a) => a.pieces), toApprove = po('WAITING_FOR_APPROVAL')[0];

/* shell */
const areas = [['House', 'Home'], ['ShoppingCart', 'Buying'], ['ShoppingBag', 'Selling'], ['Package', 'Stock'], ['Building2', 'Company']];
const rail = `<aside class="qr">${truck(54)}<nav>${areas.map(([i, t], k) => `<span class="${k ? '' : 'on'}">${I(i)}${t}</span>`).join('')}</nav><b class="qav">KA</b></aside>`;
const alerts = low.length + soon.filter((s) => !s.isLow).length + c.purchaseOrdersWaitingForApproval;
const side = `<aside class="qs"><h1>${D.company}</h1>${[['LayoutDashboard', 'Dashboard'], ['Bell', 'Alerts', alerts], ['History', 'Activity'], ['ChartColumn', 'Reports']].map(([i, t, k], j) => `<span class="${j ? '' : 'on'}">${I(i, 18)}${t}${k ? `<em>${k}</em>` : ''}</span>`).join('')}<hr>${[['ShoppingBag', 'New shop order'], ['PackageCheck', 'Receive goods'], ['ClipboardList', 'Count stock']].map(([i, t]) => `<span>${I(i, 18)}${t}</span>`).join('')}</aside>`;
const date = new Date(today).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
const top = `<header class="qt"><div><h2>Good morning, ${D.user.split(' ')[0]}</h2><p>${date}</p></div><span class="qib">${I('Bell')}<i></i></span><span class="qb">${I('Warehouse', 18)}${d.warehouses[0].name}${I('ChevronDown', 16)}</span><span class="qb p">${I('Plus', 18)}New purchase order</span></header>`;
const app = (main, cls = '') => `<div class="qa">${rail}${side}<div class="qw">${top}<main class="qm ${cls}">${main}</main></div></div>`;

/* figures: calm ones have an ink icon, the ones that need the owner a pink one */
const cell = (i, label, value, sub, hot) => `<div class="qf ${hot ? 'hot' : ''}"><span class="qi">${I(i)}</span><div><p>${label}</p><b>${value}</b><p>${sub}</p></div></div>`;
const F = {
  stock: () => cell('Package', 'Stock you own', tk(d.stockValue), `${n(sum(D.stock, (s) => s.onHand))} pieces`),
  owe: () => cell('HandCoins', 'You owe suppliers', tk(d.supplierDue), 'Nothing paid yet'),
  due: () => cell('Store', 'Shops owe you', tk(d.shopDue), D.shops.filter((s) => Number(s.due)).map((s) => s.name).join(', ')),
  sold: () => cell('Wallet', 'Sold in 30 days', tk(d.salesLast30Days), `${by('DELIVERED').length} orders delivered`),
  room: () => cell('Warehouse', 'Shelves in use', `${shelves[0]} of ${shelves[1]}`, `${shelves[1] - shelves[0]} still free`),
  here: () => cell('PackageCheck', 'Arriving today', `${n(inToday)} pieces`, `${arriving.length} deliveries`),
  yes: () => cell('ClipboardCheck', 'To approve', `${c.purchaseOrdersWaitingForApproval} order`, toApprove.supplier, 1),
  conf: () => cell('ShoppingBag', 'To confirm', `${c.salesOrdersPending} orders`, `BDT ${n(sum(by('PENDING'), (s) => s.totalAmount))}`, 1),
  low: () => cell('PackageOpen', 'Running low', `${c.lowStock} products`, low.map((s) => short(s.name)).join(', '), 1),
  soon: () => cell('CalendarClock', 'Use soon', `${c.batchesExpiringSoon} batches`, `First on ${dm(soon[0].nextExpiryDate)}`, 1),
};
const figs = (list, s = '') => `<section class="qp qfs" style="${s}">${list.map((k) => F[k]()).join('')}</section>`;
const NEED = ['yes', 'conf', 'low', 'soon'];

/* panels: the same header, body and foot everywhere */
const ICON = { 'Stock by product': 'Package', 'Ordered from suppliers': 'Truck', 'Ordered by shops': 'Store', 'Shop orders': 'ShoppingBag', 'Waiting for you': 'ListChecks' };
const pnl = (t, body, { k = '', right = '', foot = '', s = '' } = {}) => `<section class="qp" style="${s}"><header class="qh"><span class="qti">${ICON[t] ? I(ICON[t]) : ''}</span><h3>${t}${k === '' ? '' : `<em>${k}</em>`}</h3>${right}</header>${body}${foot ? `<footer class="qk">${foot}<span class="qft">${right}</span></footer>` : ''}</section>`;
const key = (a, b) => `<span><i></i>${a}</span><span class="hot"><i></i>${b}</span>`;
const tot = (v) => `<b class="qn">${v}</b>`;
const stock = (o) => pnl('Stock by product', `<div class="qbs">${worth.map((x) => `<div class="${x.low ? 'hot' : ''}"><span class="qg" style="background:${art1(x.name).s}">${pack(art1(x.name).k, 24)}</span><div><p>${x.name}<b>${x.v ? n(x.v) : 'None left'}</b></p>${x.v ? `<i style="width:${(x.v / worth[0].v) * 100}%"></i>` : '<i class="no"></i>'}</div></div>`).join('')}</div>`, { right: tot(tk(d.stockValue)), foot: key('Enough', 'Running low'), ...o });
const cols = (t, list, total, foot, o, fmt = n) => { const m = Math.max(...list.map((x) => x.a + x.b)); const h = (v) => Math.max(3, Math.round((v / m) * 164)); return pnl(t, `<div class="qcs">${list.map((x) => `<div><b>${fmt(x.a + x.b)}</b>${x.b ? `<i class="hot" style="height:${h(x.b)}px"></i>` : ''}${x.a ? `<i style="height:${h(x.a)}px"></i>` : ''}<span>${x.name.replace(/ (Shop|Store)$/, '')}</span></div>`).join('')}</div>`, { right: tot(total), foot, ...o }); };
const buyList = split(D.orders.filter((o) => o.status !== 'DRAFT'), 'supplier', 'WAITING_FOR_APPROVAL'), shopList = split(D.sales, 'shop', 'PENDING');
const suppliers = (o) => cols('Ordered from suppliers', buyList, tk(sum(buyList, (x) => x.a + x.b)), key('Approved', 'Waiting for you'), o);
const shops = (o) => cols('Ordered by shops', shopList, tk(sum(shopList, (x) => x.a + x.b)), key('Confirmed', 'Waiting for you'), o);
const STEP = { PENDING: ['To confirm', 1, 1], CONFIRMED: ['To pick', 1], PICKING: ['Being picked', 2], PACKED: ['Packed', 3], OUT_FOR_DELIVERY: ['On the road', 4], DELIVERED: ['Delivered', 5] };
const flow = (o) => cols('Open shop orders', Object.entries(STEP).slice(0, 5).map(([s, [name]]) => ({ name, a: s === 'PENDING' ? 0 : by(s).length, b: s === 'PENDING' ? by(s).length : 0 })), `${open.length} orders`, key('Moving', 'Waiting for you'), o);
const all = '<span class="qa2">See all</span>';
const orders = (o, rows = 7) => pnl('Shop orders', `<table class="qtb"><thead><tr><th>Order</th><th>Shop</th><th>Area</th><th class="r">Pieces</th><th class="r">Amount</th><th>Progress</th><th></th></tr></thead><tbody>${D.sales.slice(0, rows).map((s) => { const [t, k, hot] = STEP[s.status]; return `<tr><td>${s.soNumber}</td><td><b>${s.shop}</b></td><td>${s.area}</td><td class="r">${s.pieces}</td><td class="r"><b>${n(Number(s.totalAmount))}</b></td><td><span class="qst ${hot ? 'hot' : ''}">${t}<span>${[1, 2, 3, 4, 5].map((j) => `<i class="${j <= k ? 'on' : ''}"></i>`).join('')}</span></span></td><td class="r">${I('ChevronRight', 18)}</td></tr>`; }).join('')}</tbody></table>`, { k: open.length, right: all, ...o }).replace('<em>', '<em class="calm">');
const todo = [['ClipboardCheck', `Approve ${toApprove.poNumber}`, `${toApprove.supplier}`, 'Approve'],
  ...by('PENDING').map((s) => ['ShoppingBag', `Confirm ${s.soNumber}`, s.shop, 'Confirm']),
  ...arriving.map((a) => ['PackageCheck', `Receive ${a.po}`, a.supplier, 'Receive']),
  ...po('APPROVED').map((o) => ['Phone', `Call ${o.supplier}`, `No answer to ${o.poNumber} yet`, 'Open'])];
const tasks = (o, rows = todo.length) => pnl('Waiting for you', `<div class="ql">${todo.slice(0, rows).map(([i, a, b, t], k) => `<div><span class="qi">${I(i)}</span><p><b>${a}</b><small>${b}</small></p><span class="qb s ${k ? '' : 'p'}">${t}</span></div>`).join('')}</div>`, { k: todo.length, right: rows < todo.length ? all : '', ...o });

/* the banner */
const lane = (h = 28) => `<i class="qro" style="height:${h}px"></i>`;
const say = (l, v, cls = '') => `<div class="qy ${cls}"><p>${l}</p><b>${v}</b></div>`;
const drive = (w, right, bottom) => `<span style="position:absolute;right:${right}px;bottom:${bottom}px;line-height:0">${truck(w, { a: '#fff', b: INK })}</span>`;
const g3 = (...x) => `<div class="q3">${x.join('')}</div>`;
const g21 = (a, b, s = '') => `<div class="q21" style="${s}">${a}${b}</div>`;

/* 3: the day on the road */
const scene = () => { const at = (x, l, v, w = 112) => `<span style="position:absolute;left:${x}px;bottom:25px;display:flex;gap:16px;align-items:center;line-height:0">${truck(w, { a: '#fff', b: INK })}<span class="qy" style="line-height:1.3"><p>${l}</p><b>${v}</b></span></span>`;
  return `${at(28, 'Tomorrow', `${n(sum(next, (a) => a.pieces))} pieces`)}${at(296, 'Arriving today', `${n(inToday)} pieces`)}<svg style="position:absolute;left:566px;bottom:28px" width="196" height="132" viewBox="0 0 196 132"><path d="M0 132V42L98 0l98 42v90z" fill="${INK}"/><path d="M38 132V74h120v58z" fill="${accent}"/><text x="98" y="54" fill="#fff" font-family="Figtree" font-size="17" font-weight="700" text-anchor="middle">${d.warehouses[0].name}</text></svg>${at(802, `To ${road.shop}`, `${road.pieces} pieces`)}`; };

/* 2: under every money figure, the place it belongs to */
const spot = (k, body) => `<span style="position:absolute;left:${20 + k * 275.5}px;bottom:25px;line-height:0">${body}</span>`;
const places = () => [`<svg width="124" height="79" viewBox="0 0 124 79"><path d="M0 79V26L62 0l62 26v53z" fill="${INK}"/><path d="M24 79V42h76v37z" fill="${accent}"/><path d="M34 79V60h26v19zM64 79V60h26v19zM49 57V46h26v11z" fill="#fff"/></svg>`, truck(132, { a: '#fff', b: INK }), `<svg width="116" height="79" viewBox="0 0 116 79"><path d="M6 28h104v51H6z" fill="${INK}"/><path d="M18 44h44v24H18zM74 44h24v35H74z" fill="#fff"/><path d="M10 0h96l10 24v6a11.600 8 0 0 1-23.200 0 11.600 8 0 0 1-23.200 0 11.600 8 0 0 1-23.200 0 11.600 8 0 0 1-23.200 0A11.600 8 0 0 1 0 30v-6z" fill="#fff"/><path d="M29.200 0h19.200l-2 24v6a11.600 8 0 0 1-23.200 0v-6zM67.600 0h19.200l6 24v6a11.600 8 0 0 1-23.200 0v-6z" fill="${INK}"/></svg>`, truck(132, { a: INK, b: '#fff', wheel: INK })].map((b, k) => spot(k, b)).join('');

/* 6: the stock itself is the load, each part as wide as its value */
const load = () => { const W = 716, H = 124, list = worth.filter((x) => x.v), total = sum(list, (x) => x.v), gap = 4; let x = 0; const usable = W - gap * (list.length - 1);
  const parts = list.map((p, k) => { const w = (p.v / total) * usable, l = x; x += w + gap; const a = art1(p.name); return `<div style="position:absolute;left:${l}px;width:${w}px;top:0;height:${H}px;background:#fff;border-radius:${k ? 4 : 14}px ${k === list.length - 1 ? 14 : 4}px ${k === list.length - 1 ? 14 : 4}px ${k ? 4 : 14}px;padding:12px 0 0 ${k ? 0 : 16}px;text-align:${k ? 'center' : 'left'}">${pack(a.k, k ? 36 : 44)}<p style="font-size:13px;color:#5f5f5f;margin-top:${k ? 10 : 4}px">${k ? ({ flour: 'Flour', biscuit: 'Biscuit', mango: 'Mango', water: 'Water' })[a.k] : p.name}</p><b style="font-size:${k ? 13 : 16}px;font-weight:700">${n(p.v)}</b></div>`; }).join('');
  const wheel = (cx) => `<circle cx="${cx}" cy="138" r="21" fill="${accent}"/><circle cx="${cx}" cy="138" r="15.500" fill="${INK}"/><circle cx="${cx}" cy="138" r="5.500" fill="#fff"/>`;
  return `<div style="position:absolute;right:32px;bottom:27px;width:${W + 104}px;height:154px">${parts}<svg width="${W + 104}" height="160" style="position:absolute;left:0;top:0;pointer-events:none"><path d="M${W + 6} 34H${W + 52}a20 20 0 0 1 16.500 8.700L${W + 94} 79a24 24 0 0 1 4 13V124a10 10 0 0 1-10 10H${W + 6}z" fill="${INK}"/><path d="M${W + 26} 50H${W + 50}L${W + 74} 82H${W + 26}z" fill="${accent}"/><path d="M20 128H${W + 20}V134H20z" fill="${INK}"/>${[70, 122, W - 60, W + 62].map(wheel).join('')}</svg></div>`; };

const css = `*{box-sizing:border-box;margin:0}.qa{display:flex;width:1440px;height:1480px;overflow:hidden;background:#fff;color:${INK};font:400 14px/1.45 Figtree;font-variant-numeric:tabular-nums}.qa h1,.qa h2,.qa h3{font-weight:600;letter-spacing:-.01em}.qa svg{flex:none}.qa b{font-weight:600}
.qr{width:76px;flex:none;background:${INK};display:flex;flex-direction:column;align-items:center;padding:20px 0}.qr nav{display:grid;gap:8px;margin-top:22px}.qr nav span{width:60px;height:56px;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:12px;font-weight:500;color:#c9c9c9}.qr nav .on{background:#fff;color:${INK};font-weight:600}.qav{margin-top:auto;width:40px;height:40px;border-radius:99px;background:#fff0f3;color:${ROSE};display:grid;place-items:center;font-size:13px}
.qs{width:212px;flex:none;border-right:1px solid #e5e5e5;padding:22px 12px;display:flex;flex-direction:column;gap:4px}.qs h1{font-size:16px;padding:2px 12px 18px}.qs span{display:flex;align-items:center;gap:12px;height:40px;padding:0 12px;border-radius:10px;font-weight:500;color:#3f3f3f}.qs .on{background:${INK};color:#fff;font-weight:600}.qs em{margin-left:auto}.qs hr{border:0;border-top:1px solid #e5e5e5;margin:14px 12px;width:auto}.qa em{font-style:normal;font-size:12px;font-weight:600;min-width:22px;height:22px;padding:0 7px;border-radius:99px;background:#fff0f3;color:${ROSE};display:inline-grid;place-items:center;letter-spacing:0}
.qw{flex:1;min-width:0;display:flex;flex-direction:column}.qt{height:72px;flex:none;border-bottom:1px solid #e5e5e5;display:flex;align-items:center;gap:12px;padding:0 24px}.qt div{margin-right:auto}.qt h2{font-size:20px;line-height:1.3;letter-spacing:-.015em}.qt p{color:#5f5f5f}.qb{height:40px;padding:0 16px;border-radius:99px;border:1px solid #d4d4d4;display:inline-flex;align-items:center;gap:8px;font-weight:600;white-space:nowrap}.qb.s{height:34px;padding:0 14px;font-size:13px}.qb.p{background:${accent};border-color:${accent};color:#fff}.qib{width:40px;height:40px;border:1px solid #d4d4d4;border-radius:99px;display:grid;place-items:center;position:relative}.qib i{position:absolute;right:10px;top:9px;width:9px;height:9px;border-radius:9px;background:${accent};border:2px solid #fff}
.qm{flex:1;min-height:0;padding:24px;display:flex;flex-direction:column;gap:24px}.q3{display:grid;grid-template-columns:repeat(3,352px);gap:24px}.q21{display:grid;grid-template-columns:728px 352px;gap:24px}.grow{flex:1;min-height:0}
.qp{border:1px solid #e0e0e0;border-radius:14px;background:#fff;min-width:0;display:flex;flex-direction:column;overflow:hidden}.qh{height:56px;flex:none;padding:0 20px;display:flex;align-items:center;gap:12px;border-bottom:1px solid #ebebeb}.qh h3{font-size:16px;margin-right:auto;display:flex;align-items:center;gap:8px;white-space:nowrap}.qti,.qk .qft{display:none}.qa .calm{background:#fff;border:1px solid #d4d4d4;color:#222}.qa2{font-weight:600;text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px}.qn{white-space:nowrap}.cur{font-weight:500;font-size:.72em;letter-spacing:0}.qk{height:44px;flex:none;padding:0 20px;border-top:1px solid #ebebeb;display:flex;align-items:center;gap:20px;font-size:13px;color:#5f5f5f}.qk span{display:flex;align-items:center;gap:8px}.qk i{width:10px;height:10px;border-radius:3px;background:${INK}}.qk .hot i{background:${accent}}
.qi{width:40px;height:40px;border-radius:12px;border:1px solid #e0e0e0;display:grid;place-items:center;flex:none}.hot .qi{background:#fff0f3;border-color:#fff0f3;color:${ROSE}}.qfs{display:grid;grid-template-columns:repeat(4,1fr);flex:none;gap:0}.qf{padding:20px;display:flex;gap:14px;border-left:1px solid #ebebeb;min-width:0}.qf:nth-child(4n+1){border-left:0}.qf:nth-child(n+5){border-top:1px solid #ebebeb}.qf>div{min-width:0}.qf p{font-size:13px;color:#5f5f5f;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.qf b{display:block;font-size:21px;font-weight:700;letter-spacing:-.02em;line-height:1.3;white-space:nowrap;margin:1px 0}.qf .cur{color:#5f5f5f}
.qbs{padding:14px 20px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;flex:1}.qbs>div{display:flex;gap:12px;align-items:center}.qbs>div>div{flex:1}.qbs p{display:flex;justify-content:space-between;line-height:1.35}.qbs i{display:block;height:8px;border-radius:4px;background:${INK};margin-top:4px}.qbs .hot i{background:${accent}}.qbs .hot b{color:${ROSE}}.qbs .no{width:8px;background:#fff!important;border:2px solid ${accent}}.qg{width:36px;height:36px;border-radius:10px;display:grid;place-items:center;flex:none}
.qcs{padding:20px 20px 14px;display:flex;gap:16px;flex:1;align-items:stretch}.qcs div{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:3px}.qcs b{margin-bottom:5px}.qcs i{width:100%;max-width:64px;background:${INK};border-radius:4px}.qcs i.hot{background:${accent}}.qcs span{border-top:1px solid #c9c9c9;margin-top:-3px;width:calc(100% + 16px);padding:9px 6px 0;height:46px;font-size:13px;line-height:1.35;text-align:center;color:#3f3f3f}
.qtb{width:100%;border-collapse:collapse;flex:1}.qtb th{font-size:13px;font-weight:500;color:#5f5f5f;text-align:left;height:40px;padding:0 12px}.qtb td{border-top:1px solid #ebebeb;padding:0 12px;height:54px;white-space:nowrap}.qtb td:first-child{color:#5f5f5f}.qtb tr>:first-child{padding-left:20px}.qtb tr>:last-child{padding-right:16px;padding-left:0;width:34px;color:#5f5f5f}.qtb .r{text-align:right}.qtb td.r svg{vertical-align:middle}.qa small{display:block;font-size:13px;color:#5f5f5f;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.qst{display:inline-grid;gap:6px;font-weight:500;line-height:1.2}.qst span{display:flex;gap:3px}.qst i{width:18px;height:4px;border-radius:2px;background:#e0e0e0}.qst .on{background:${INK}}.qst.hot{color:${ROSE};font-weight:600}.qst.hot .on{background:${accent}}
.ql{padding:0 20px;flex:1;display:flex;flex-direction:column}.ql>div{flex:1;min-height:66px;display:flex;align-items:center;gap:12px;border-top:1px solid #ebebeb}.ql>div:first-child{border-top:0}.ql p{flex:1;min-width:0}
.qbn{position:relative;flex:none;background:${accent};overflow:hidden}.qro{position:absolute;left:0;right:0;bottom:0;background:${INK}}.qro:after{content:'';position:absolute;left:0;right:0;top:calc(50% - 1.5px);height:3px;background:repeating-linear-gradient(90deg,#fff 0 28px,transparent 28px 56px)}.qy p{font-size:14px;font-weight:600;color:${INK};white-space:nowrap}.qy b{display:block;font-size:20px;font-weight:700;letter-spacing:-.02em;color:#fff;line-height:1.3;white-space:nowrap}.qy.xl p{font-size:16px}.qy.xl b{font-size:52px;letter-spacing:-.035em;line-height:1.12}.qy.xl .cur{font-size:.5em;font-weight:700;letter-spacing:-.01em}.qy.md b{font-size:26px}
.join .qfs{border:0;border-radius:0}.sheet{padding:0;gap:0}.sheet .qp{border-width:0 0 1px;border-radius:0}.sheet .q3{grid-template-columns:repeat(3,384px);gap:0}.sheet .q21{grid-template-columns:768px 384px;gap:0}.sheet .q3 .qp+.qp,.sheet .q21 .qp+.qp{border-left:1px solid #e5e5e5}.sheet .qh,.sheet .qk{padding:0 24px}.sheet .qfs .qf{padding:20px 24px}`;

export { app, cell, css, D, d, figs, g21, g3, lane, NEED, orders, shops, stock, suppliers, tasks, tk };
const MONEY = ['stock', 'owe', 'due', 'sold'];
export default {
  section: 'company-dashboard-final', title: 'Company dashboard, round 3: banner 3 on board 6',
  note: `For the company owner. White page, every part in its own panel. Pink always means it needs you. All figures read from the running backend (${D.company}).`,
  frame: { width: 1440, height: 1480 }, cols: 2, accent, fonts, wait: 9000, base: css,
  variants: [
    { name: 'Banner behind the figures', html: app(`<div style="margin:-24px -24px 0"><section class="qbn" style="height:248px"><div style="position:absolute;left:24px;top:28px;display:flex;gap:48px;align-items:flex-end">${say('Stock you own', tk(d.stockValue), 'xl')}<div style="display:flex;gap:40px;padding-bottom:5px">${say('Arriving today', `${n(inToday)} pieces`)}${say(`To ${road.shop}`, `${road.pieces} pieces`)}</div></div><i class="qro" style="height:26px;bottom:66px"></i>${drive(190, 40, 89.5)}</section></div><div style="margin-top:-66px;position:relative">${figs(['owe', 'due', 'sold', 'room', ...NEED])}</div>${g3(stock(), suppliers(), shops())}${g21(orders(), tasks(), 'flex:1;min-height:0')}`) },
    { name: 'Money along the road', html: app(`<section class="qp join" style="flex:none"><div class="qbn" style="height:226px"><div style="display:grid;grid-template-columns:repeat(4,1fr);padding-top:28px">${[['Stock you own', d.stockValue], ['You owe suppliers', d.supplierDue], ['Shops owe you', d.shopDue], ['Sold in 30 days', d.salesLast30Days]].map(([l, v]) => say(l, tk(v), 'md').replace('class=', 'style="padding-left:20px" class=')).join('')}</div>${places()}${lane()}</div>${figs(NEED)}</section>${g3(stock(), suppliers(), shops())}${g21(orders(), tasks(), 'flex:1;min-height:0')}`) },
    { name: 'Today on the road', html: app(`<section class="qp join" style="flex:none"><div class="qbn" style="height:184px">${scene()}${lane()}</div>${figs([...MONEY, ...NEED])}</section>${g3(stock(), suppliers(), shops())}${g21(orders(), tasks(), 'flex:1;min-height:0')}`) },
    { name: 'Tasks beside the banner', html: app(`${g21(`<div style="display:flex;flex-direction:column;gap:24px"><section class="qbn" style="flex:1;min-height:236px;border-radius:14px"><div style="position:absolute;left:28px;top:28px">${say('Stock you own', tk(d.stockValue), 'xl')}</div>${lane()}${drive(196, 32, 25.5)}</section><section class="qp qfs" style="grid-template-columns:repeat(3,1fr)">${['owe', 'due', 'sold'].map((k) => F[k]()).join('')}</section></div>`, tasks({}, 5))}${figs(['here', ...NEED.slice(1), ].slice(0, 4))}${g3(stock(), suppliers(), shops())}${orders({ s: 'flex:1;min-height:0' }, 5)}`) },
    { name: 'One sheet, no gaps', html: app(`<section class="qbn" style="height:206px"><div style="position:absolute;left:24px;top:26px;display:flex;gap:48px;align-items:flex-end">${say('Stock you own', tk(d.stockValue), 'xl')}<div style="display:flex;gap:40px;padding-bottom:5px">${say('Arriving today', `${n(inToday)} pieces`)}${say(`To ${road.shop}`, `${road.pieces} pieces`)}</div></div>${lane()}${drive(180, 40, 25.5)}</section>${figs(['owe', 'due', 'sold', 'room', ...NEED])}${g3(stock(), suppliers(), shops())}${g21(orders(), tasks(), 'flex:1;min-height:0')}`, 'sheet') },
    { name: 'Your stock on the truck', html: app(`<div style="margin:-24px -24px 0"><section class="qbn" style="height:236px"><div style="position:absolute;left:24px;top:36px">${say('Stock you own', tk(d.stockValue), 'xl').replace('xl"', 'xl" style="zoom:.86"')}<p style="font-weight:600;margin-top:8px;max-width:230px">${n(sum(D.stock, (s) => s.onHand))} pieces in ${worth.filter((x) => x.v).length} products. Dish soap has run out.</p></div>${load()}${lane()}</section></div>${figs(['owe', 'due', 'sold', 'room', ...NEED])}${g3(flow(), suppliers(), shops())}${g21(orders(), tasks(), 'flex:1;min-height:0')}`) },
  ],
};
