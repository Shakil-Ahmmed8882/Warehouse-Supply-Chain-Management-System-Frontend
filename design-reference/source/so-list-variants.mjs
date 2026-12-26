// Screen 13.1, Sales orders, in two arrangements. Controls follow SalesOrdersHomeLayout.tsx, OrdersSection.tsx,
// OrderList.tsx, sales-order-status.ts and screens/13-sales-orders.md. Records: assets/so-flow-data.json.
import fs from 'node:fs';
import { P } from './app-dash-kit.mjs';
import { page, pageCss } from './page-kit.mjs';
import { icon, pack, shared, house, whiteTruck, truck } from './receive-window-kit.mjs';

// The app's own colour for each product (lib/packArt toneOf).
const tint = (k, c, s) => Object.assign(P[k], { c, s });
tint('rice', '#f59e0b', '#fff3dc'); tint('flour', '#2b8fc0', '#e6f5fc'); tint('mango', '#d6457a', '#fde9ef');
tint('water', '#a32638', '#f9e8ea'); tint('biscuit', '#a8672b', '#f7ede3'); tint('soap', '#e8640c', '#ffecdd');

const data = JSON.parse(fs.readFileSync(new URL('../assets/so-flow-data.json', import.meta.url), 'utf8'));
const keyOf = (name) => ['soap', 'flour', 'rice', 'mango', 'biscuit', 'water'].find((k) => name.toLowerCase().includes(k));
const rows = data['owner GET /sales-orders?limit=50'].map((o) => ({
  ...o,
  goods: data[`owner GET /sales-orders/${o.id}`].items.map((i) => ({ k: keyOf(i.product.name), n: i.quantityOrdered })),
}));

const num = (n) => Number(n).toLocaleString('en-US');
const money = (v) => `BDT ${num(v)}`;
const stops = ['Entered', 'Confirmed', 'Picking', 'Packed', 'On the road', 'Delivered', 'Paid'];
const stopOf = (o) => ({ PENDING: 0, CONFIRMED: 1, PICKING: 2, PACKED: 3, OUT_FOR_DELIVERY: 4, DELIVERED: o.paymentStatus === 'PAID' ? 6 : 5 })[o.status];
// The line under the amount, as orderWhen() words it (today is 27 December).
const when = (o) => (o.status === 'DELIVERED' ? (o.paymentStatus === 'PAID' ? 'Paid' : 'To pay') : 'Today');

// The app's colour for a name (lib/packArt toneOf).
const tones = [['#f59e0b', '#fff3dc'], ['#e8640c', '#ffecdd'], ['#d6457a', '#fde9ef'], ['#2b8fc0', '#e6f5fc'], ['#2f8a53', '#e9f6ed'], ['#a8672b', '#f7ede3'], ['#a32638', '#f9e8ea'], ['#2d5fa8', '#e8eff8']];
const toneOf = (name) => tones[[...name].reduce((sum, c) => (sum * 31 + c.charCodeAt(0)) % 100003, 0) % tones.length];
const avatar = (name, size = 36) => {
  const [c, s] = toneOf(name);
  return `<i class="av" style="width:${size}px;height:${size}px;color:${c};background:${s}">${name.split(' ').slice(0, 2).map((w) => w[0]).join('')}</i>`;
};

