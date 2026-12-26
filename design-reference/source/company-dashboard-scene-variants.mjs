// Round 5 of the company dashboard. The owner ticked 4 of round 4 (extra large titles) and asked for the
// banner in the primary colour, with as many visual assets as possible and nothing generic. Six drawn
// scenes, each showing true facts of the demo company; the panels below use pictures instead of icons.
import { accent, INK, n, pack, products as kitProducts, truck } from './app-dash-kit.mjs';
import { app, css as kit, D, d, tk } from './company-dashboard-final-variants.mjs';
const fonts = 'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800;900&display=swap';
const TONE = '#e8274d', PALE = '#fff0f3', ROSE = '#c01240', BW = 1102;
const P = (name) => kitProducts.find((p) => p.name === name);
const K = Object.fromEntries(kitProducts.map((p) => [p.k, p]));
const SHOP = { 'Rupali Traders': '#f59e0b', 'Green Corner Shop': '#2f8a53', 'New Madina Store': '#2b8fc0', 'Bhai Bhai Store': '#7a4fb5' };
const put = (svg, x, y) => svg.replace('<svg ', `<svg x="${x}" y="${y}" `);
const pk = (k, s, x, y) => put(pack(k, s), x, y);
const T = (x, y, t, { s = 14, w = 700, f = '#fff', a = 'middle' } = {}) => `<text x="${x}" y="${y}" fill="${f}" font-size="${s}" font-weight="${w}" text-anchor="${a}">${t}</text>`;
const R = (x, y, w, h, f, r = 0, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${more}/>`;
const dash = (y, x = -16) => `<path d="M${x} ${y}H${BW}" stroke="#fff" stroke-width="3" stroke-dasharray="28 28"/>`;
const road = (y, h) => R(0, y, BW, h, INK) + dash(y + h / 2);
const drive = (w, x, y, o = { a: '#fff', b: INK }) => truck(w, { ...o, x, y: y - (w * 129) / 232 + w * 0.0195 });

/* a shop: the awning carries the colour of that shop everywhere on the page */
const store = (x, y, w, c, goods = [], name = '', door = '#fff') => { const s = w / 150; return `<g transform="translate(${x} ${y - (name ? 128 : 104) * s}) scale(${s})">${name ? `${R(12, 0, 126, 26, '#fff', 5)}${T(75, 18, name, { s: 13.5, f: INK })}<g transform="translate(0 24)">` : '<g>'}${R(8, 24, 134, 80, INK)}${R(18, 50, 78, 42, '#fff')}${R(104, 50, 28, 54, door)}${goods.map((k, i) => pk(k, 30, 22 + i * 24 + (goods.length < 3 ? (3 - goods.length) * 12 : 0), 58)).join('')}${[0, 1, 2, 3, 4].map((i) => `<path d="M${i * 30 + (i < 1 ? 6 : 0)} 0H${i * 30 + (i > 3 ? 24 : 30)}V0L${i * 30 + 30} 26v8a15 10 0 0 1-30 0v-8z" fill="${i % 2 ? '#fff' : c}"/>`).join('')}</g></g>`; };
/* the warehouse, its door open on the goods */
const hall = (x, y, w) => { const s = w / 180; return `<g transform="translate(${x} ${y - 118 * s}) scale(${s})"><path d="M0 118V42L90 0l90 42v76z" fill="${INK}"/>${T(90, 38, d.warehouses[0].name, { s: 14 })}${R(24, 50, 132, 68, '#fff')}${R(24, 81, 132, 4, INK)}${['rice', 'rice', 'biscuit', 'biscuit'].map((k, i) => pk(k, 28, 31 + i * 31, 53)).join('')}${['mango', 'mango', 'water', 'water'].map((k, i) => pk(k, 30, 30 + i * 31, 87)).join('')}</g>`; };
const town = (y) => { const b = [[0, 70], [64, 104], [118, 56], [214, 88], [262, 120], [320, 72], [408, 96], [470, 60], [556, 112], [604, 78], [690, 100], [742, 64], [820, 116], [872, 84], [958, 104], [1010, 70], [1060, 96]]; return b.map(([x, h], i) => `${R(x, y - h, i % 3 ? 48 : 56, h, TONE)}${[0, 1, 2].filter((r) => h - 18 - r * 26 > 24).map((r) => [0, 1].map((q) => R(x + 10 + q * 18, y - h + 14 + r * 26, 9, 12, accent)).join('')).join('')}`).join(''); };
const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${R(-2.5, -30, 5, 30, INK)}<circle cy="-42" r="19" fill="#fff"/></g>`;
const lorryCab = (x, y, s, c = INK) => `<g transform="translate(${x} ${y - 114 * s}) scale(${s})"><path d="M0 8H46a22 22 0 0 1 18.500 10L92 58a26 26 0 0 1 4 14V96a10 10 0 0 1-10 10H0z" fill="${c}"/><path d="M18 24H43L66 60H18z" fill="${accent}"/></g>`;
const wheel = (x, y, r = 17) => `<circle cx="${x}" cy="${y - r}" r="${r + 5}" fill="${accent}"/><circle cx="${x}" cy="${y - r}" r="${r}" fill="${INK}"/><circle cx="${x}" cy="${y - r}" r="${r * 0.36}" fill="#fff"/>`;

/* money: one row over the picture, or a square of four beside it */
const M = [['Stock you own', d.stockValue], ['You owe suppliers', d.supplierDue], ['Shops owe you', d.shopDue], ['Sold in 30 days', d.salesLast30Days]];
const money = (four) => `<div class="my ${four ? 'four' : ''}">${M.map(([l, v]) => `<div><p>${l}</p><b>${tk(v)}</b></div>`).join('')}</div>`;
const ban = (h, art, four) => `<div class="qbn" style="height:${h}px"><svg width="${BW}" height="${h}" viewBox="0 0 ${BW} ${h}" font-family="Figtree" style="position:absolute;inset:0">${art}</svg>${money(four)}</div>`;
const CW = BW / 4;

const street = () => { const y = 262; return ban(292, `${town(y)}${road(y, 30)}${hall(20, y, 172)}${drive(176, CW + 20, y)}${store(CW * 2 + 20, y, 150, '#fff', ['rice', 'biscuit', 'water'])}${drive(176, CW * 3 + 20, y, { a: INK, b: '#fff', wheel: INK })}${[222, 500, 762, 1050].map((x, i) => tree(x, y, i % 2 ? 0.9 : 1.1)).join('')}`); };

/* the real racks: A to D, five shelves each, one pack for every 100 pieces */
const SHELF = { 'A-01': ['flour', 50], 'A-04': ['rice', 108], 'B-02': ['biscuit', 260], 'B-05': ['mango', 354], 'C-03': ['water', 552] };
const racks = () => { const y = 262, top = 50, lv = 41, w = 152; return ban(292, `${R(0, y, BW, 30, INK)}${['A', 'B', 'C', 'D'].map((r, k) => { const x = 438 + k * 164; return `${R(x, top, w, y - top, TONE)}${[1, 2, 3, 4, 5].map((l) => { const b = y - (l - 1) * lv - 4, code = `${r}-0${l}`, [g, q] = SHELF[code] || []; return `${g ? R(x, b - lv + 5, w, lv - 5, '#fff') : ''}${R(x, b, w, 5, INK)}${g ? Array.from({ length: Math.max(1, Math.round(q / 100)) }, (_, i) => pk(g, 29, x + 5 + i * 23, b - 30)).join('') : ''}`; }).join('')}${R(x - 3, top - 8, 6, y - top + 8, INK, 2)}${R(x + w - 3, top - 8, 6, y - top + 8, INK, 2)}${R(x + w / 2 - 34, top - 26, 68, 24, INK, 5)}${T(x + w / 2, top - 9, `Rack ${r}`, { s: 13 })}`; }).join('')}${T(438 - 3, y + 20, `${d.warehouses[0].name}: 5 of 20 shelves in use, one pack is 100 pieces`, { a: 'start', w: 600 })}${forklift(28, y)}`, 1); };
const forklift = (x, y) => `<g transform="translate(${x} ${y - 62}) scale(.72)">${R(78, 4, 5, 78, INK)}<path d="M26 44V8H54L68 44" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M8 44h48l14 14v18H8a6 6 0 0 1-6-6V50a6 6 0 0 1 6-6z" fill="#fff"/><path d="M80 76h52" stroke="${INK}" stroke-width="5"/>${R(88, 34, 40, 39, '#fff', 3)}${R(104, 34, 8, 14, INK)}<circle cx="18" cy="76" r="10" fill="${INK}"/><circle cx="58" cy="76" r="10" fill="${INK}"/><circle cx="18" cy="76" r="3.500" fill="#fff"/><circle cx="58" cy="76" r="3.500" fill="#fff"/></g>`;

/* the doors: what is at the warehouse today and tomorrow */
const doors = () => { const y = 292, day = (iso) => (iso === D.arrivals[0].day ? 'today' : 'tomorrow'), ready = D.sales.find((s) => s.status === 'PACKED');
  const list = [...[...D.arrivals].sort((a, b) => a.day.localeCompare(b.day)).map((a) => [a.supplier, `${n(a.pieces)} pieces ${day(a.day)}`, a.names, a.pieces]), [ready.shop, `${ready.pieces} pieces to send`, ready.lines.map((l) => l.name)]];
  return ban(316, `${R(0, 116, BW, y - 116, '#d91e44')}${R(0, 116, BW, 6, INK)}${R(0, y, BW, 24, INK)}${list.map(([who, what, names, most = 8], k) => { const x = k * CW + 20, w = 236, g = names.map((s) => P(s).k); return `${T(x, 147, who, { a: 'start', s: 17 })}${T(x, 167, what, { a: 'start', w: 600 })}${R(x, 178, w, y - 178, INK, 0)}${R(x + 28, 190, 180, 84, '#fff', 4)}${R(x + 40, 274, 156, 8, '#5b5b5b')}${R(x + 28, 266, 16, 8, accent)}${R(x + 192, 266, 16, 8, accent)}${R(x + 44, 280, 26, 12, '#000', 3)}${R(x + 166, 280, 26, 12, '#000', 3)}${R(x + 38, 228, 160, 3, '#d4d4d4')}${Array.from({ length: Math.min(8, most) }, (_, i) => pk(g[i % g.length], 33, x + 42 + (i % 4) * 39, 194 + Math.floor(i / 4) * 38)).join('')}`; }).join('')}`); };

/* the belt: every product with the pieces in the building */
const belt = () => { const y = 262, w = 160, order = ['rice', 'flour', 'biscuit', 'mango', 'water', 'soap']; return ban(300, `${R(0, y, BW, 24, INK)}${Array.from({ length: 28 }, (_, i) => `<circle cx="${20 + i * 40}" cy="${y + 12}" r="6" fill="#fff"/>`).join('')}${R(0, y + 24, BW, 14, TONE)}${order.map((k, i) => { const x = 20 + i * 180.4, s = D.stock.find((q) => q.name === K[k].name), nm = k === 'soap' ? 'Dish soap' : { rice: 'Miniket rice', flour: 'Wheat flour', biscuit: 'Butter biscuit', mango: 'Mango juice', water: 'Mineral water' }[k];
  return s.onHand ? `${R(x, 124, w, y - 124, '#fff', 8)}${[0, 1, 2].map((j) => pk(k, 52, x + 6 + j * 48, 134)).join('')}${R(x, 194, w, 2, '#ebebeb')}${T(x + 14, 219, nm, { a: 'start', w: 600, f: '#3f3f3f' })}${T(x + 14, 246, `${n(s.onHand)} pieces`, { a: 'start', s: 20, w: 800, f: INK })}` : `<rect x="${x + 1.5}" y="125.500" width="${w - 3}" height="${y - 127}" rx="8" fill="${TONE}" stroke="#fff" stroke-width="3" stroke-dasharray="9 7"/>${T(x + w / 2, 190, nm, { s: 19 })}${T(x + w / 2, 214, 'None left', { s: 19, w: 800 })}`; }).join('')}`); };

/* the round: the four shops, with what each has ordered in its window */
const round = () => { const y = 250; const names = Object.keys(SHOP); return ban(292, `${R(0, y, BW, 42, INK)}${names.map((s, k) => { const mine = D.sales.filter((o) => o.shop === s && o.status !== 'DELIVERED'), goods = [...new Set(mine.flatMap((o) => o.lines.map((l) => P(l.name).k)))].slice(0, 3), x = 440 + k * 164; return `${store(x, y, 150, SHOP[s], goods, s)}${T(x + 75, y + 27, D.shops.find((q) => q.name === s)?.area ?? '', { w: 600 })}`; }).join('')}${drive(100, 24, y)}${T(140, y - 14, '', {})}${T(24, y + 27, 'On the road to New Madina Store', { a: 'start', w: 600 })}`, 1); };

/* the load: all stock in one truck, one pack for every 20 pieces */
const load = () => { const y = 262, cell = 26, X = 424, colsN = 20, w = colsN * cell + 16, h = 4 * cell + 18, top = y - 32 - h; const all = ['rice', 'flour', 'biscuit', 'mango', 'water'].flatMap((k) => Array.from({ length: Math.round(D.stock.find((s) => s.name === K[k].name).onHand / 20) }, () => k));
  return ban(292, `${R(0, y, BW, 30, INK)}${R(X, top - 8, w + 12, h + 16, INK, 14)}${R(X + 6, top - 2, w, h + 4, '#fff', 9)}${all.map((k, i) => pk(k, 25, X + 14 + Math.floor(i / 4) * cell, top + 8 + (3 - (i % 4)) * cell)).join('')}${R(X + 20, y - 26, w + 10, 8, INK)}${lorryCab(X + w + 18, y, 1.1)}${[X + 66, X + 112, X + w - 40, X + w + 82].map((x) => wheel(x, y)).join('')}${R(0, y, BW, 30, INK)}${dash(y + 15, 772)}${T(X, y + 20, `${n(D.stock.reduce((q, s) => q + s.onHand, 0))} pieces in stock, one pack is 20 pieces`, { a: 'start', w: 600 })}`, 1); };

/* ---- the board: pictures instead of icons ---- */
const pic = (body, bg = PALE) => `<span class="pc" style="background:${bg}">${body}</span>`;
const svg = (w, body, v = 56) => `<svg width="${w}" height="${w}" viewBox="0 0 ${v} ${v}" font-family="Figtree">${body}</svg>`;
const shopPic = (name, w = 34) => `<svg width="${w}" height="${(w * 104) / 150}" viewBox="0 0 150 104">${store(0, 104, 150, SHOP[name])}</svg>`;
const tile = (name, s = 36) => `<span class="ti" style="width:${s}px;height:${s}px;background:${P(name).s}">${pack(P(name).k, s * 0.7)}</span>`;
const by = (s) => D.sales.filter((x) => x.status === s), wait = D.orders.find((o) => o.status === 'WAITING_FOR_APPROVAL');
const need = [
  [svg(44, `${R(9, 8, 38, 46, INK, 6)}${R(14, 14, 28, 35, '#fff', 2)}${R(19, 3, 18, 10, accent, 4)}<path d="M20 31l6 6 11-12" fill="none" stroke="${accent}" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/>`), 'To approve', '1 order', wait.supplier],
  [svg(44, `<path d="M9 18h38l3 31a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5z" fill="${accent}"/><path d="M19 25v-9a9 9 0 0 1 18 0v9" fill="none" stroke="${INK}" stroke-width="4.500" stroke-linecap="round"/>`), 'To confirm', `${by('PENDING').length} orders`, `BDT ${n(by('PENDING').reduce((s, x) => s + Number(x.totalAmount), 0))}`],
  [`<span style="display:flex;margin:0 -4px">${pack('flour', 34)}<span style="margin-left:-8px;margin-top:4px">${pack('soap', 32)}</span></span>`, 'Running low', `${d.counts.lowStock} products`, 'Dish soap, Wheat flour'],
  [svg(44, `${R(5, 7, 46, 45, '#fff', 7)}<path d="M5 21V14a7 7 0 0 1 7-7h32a7 7 0 0 1 7 7v7z" fill="${INK}"/>${R(15, 2, 5, 10, accent, 2)}${R(36, 2, 5, 10, accent, 2)}${T(28, 44, '20', { s: 22, w: 800, f: INK })}`), 'Use soon', `${d.counts.batchesExpiringSoon} batches`, 'First on 20 Jan'],
];
const needs = `<section class="nd">${need.map(([p, l, v, s]) => `<div>${pic(p)}<div><p>${l}</p><b>${v}</b><p>${s}</p></div></div>`).join('')}</section>`;
const pnl = (t, body, { k = '', calm, right = '', foot = '', s = '' } = {}) => `<section class="qp" style="${s}"><header class="qh"><h3>${t}${k === '' ? '' : `<em class="${calm ? 'calm' : ''}">${k}</em>`}</h3>${right}</header>${body}${foot ? `<footer class="qk">${foot}</footer>` : ''}</section>`;
const key = (a, b, v) => `<span><i></i>${a}</span><span class="hot"><i></i>${b}</span><span class="qft"><b>${tk(v)}</b></span>`;
const worth = D.stock.map((s) => ({ name: s.name, low: s.isLow, v: (s.onHand - s.quarantined) * Number(s.price) })).sort((a, b) => b.v - a.v);
const stock = pnl('Stock by product', `<div class="qbs">${worth.map((x) => `<div class="${x.low ? 'hot' : ''}">${tile(x.name, 40)}<div><p>${x.name}<b>${x.v ? n(x.v) : 'None left'}</b></p>${x.v ? `<i style="width:${(x.v / worth[0].v) * 100}%"></i>` : '<i class="no"></i>'}</div></div>`).join('')}</div>`, { foot: key('Enough', 'Running low', d.stockValue) });
const split = (list, f, w) => Object.values(list.reduce((m, x) => { const g = (m[x[f]] ||= { name: x[f], a: 0, b: 0 }); g[x.status === w ? 'b' : 'a'] += Number(x.totalAmount); return m; }, {})).sort((x, y) => y.a + y.b - x.a - x.b);
const cols = (t, list, picture, a) => { const m = list[0].a + list[0].b, h = (v) => Math.max(3, Math.round((v / m) * 150)); return pnl(t, `<div class="qcs">${list.map((x) => `<div><b>${n(x.a + x.b)}</b>${x.b ? `<i class="hot" style="height:${h(x.b)}px"></i>` : ''}${x.a ? `<i style="height:${h(x.a)}px"></i>` : ''}<span><u>${picture(x.name)}</u>${x.name.replace(/ (Shop|Store)$/, '')}</span></div>`).join('')}</div>`, { foot: key(a, 'Waiting for you', list.reduce((s, x) => s + x.a + x.b, 0)) }); };
const goodsOf = (sup) => [...new Set(D.orders.filter((o) => o.supplier === sup && o.status !== 'DRAFT').flatMap((o) => o.lines.map((l) => l.name)))];
const suppliers = cols('Ordered from suppliers', split(D.orders.filter((o) => o.status !== 'DRAFT'), 'supplier', 'WAITING_FOR_APPROVAL'), (s) => goodsOf(s).slice(0, 3).map((g) => pack(P(g).k, 28)).join(''), 'Approved');
const shops = cols('Ordered by shops', split(D.sales, 'shop', 'PENDING'), (s) => shopPic(s, 40), 'Confirmed');
const STEP = { PENDING: ['To confirm', 1, 1], CONFIRMED: ['To pick', 1], PICKING: ['Being picked', 2], PACKED: ['Packed', 3], OUT_FOR_DELIVERY: ['On the road', 4] };
const orders = pnl('Shop orders', `<table class="qtb"><thead><tr><th>Shop</th><th>Products</th><th class="r">Pieces</th><th class="r">Amount</th><th>Progress</th></tr></thead><tbody>${D.sales.filter((s) => STEP[s.status]).map((s) => { const [t, k, hot] = STEP[s.status]; return `<tr><td><span class="sh">${shopPic(s.shop, 46)}<span><b>${s.shop}</b><small>${s.soNumber}, ${s.area}</small></span></span></td><td><span class="ts">${s.lines.map((l) => tile(l.name, 38)).join('')}</span></td><td class="r">${s.pieces}</td><td class="r"><b>${n(Number(s.totalAmount))}</b></td><td><span class="qst ${hot ? 'hot' : ''}">${t}<span>${[1, 2, 3, 4, 5].map((j) => `<i class="${j <= k ? 'on' : ''}"></i>`).join('')}</span></span></td></tr>`; }).join('')}</tbody></table>`, { k: 7, calm: 1, right: '<span class="qa2">See all</span>' });
const today = D.arrivals.map((a) => a.day).sort()[0];
const todo = [[tile(wait.lines[0].name, 48), `Approve ${wait.poNumber}`, wait.supplier, 'Approve'], ...by('PENDING').map((s) => [tile(s.lines[0].name, 48), `Confirm ${s.soNumber}`, s.shop, 'Confirm']), ...D.arrivals.filter((a) => a.day === today).map((a) => [tile(a.names[0], 48), `Receive ${a.po}`, a.supplier, 'Receive']), ...D.orders.filter((o) => o.status === 'APPROVED').map((o) => [tile(o.lines[0].name, 48), `Call ${o.supplier}`, `No answer to ${o.poNumber}`, 'Open'])];
const tasks = pnl('Waiting for you', `<div class="ql">${todo.map(([p, a, b, t], k) => `<div>${p}<p><b>${a}</b><small>${b}</small></p><span class="qb s ${k ? '' : 'p'}">${t}</span></div>`).join('')}</div>`, { k: todo.length });
const page = (banner) => app(`<section class="qp" style="flex:none">${banner}${needs}</section><div class="q3">${stock}${suppliers}${shops}</div><div class="q21" style="flex:1;min-height:0">${orders}${tasks}</div>`);

const css = `${kit}.qa{height:1640px}.qt h2{font-size:24px;font-weight:800;letter-spacing:-.025em}.qs h1{font-size:18px;font-weight:800;letter-spacing:-.02em}.qa .qh{height:70px;border:0}.qa .qh h3{font-size:26px;font-weight:800;letter-spacing:-.035em;gap:10px}.qa h3 em{font-size:13px;height:24px;min-width:24px}.qbn{background:${accent}}
.qa .qk .qft{display:block;white-space:nowrap;margin-left:auto;font-size:15px;color:${INK}}.qk .qft b{font-weight:700}.qk .qft .cur{display:inline;font-size:12px}.qa .qbs,.qa .ql{padding-top:0}
.my{position:relative;display:grid;grid-template-columns:repeat(4,1fr);padding-top:24px;color:#fff}.my>div{padding-left:20px}.my p{font-size:19px;font-weight:700;line-height:1.3;white-space:nowrap}.my b{display:block;font-size:36px;font-weight:800;letter-spacing:-.035em;line-height:1.2;white-space:nowrap}.my .cur{font-size:.55em;font-weight:700;letter-spacing:0}.my.four{width:410px;grid-template-columns:196px 200px;row-gap:16px;padding-top:26px}.my.four b{font-size:32px}
.nd{display:grid;grid-template-columns:repeat(4,1fr)}.nd>div{display:flex;gap:14px;align-items:center;padding:18px 20px;border-left:1px solid #ebebeb;min-width:0}.nd>div:first-child{border:0}.nd p{font-size:13px;color:#5f5f5f;white-space:nowrap}.nd b{display:block;font-size:22px;font-weight:800;letter-spacing:-.025em;line-height:1.3;white-space:nowrap}.pc{width:64px;height:64px;border-radius:16px;display:grid;place-items:center;flex:none}.ti{border-radius:11px;display:grid;place-items:center;flex:none}
.qa .qcs span{height:82px}.qcs u{display:flex;justify-content:center;align-items:center;height:30px;margin-bottom:5px;text-decoration:none}.sh{display:flex;align-items:center;gap:12px}.ts{display:flex;gap:6px}.qa .qtb td{height:66px;color:${INK}}.qa .qtb th:last-child{color:#5f5f5f!important}.qa .qtb tr>:last-child{width:auto;color:${INK};padding:0 20px 0 24px}.qtb th{border-top:1px solid #ebebeb}.qst i{width:20px}.qtb b{font-size:15px}.ql b{font-size:15px}`;

export default {
  section: 'company-dashboard-scene', title: 'Company dashboard, round 5: your number 4 in the primary pink',
  note: 'Banner in the brand pink with white text. Every drawing shows something true: real racks, deliveries, shops and products of City Traders.',
  frame: { width: 1440, height: 1640 }, cols: 2, accent, fonts, wait: 9000, base: css,
  variants: [
    { name: 'The street', html: page(street()) },
    { name: 'Inside your warehouse', html: page(racks()) },
    { name: 'At the loading doors', html: page(doors()) },
    { name: 'Products on the belt', html: page(belt()) },
    { name: 'Your four shops', html: page(round()) },
    { name: 'All your stock in one truck', html: page(load()) },
  ],
};