const s = (d, z = 16) => `<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const ic = { search: s('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4'), chev: s('M9 6l6 6-6 6'), left: s('M15 6l-6 6 6 6') };
// One icon for each stop, as in OrderList.tsx.
const stopIcons = [
  s('M4 20h4L19 9l-4-4L4 16z', 14), s('M20 6L9 17l-5-5', 14), s('M11 6h9M11 12h9M11 18h9M3 6l1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17', 14),
  s('M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8', 14), s('M2 6h12v10H2zM14 10h5l3 3v3h-8M6 19a2 2 0 1 0 0-.01M17 19a2 2 0 1 0 0-.01', 14),
  s('M4 10v10h16V10M3 10l2-6h14l2 6zM10 20v-5h4v5', 14), s('M2 7h20v10H2zM12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z', 14),
];

/* ---------- drawn pictures ---------- */
// The shop of components/art/ShopArt.tsx: awning in the shop's colour, its goods in the window.
const shop = (awning, goods = [], w = 108) => `<svg width="${w}" height="${(w * 104) / 150}" viewBox="0 0 150 104"><rect x="8" y="24" width="134" height="80" fill="#222"/><rect x="18" y="50" width="78" height="42" fill="#fff"/><rect x="104" y="50" width="28" height="54" fill="#fff"/>${goods.slice(0, 3).map((k, i) => `<svg x="${22 + i * 24 + [0, 24, 12, 0][Math.min(goods.length, 3)]}" y="58" width="30" height="30" viewBox="0 0 30 30">${pack(k, 30)}</svg>`).join('')}${[0, 1, 2, 3, 4].map((i) => `<path d="M${i ? i * 30 : 6} 0H${i * 30 + (i === 4 ? 24 : 30)}L${i * 30 + 30} 26v8a15 10 0 0 1-30 0v-8z" fill="${i % 2 ? '#fff' : awning}" ${i % 2 ? 'stroke="#ebebeb"' : ''}/>`).join('')}</svg>`;
const carton = `<svg width="30" height="28" viewBox="0 0 30 28"><path d="M1 8l4-7h20l4 7z" fill="#d9a46a"/><rect x="1" y="8" width="28" height="19" rx="2" fill="#c08646"/><path d="M12 1h6v14h-6z" fill="#f3d9b5"/></svg>`;
const basket = (inner) => `<span class="bk"><span class="rw" style="gap:2px">${inner}</span><u></u></span>`;
const paid = `<span class="ok">${s('M20 6L9 17l-5-5', 13)}</span>`;
const goodsOf = (o, size) => o.goods.map((g) => pack(g.k, size)).join('');

// What stands at the order's stop.
const thing = (o) => {
  const i = stopOf(o);
  if (i === 0) return `<span class="rw" style="gap:3px">${goodsOf(o, 30)}</span>`;
  if (i === 1) return `<span class="shf">${goodsOf(o, 28)}</span>`;
  if (i === 2) return basket(goodsOf(o, 24));
  if (i === 3) return `<span class="rw" style="gap:4px;align-items:flex-end">${carton}${goodsOf(o, 22)}</span>`;
  if (i === 4) return `<span class="rw" style="gap:3px;align-items:flex-end">${truck(56, { a: '#ff385c', b: '#222', wheel: '#222' })}${goodsOf(o, 22)}</span>`;
  const front = shop(toneOf(o.shop.name)[0], o.goods.map((g) => g.k), 50);
  return i === 5 ? front : `<span class="rw" style="gap:3px;align-items:flex-end">${front}${paid}</span>`;
};

/* ---------- shared tools ---------- */
const chips = ['All', 'Pending', 'Confirmed', 'Picking', 'Packed', 'On the road', 'Delivered', 'Overdue'];
const tools = `<div class="rw sb tool"><div class="chips">${chips.map((c, i) => `<span class="${i ? '' : 'on'}">${c}</span>`).join('')}</div><span class="search">${ic.search}Order number or shop</span></div>`;
const paging = `<div class="pg"><p>Showing 1 to 9 of 9</p><div class="rw" style="gap:8px"><span class="ib">${ic.left}</span><span style="color:#222">1 of 1</span><span class="ib">${ic.chev}</span></div></div>`;
const newOrder = `<span class="btn p">${icon.plus(16)}New order</span>`;
const frame = (body) => page({ active: 'Sales orders', title: 'Sales orders', line: 'City Traders, Sunday 27 December', actions: newOrder, body });

/* ---------- version A: one road, from our warehouse to the shop's money ---------- */
const lane = (o) => {
  const i = stopOf(o);
  return `<div class="lane${i === 0 ? ' need' : ''}">
<div class="rw" style="gap:12px;min-width:0">${avatar(o.shop.name)}<div style="min-width:0"><p class="f1 clip">${o.shop.name}</p><p class="cs mu clip">${o.soNumber}, ${o.area}</p></div></div>
<div class="track">${stops.map((_, c) => `<span class="st7">${c === i ? `<span class="load">${thing(o)}</span>` : ''}<u class="${c <= i ? 'been' : ''}"></u></span>`).join('')}</div>
<div class="r"><p class="am">${money(o.totalAmount)}</p><p class="cs ${o.status === 'PENDING' ? 'amb' : 'mu'}">${o.status === 'DELIVERED' ? when(o) : 'Wanted today'}</p></div><span class="mu">${ic.chev}</span></div>`;
};
const first = rows.find((o) => o.status === 'PENDING');
const bannerA = `<div class="bn"><div class="bnr" style="height:112px;padding:0 24px"><div style="align-self:center"><p class="lb">Waiting to be confirmed</p><p class="nr"><b>1</b><span>of 9 orders</span></p><p class="cs">${first.soNumber} for ${first.shop.name}, ${money(first.totalAmount)}</p></div>
<div class="art" style="gap:20px"><div style="zoom:.94">${house([['rice', 'flour', 'water', 'mango'], ['water', 'biscuit', 'mango', 'flour']])}</div>${whiteTruck(128)}${shop('#222', ['rice'], 124)}<span class="btn open">Open ${first.soNumber}</span></div></div><div class="road"></div></div>`;
const roadA = frame(`<section class="cardw col" style="overflow:hidden;flex:1">${bannerA}${tools}
<div class="lane head"><span>Shop</span><div class="track">${stops.map((t) => `<span class="st7 hd">${t}</span>`).join('')}</div><span class="r">Amount</span><span></span></div>
${rows.map(lane).join('')}${paging}</section>`);

/* ---------- version B: a street of shops, one card for each order ---------- */
const dots = (o) => {
  const at = stopOf(o);
  return `<div class="dots">${stops.map((_, i) => `<span class="${i <= at ? 'been' : ''}${i === at ? ' here' : ''}${i === 0 ? ' one' : ''}${i === 6 ? ' last' : ''}">${i === at ? `<b class="${o.status === 'PENDING' ? 'pk2' : ''}">${stopIcons[i]}</b>` : '<em></em>'}</span>`).join('')}</div>`;
};
const card = (o) => {
  const i = stopOf(o);
  const due = o.status === 'DELIVERED' && o.paymentStatus !== 'PAID';
  const mark = o.status === 'DELIVERED' ? (due ? `<span class="pill w">To pay</span>` : `<span class="pill d">Paid</span>`) : `<span class="cs ${o.status === 'PENDING' ? 'amb' : 'mu'}">Wanted today</span>`;
  return `<div class="sc${i === 0 ? ' need' : ''}">
<div class="rw" style="gap:14px;align-items:flex-start">${shop(toneOf(o.shop.name)[0], o.goods.map((g) => g.k), 112)}
<div style="min-width:0;flex:1"><h3 class="clip">${o.shop.name}</h3><p class="cs mu">${o.soNumber}, ${o.area}</p><p class="amt">${money(o.totalAmount)}</p></div></div>
<div class="rw sb"><p class="cs mu">${num(o.pieces)} pieces</p>${mark}</div>
<div>${dots(o)}<div class="rw sb"><p class="cs" style="font-weight:600">${stops[i]}</p><p class="cs mu">Step ${i + 1} of 7</p></div></div></div>`;
};
const streetB = frame(`<section class="cardw col" style="overflow:hidden;flex:1">${tools}<div class="street">${rows.map(card).join('')}</div>${paging}</section>`);

const css = `${pageCss}
h2,h3,p{margin:0}h3{font-size:16px;font-weight:600}
.cardw{background:#fff;border-radius:14px;box-shadow:0 1px 6px rgba(0,0,0,.06);min-width:0}
.cs{font-size:13px;line-height:1.35}.f1{font-weight:600;line-height:1.3}.clip{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.r{text-align:right}.amb{color:#8a4b00;font-weight:600}
.btn{height:40px;padding:0 18px;border-radius:99px;border:1px solid #c1c1c1;background:#fff;color:#222;display:inline-flex;align-items:center;gap:8px;font-size:14px;font-weight:500;white-space:nowrap}
.btn.p{background:#ff385c;border-color:#ff385c;color:#fff}.btn.open{align-self:center;border-color:#fff}
.lb{font-size:16px;font-weight:500}.nr b{font-size:40px;line-height:1.15}
.av{border-radius:99px;display:grid;place-items:center;font:600 12px Roboto;font-style:normal;flex:none}
.tool{padding:12px 20px;flex:none}.chips{display:flex;gap:4px}.chips span{height:36px;padding:0 14px;border-radius:99px;display:flex;align-items:center;font-weight:500;color:#6a6a6a;white-space:nowrap}.chips span.on{background:#fdecf0;color:#c01240}
.search{width:272px;flex:none;height:40px;border:1px solid #c1c1c1;border-radius:99px;display:flex;align-items:center;gap:8px;padding:0 16px;color:#6a6a6a}
.lane{display:grid;grid-template-columns:236px 1fr 108px 16px;gap:14px;align-items:center;padding:0 20px;flex:1;min-height:0;border-top:1px solid #ebebeb}
.lane.head{flex:none;height:36px;font-size:13px;color:#6a6a6a}.need{background:#fdecf0}
.am{font-weight:600;font-variant-numeric:tabular-nums;line-height:1.3}
.track{display:grid;grid-template-columns:repeat(7,1fr);height:100%}.st7{position:relative;display:flex;align-items:center;justify-content:center}
.hd{font-weight:600;color:#222;white-space:nowrap}
.st7 u{position:absolute;left:0;right:0;bottom:8px;height:3px;background:#ebebeb;text-decoration:none}.st7 u.been{background:#ffb3c0}
.load{display:flex;align-items:flex-end;margin-bottom:6px;position:relative;z-index:1}
.shf{display:flex;gap:3px;border-bottom:3px solid #e6e6e6;padding:0 8px}
.bk{display:flex;flex-direction:column;align-items:center}.bk>span{margin-bottom:-2px;padding:0 6px;align-items:flex-end}.bk u{display:block;width:100%;min-width:56px;height:11px;background:#c08646;border-radius:2px 2px 8px 8px;position:relative;border-top:3px solid #d9a46a}
.ok{width:20px;height:20px;border-radius:10px;background:#e9f6ed;color:#067647;display:grid;place-items:center}
.pg{margin-top:auto;display:flex;align-items:center;justify-content:space-between;height:48px;padding:0 20px;color:#6a6a6a;font-size:14px;flex:none;border-top:1px solid #ebebeb}.ib{width:32px;height:32px;border:1px solid #ddd;border-radius:99px;display:grid;place-items:center;opacity:.5}
.street{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);gap:14px;padding:4px 20px 14px;flex:1;min-height:0}
.sc{border-radius:14px;box-shadow:0 1px 8px rgba(0,0,0,.08);padding:12px 16px;display:flex;flex-direction:column;justify-content:space-between;gap:8px;min-width:0;background:#fff}.sc.need{background:#fdecf0}
.amt{font-size:20px;font-weight:600;line-height:1.3;margin-top:4px;font-variant-numeric:tabular-nums}
.pill{display:inline-flex;align-items:center;height:22px;padding:0 10px;border-radius:99px;font-size:12px;font-weight:600}.pill.w{background:#fff3dc;color:#8a4b00}.pill.d{background:#e9f6ed;color:#067647}
.dots{display:grid;grid-template-columns:repeat(7,1fr);height:28px;margin:0 0 2px}.dots span{position:relative;display:flex;align-items:center;justify-content:center}
.dots span:before,.dots span:after{content:'';position:absolute;top:50%;margin-top:-1.5px;height:3px;width:50%;background:#ebebeb}.dots span:before{left:0}.dots span:after{right:0}
.dots span.been:before,.dots span.been:after{background:#ffb3c0}.dots span.here:after{background:#ebebeb}.dots span.one:before,.dots span.last:after{display:none}
.dots em{width:9px;height:9px;border-radius:5px;background:#e0e0e0;position:relative;z-index:1}.dots .been em{background:#ff8fa3}
.dots b{position:relative;z-index:1;width:28px;height:28px;border-radius:14px;background:#ff8fa3;color:#fff;display:grid;place-items:center}.dots b.pk2{background:#ff385c}
`;

const noteA = 'A: from Sales orders in the sidebar. A row or Open SO-9 opens that order; Check and confirm there opens the confirm window. New order opens the new order page. A chip or the search filters the rows.';
const noteB = 'B: same entry, a shop card opens its order. New order opens the new order page. Chips and search filter the cards; the arrows turn the page, 20 orders each.';

export default {
  ...shared,
  section: 'so-list',
  title: 'Sales orders: version A and version B',
  note: `${noteA} ${noteB}`,
  variants: [
    { name: 'A. One road: each order stands where it is now', note: noteA, css, html: roadA },
    { name: 'B. A street of shops: one card for each order', note: noteB, css, html: streetB },
  ],
};
