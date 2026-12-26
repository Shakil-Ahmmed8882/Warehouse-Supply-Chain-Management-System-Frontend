// Screen 13.2, New sales order, in two arrangements. Controls follow OrderPad.tsx, ProductGrid.tsx,
// NumberPad.tsx, ShopDrawer.tsx and DeliveryDrawer.tsx. Records are from so-flow-data.json; the filled
// order is what SO-7 holds (Green Corner Shop, 108 pieces, BDT 3,240).
import fs from 'node:fs';
import { P } from './app-dash-kit.mjs';
import { page } from './page-kit.mjs';
import { orderCss } from './po-order-kit.mjs';
import { btn, icon, pack, shared, whiteTruck } from './receive-window-kit.mjs';

const data = JSON.parse(fs.readFileSync(new URL('../assets/so-flow-data.json', import.meta.url), 'utf8'));
const list = (k) => { const v = data[k]; return Array.isArray(v) ? v : v.data ?? v.items; };
const shops = list('owner GET /shops?limit=50');
const kind = { SOAP: 'soap', BISCUIT: 'biscuit', FLOUR: 'flour', RICE: 'rice', WATER: 'water', MANGO: 'mango' };
const products = list('owner GET /products?limit=50').map((p) => ({ k: kind[p.sku.split('-')[0]], name: p.name, sku: p.sku, price: Number(p.sellingPrice), free: p.stock.available, carton: p.cartonSize })).reverse();
const by = (k) => products.find((p) => p.k === k);
const order = data['owner GET /sales-orders/32b4fc86-dd40-436c-9ee6-5c30ba560848'];
const lines = order.items.map((i) => { const p = by(kind[i.product.sku.split('-')[0]]); return { ...p, pieces: i.quantityOrdered, cartons: i.quantityOrdered / p.carton, total: Number(i.lineTotal) }; });
const lineOf = (k) => lines.find((l) => l.k === k);
const green = shops.find((s) => s.name === 'Green Corner Shop');
const money = (v) => `BDT ${Number(v).toLocaleString('en-US')}`;
const total = money(order.totalAmount);
const limit = money(green.creditLimit);
const wanted = 'Sunday, 27 December';

const s = (d, z = 16) => `<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const ic = {
  search: s('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4'),
  cal: s('M4 6h16v15H4zM4 10h16M8 3v4M16 3v4'),
  trash: s('M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14'),
  back: s('M15 6l-6 6 6 6', 14),
  del: s('M19 12H5M11 6l-6 6 6 6', 22),
};

/* ---------- drawn shop front, the same shape as components/art/ShopArt ---------- */
const awning = { 'Green Corner Shop': '#2f8a53', 'New Madina Store': '#2b8fc0', 'Rupali Traders': '#d6457a', 'Bhai Bhai Store': '#e8640c' };
const tint = { 'Green Corner Shop': '#e9f6ed', 'New Madina Store': '#e6f5fc', 'Rupali Traders': '#fde9ef', 'Bhai Bhai Store': '#ffecdd' };
const front = (name, w, goods = ['mango', 'biscuit', 'water']) => `<svg width="${w}" height="${Math.round(w * 104 / 150)}" viewBox="0 0 150 104"><rect x="8" y="24" width="134" height="80" fill="#222"/><rect x="18" y="50" width="78" height="42" fill="#fff"/><rect x="104" y="50" width="28" height="54" fill="#fff"/>${goods.map((k, i) => `<g transform="translate(${22 + i * 24} 58)">${pack(k, 30)}</g>`).join('')}${[0, 1, 2, 3, 4].map((i) => { const l = i * 30; return `<path d="M${i === 0 ? 6 : l} 0H${l + (i === 4 ? 24 : 30)}L${l + 30} 26v8a15 10 0 0 1-30 0v-8z" fill="${i % 2 ? '#fff' : awning[name]}"/>`; }).join('')}</svg>`;
const initials = (n) => n.split(' ').slice(0, 2).map((w) => w[0]).join('');
const avatar = (n, z = 44) => `<span class="av" style="width:${z}px;height:${z}px;background:${tint[n]};color:${awning[n]}">${initials(n)}</span>`;

/* ---------- shared small parts ---------- */
const crumb = `<span class="crumb">${ic.back}Sales orders</span>`;
const search = (w, t = 'Search or scan a product') => `<span class="in mu" style="width:${w}">${ic.search}${t}</span>`;
const seg = (a, b, on) => `<div class="seg"><span class="${on === a ? 'on' : ''}">${a}</span><span class="${on === b ? 'on' : ''}">${b}</span></div>`;
const credit = `<p class="st ok" style="justify-content:center">${icon.tick(16)}Within the credit of ${limit}</p>`;
const confirmFirst = '<p class="cs mu" style="text-align:center">Dhaka Main sends the goods. A manager confirms first.</p>';
const shopFacts = `<div class="rw" style="gap:14px;min-width:0">${front(green.name, 76)}<div><h2 class="t22">${green.name}</h2><p class="mu">${green.address}</p></div></div>`;
const deliveryFacts = `<div class="rw" style="gap:32px"><div><p class="cs mu">From</p><p class="sb6">Dhaka Main</p></div><div><p class="cs mu">Bring it on</p><p class="sb6">${wanted}</p></div></div>`;

const base_ = (body, overlay = '') => page({ active: 'Sales orders', title: 'New sales order', line: crumb, body, overlay });

/* ---------- start of A: the van waits outside a shop ---------- */
const startA = `<section class="pn empty"><div class="bn" style="align-self:stretch"><div class="bnr" style="height:210px;justify-content:center;padding:0;gap:72px">${whiteTruck(250)}<div style="align-self:flex-end;background:#fff;border-radius:14px 14px 0 0;padding:12px 16px 0">${front('Green Corner Shop', 170)}</div></div><div class="road"></div></div>
<h2 class="t22" style="margin-top:36px">Who is the order for?</h2><p class="mu">Choose the shop first.</p><span class="b p" style="margin:18px 0 40px">Choose a shop</span></section>`;

/* ---------- drawers ---------- */
const drawer = (title, sub, body, foot = '') => `<div class="dim"></div><aside class="dr"><header class="drh"><h2 class="t22">${title}</h2>${sub ? `<p class="mu">${sub}</p>` : ''}<span class="cl">${icon.x(16)}</span></header><div class="drb">${body}</div>${foot ? `<footer class="drf">${foot}</footer>` : ''}</aside>`;
const shopDrawer = (chosen) => drawer('Which shop is it for?', '', `${search('100%', 'Shop name or phone')}${shops.map((x) => `<div class="sr${x.name === chosen ? ' on' : ''}">${avatar(x.name)}<div style="flex:1"><h3>${x.name}</h3><p class="cs mu">${x.area}, ${x.phone}</p></div>${Number(x.due) > 0 ? `<span class="cs mu">Owes ${money(x.due)}</span>` : ''}${x.name === chosen ? `<span style="color:#c01240">${icon.tick(20)}</span>` : ''}</div>`).join('')}`);
const deliveryDrawer = drawer('Delivery and discount', green.name, `<label class="lf"><span>Bring it on</span><i class="in"><em>27 Dec 2026</em>${ic.cal}</i></label>
<div class="lf"><span>Discount as</span>${seg('BDT', 'Percent', 'BDT')}</div>
<label class="lf"><span>Discount on the order <em>(optional)</em></span><i class="in mu"><em>For example, 50</em><small>BDT</small></i></label>`, btn('Done', 'p'));

/* ---------- version A: the warehouse shelf beside the order ---------- */
const stepper = (n) => `<div class="stp"><span>−</span><b>${n}</b><span>+</span></div>`;
const card = (p) => { const l = lineOf(p.k); return `<article class="pr${l ? ' on' : ''}"><div class="shelf" style="background:${P[p.k].s}"><div class="stand">${pack(p.k, 54)}${pack(p.k, 86)}${pack(p.k, 54)}</div><i></i></div>
<div class="prb"><div><h3>${p.name}</h3><div class="rw sb"><p class="cs mu">${money(p.price)} each</p><p class="free"><b>${p.free}</b> in stock</p></div></div>
<div class="act">${l ? `${stepper(l.cartons)}<div class="rw sb" style="gap:8px">${seg('Pieces', 'Cartons', 'Cartons')}<span class="cs mu" style="white-space:nowrap">${l.pieces} pieces</span></div>` : `<span class="b sm wide">${icon.plus(16)}Add</span>`}</div></div></article>`; };
const basket = (l) => `<div class="bl"><div class="rw" style="gap:10px"><span class="mk" style="width:40px;height:40px;background:${P[l.k].s}">${pack(l.k, 26)}</span><div style="flex:1"><h3>${l.name}</h3><p class="cs mu">${l.pieces} pieces</p></div><b class="num">${money(l.total)}</b><span class="ib">${ic.trash}</span></div>
<div class="rw sb"><span class="cs mu">Price of one piece</span><i class="in" style="width:140px;height:36px"><em>${l.price}</em><small>BDT</small></i></div></div>`;
const slip = `<aside class="pn od"><div class="bn"><div class="bnr" style="height:120px;padding:0 20px"><div style="align-self:center"><p class="lb">Your order</p><p class="nr"><b style="font-size:34px">${total}</b></p><p class="cs">2 products, 108 pieces</p></div></div><div class="trk">${whiteTruck(128)}</div><div class="road"></div></div>
<div class="odl">${lines.map(basket).join('')}
<div class="odf">${credit}${confirmFirst}<span class="b sm wide">Add a discount</span><span class="b p wide">Save order</span></div></div></aside>`;
const filledA = `<section class="pn sup">${shopFacts}<div class="rw" style="gap:32px">${deliveryFacts}<div class="rw" style="gap:12px"><span class="b sm">Change delivery</span><span class="b sm">Change shop</span></div></div></section>
<div class="splitA"><section class="pn shop"><header class="rw sb"><h2 class="t18">What Dhaka Main has</h2>${search('300px')}</header><div class="grid">${products.map(card).join('')}</div></section>${slip}</div>`;

/* ---------- saved: the order page the app opens, with its message ---------- */
const savedTitle = (body) => page({ active: 'Sales orders', title: `<span class="rw" style="gap:12px">${order.soNumber}<span class="po-pill">Pending</span></span>`, line: `<span class="po-link">Sales orders</span> / ${green.name}`, body, overlay: `<div class="po-toast">${icon.tick(18)}${order.soNumber} is saved.</div>` });
const savedBanner = (h) => `<div class="bn"><div class="bnr" style="height:${h}px"><div style="align-self:center"><p class="lb">${order.soNumber}, waiting to be confirmed</p><p class="nr"><b>${total}</b><span>for 108 pieces</span></p></div><div class="art" style="gap:28px">${whiteTruck(170)}<div style="background:#fff;border-radius:12px 12px 0 0;padding:8px 10px 0">${front(green.name, 110, ['biscuit', 'biscuit', 'water'])}</div></div></div><div class="road"></div></div>`;
const table = `<table class="po-table"><thead><tr><th>Product</th><th>Pieces</th><th>Price each</th><th>Total</th></tr></thead><tbody>${lines.map((l) => `<tr><td><span class="rw" style="gap:12px"><span class="mk" style="width:44px;height:44px;background:${P[l.k].s}">${pack(l.k, 30)}</span><span class="col"><b>${l.name}</b><span class="cs mu">${l.sku}</span></span></span></td><td class="num">${l.pieces}</td><td class="num">${money(l.price)}</td><td class="num"><b>${money(l.total)}</b></td></tr>`).join('')}</tbody></table><p class="po-total"><span class="mu">Total</span><b class="num">${total}</b></p>`;
const facts = `<dl class="po-facts">${[['Shop', green.name], ['Deliver to', order.deliveryAddress], ['From', 'Dhaka Main (DHK)'], ['Bring it on', wanted]].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const acts = `${btn('Cancel order')}${btn('Confirm order', 'p')}`;
const savedA = savedTitle(`<div class="splitS"><div class="col" style="gap:16px"><section class="po-card">${savedBanner(150)}</section><section class="po-card"><header class="po-ch"><h3>Products</h3></header>${table}</section><section class="po-card"><header class="po-ch"><h3>Details</h3></header>${facts}</section></div>
<div class="col" style="gap:16px"><aside class="po-card po-side"><h3 class="po-st">Ready to confirm?</h3><p class="mu">Confirming holds the goods in Dhaka Main.</p>${credit.replace('justify-content:center', 'justify-content:flex-start')}<div class="po-foot">${acts}</div></aside>
<section class="po-card"><header class="po-ch"><h3>History</h3></header><ol class="po-hist"><li><i>${icon.tick(12)}</i><div><p>Order saved</p><span class="cs mu">26 December</span></div></li><li class="open"><i></i><div><p>A manager confirms</p></div></li></ol></section></div></div>`);

/* ---------- version B: one product at a time, like a till ---------- */
const shopCard = (x) => `<div class="shc" style="background:${tint[x.name]}">${front(x.name, 210)}<div><h3 style="font-size:18px">${x.name}</h3><p class="mu">${x.area}, ${x.phone}</p></div><p class="cs ${Number(x.due) > 0 ? '' : 'mu'}" style="height:20px">${Number(x.due) > 0 ? `Owes ${money(x.due)}` : 'Owes nothing'}</p></div>`;
const startB = `<section class="pn" style="overflow:hidden"><div class="bn"><div class="bnr" style="height:150px;padding:0 32px"><div style="align-self:center"><p class="lb">New order</p><p class="nr"><b style="font-size:34px">Who is it for?</b></p><p class="cs">Press the shop you are standing in.</p></div><div class="art">${whiteTruck(200)}</div></div><div class="road"></div></div>
<div style="padding:20px 24px 28px;display:flex;flex-direction:column;gap:20px"><div class="rw sb"><h2 class="t18">Your shops</h2>${search('300px', 'Shop name or phone')}</div><div class="shg">${shops.map(shopCard).join('')}</div></div></section>`;

const b = lineOf('biscuit');
const tile = (l, on) => `<div class="tile${on ? ' on' : ''}"><span class="mk" style="width:52px;height:52px;background:${P[l.k].s}">${pack(l.k, 36)}</span><div><h3>${l.pieces} ${l.name}</h3><p class="cs mu num">${money(l.total)}</p></div></div>`;
const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', ic.del];
const stage = `<section class="pn stage"><header class="rw sb" style="padding:16px 24px"><div class="rw" style="gap:14px">${front(green.name, 70)}<div><h2 class="t18">${green.name}</h2><p class="cs mu">${green.address}</p></div></div><div class="rw" style="gap:12px"><span class="b sm">Change shop</span><span class="b sm">${ic.cal}${wanted}</span></div></header>
<div class="big" style="background:${P.biscuit.s}"><div class="stand" style="gap:10px">${pack('biscuit', 120)}${pack('biscuit', 190)}${pack('biscuit', 120)}</div><i></i>
<h2 style="font-size:30px;font-weight:600;margin-top:18px">${b.name}</h2><p>${money(b.price)} for one piece, ${b.carton} in a carton</p><p class="free"><b>${b.free}</b> in stock in Dhaka Main</p><span class="b sm" style="margin-top:12px">${ic.search}Other product</span></div>
<div class="inord"><p class="cs" style="font-weight:600">In this order</p><div class="rw" style="gap:12px">${lines.map((l) => tile(l, l.k === 'biscuit')).join('')}<span class="add">${icon.plus(16)}Add another product</span></div><p class="cs" style="text-decoration:underline;text-underline-offset:3px">Take ${b.name} off the order</p></div></section>`;
const pad = `<aside class="pn pad"><div class="rw sb"><span class="mu">Cartons</span>${seg('Pieces', 'Cartons', 'Cartons')}</div>
<div class="num-box"><b>${b.cartons}</b><div style="text-align:right"><p style="font-size:22px;font-weight:600">${money(b.total)}</p><p class="cs mu">${b.pieces} × ${money(b.price)}</p></div></div>
<div class="keys">${keys.map((k, i) => `<span class="${i === 9 || i === 11 ? 'soft' : ''}">${k}</span>`).join('')}</div>
<div class="rw" style="gap:8px">${[12, 24, 48].map((n) => `<span class="b sm" style="flex:1">${n} pieces</span>`).join('')}</div>
<div class="rw sb"><span class="sb6 cs">Price of one piece</span><i class="in" style="width:160px"><em>${b.price}</em><small>BDT</small></i></div>
<div class="padf"><span class="b sm wide">Add a discount</span><div class="rw sb"><span class="sb6">Total</span><b class="num" style="font-size:24px;font-weight:600">${total}</b></div>${credit}${confirmFirst}<span class="b p wide">Save order</span></div></aside>`;
const filledB = `<div class="splitB">${stage}${pad}</div>`;

const savedB = savedTitle(`<section class="po-card" style="width:920px;align-self:center">${savedBanner(170)}<div class="two" style="gap:0;padding:8px 0"><div class="col"><p class="sb6" style="padding:8px 24px">Shop and delivery</p>${facts}</div><div class="col"><p class="sb6" style="padding:8px 24px">What happens now</p><p class="mu" style="padding:0 24px">A manager confirms the order. The goods are then held in Dhaka Main.</p></div></div>${table}<footer class="ft">${acts}</footer></section>`);

/* ---------- css ---------- */
const sh = '0 1px 8px rgba(0,0,0,.07)';
const css = `${orderCss}
.t22{font-size:22px;font-weight:600;line-height:1.25;letter-spacing:-.2px;margin:0}.t18{font-size:18px;font-weight:600;margin:0}h3{font-size:15px;font-weight:600;margin:0}.sb6{font-weight:600}
.pn{background:#fff;border-radius:14px;min-width:0;box-shadow:0 1px 6px rgba(0,0,0,.06)}
.b{height:44px;font-size:15px;padding:0 22px}.b.sm{height:38px;font-size:14px;padding:0 16px}.b.wide{width:100%;flex:none}
.crumb{display:flex;align-items:center;gap:4px}
.in{height:40px;border:1px solid #c1c1c1;border-radius:99px;display:flex;align-items:center;gap:8px;padding:0 16px;font-size:14px;background:#fff;white-space:nowrap;color:#222;flex:none}.in em{flex:1;overflow:hidden}.in.mu{color:#6a6a6a}.in small{font-size:12px;color:#6a6a6a}
.lf{display:flex;flex-direction:column;gap:6px}.lf>span{font-size:13px;font-weight:600}.lf>span em{font-weight:400;color:#6a6a6a}
.av{border-radius:99px;display:grid;place-items:center;font-weight:600;font-size:14px;flex:none}
.mk{border-radius:10px;display:grid;place-items:center;flex:none}.ib{color:#6a6a6a;width:28px;height:28px;display:grid;place-items:center;flex:none}
.sup{display:flex;align-items:center;justify-content:space-between;padding:12px 20px;flex:none}
.splitA{display:grid;grid-template-columns:1fr 360px;gap:16px;flex:1;min-height:0}
.shop{padding:16px;display:flex;flex-direction:column;gap:14px;min-height:0}
.grid{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,1fr);gap:12px;flex:1;min-height:0}
.pr{border-radius:14px;box-shadow:${sh};overflow:hidden;display:flex;flex-direction:column;background:#fff;min-height:0}.pr.on{background:#fdecf0}
.shelf{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:flex-end;padding:0 14px 14px}.stand{display:flex;justify-content:center;align-items:flex-end;gap:6px}.shelf i{height:7px;border-radius:3px;background:#fff;display:block;flex:none}
.prb{flex:none;height:168px;display:flex;flex-direction:column;gap:8px;padding:12px 14px}.free{font-size:13px;color:#6a6a6a;white-space:nowrap}.free b{font-size:22px;font-weight:600;color:#222;margin-right:4px}
.act{margin-top:auto;display:flex;flex-direction:column;gap:8px}
.stp{height:40px;flex:none;border:1px solid #c1c1c1;border-radius:99px;background:#fff;display:grid;grid-template-columns:40px 1fr 40px;align-items:center;text-align:center;overflow:hidden}.stp b{font-size:18px;font-weight:600;border-left:1px solid #e6e6e6;border-right:1px solid #e6e6e6;line-height:38px}.stp span{font-size:20px}
.seg{display:flex;justify-content:center;align-self:center;background:#f2f2f2;border-radius:99px;padding:3px;font-size:12px;font-weight:500;flex:none}.seg span{padding:4px 14px;border-radius:99px;min-width:72px;text-align:center}.seg .on{background:#fff;box-shadow:${sh}}
.od{display:flex;flex-direction:column;overflow:hidden;min-height:0}.od .bn{position:relative}.trk{position:absolute;right:14px;bottom:16px}
.odl{flex:1;min-height:0;display:flex;flex-direction:column;padding:0 16px}
.bl{display:flex;flex-direction:column;gap:10px;padding:14px 0;border-bottom:1px solid #ebebeb}.bl h3{font-size:14px}
.odf{margin-top:auto;display:flex;flex-direction:column;gap:8px;padding:8px 0 16px}
.splitS{display:grid;grid-template-columns:1fr 372px;gap:16px;min-height:0}
.empty{display:flex;flex-direction:column;align-items:center;overflow:hidden;gap:4px}
.dim{position:absolute;inset:0;background:rgba(0,0,0,.5)}
.dr{position:absolute;right:0;top:0;bottom:0;width:480px;background:#fff;border-radius:20px 0 0 20px;display:flex;flex-direction:column}
.drh{position:relative;padding:20px 64px 16px 24px;border-bottom:1px solid #ebebeb}.drh .cl{top:20px;border-width:1px}
.drb{padding:20px 24px;display:flex;flex-direction:column;gap:14px;flex:1}.drb .seg{align-self:flex-start;font-size:14px}.drf{display:flex;justify-content:flex-end;padding:16px 24px;border-top:1px solid #ebebeb}
.sr{display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:14px;box-shadow:${sh}}.sr.on{background:#fdecf0}
.shg{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.shc{border-radius:14px;box-shadow:${sh};padding:22px 18px 16px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:12px}
.splitB{display:grid;grid-template-columns:1fr 420px;gap:16px;flex:1;min-height:0}
.stage{display:flex;flex-direction:column;min-height:0;overflow:hidden}
.big{flex:1;min-height:0;margin:0 16px;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}.big>i{width:520px;height:9px;border-radius:4px;background:#fff}
.inord{padding:14px 24px 16px;display:flex;flex-direction:column;gap:10px}
.tile{display:flex;align-items:center;gap:12px;padding:8px 18px 8px 8px;border-radius:14px;box-shadow:${sh}}.tile.on{background:#fdecf0}
.add{height:68px;display:flex;align-items:center;gap:8px;padding:0 20px;border:1px dashed #c1c1c1;border-radius:14px;font-weight:600}
.pad{display:flex;flex-direction:column;gap:12px;padding:16px 20px;min-height:0}
.num-box{display:flex;align-items:center;justify-content:space-between;border:1px solid #c1c1c1;border-radius:14px;padding:4px 20px;flex:none}.num-box>b{font-size:56px;font-weight:600;line-height:1.2}
.keys{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.keys span{height:48px;border:1px solid #ddd;border-radius:10px;display:grid;place-items:center;font-size:20px;font-weight:600}.keys .soft{background:#f2f2f2}
.padf{margin-top:auto;display:flex;flex-direction:column;gap:8px}
`;

const noteA = 'A: the warehouse shelf on the left, the order with its truck on the right. Comes from "New order" on Sales orders, a shop page or a product page. "Sales orders" goes back. No shop yet: the shop list opens first. Change shop and Change delivery open drawers. Add puts the product in the order, pressing the number opens the keypad to type it, the bin takes a line out. Save order saves and opens the order page with "SO-7 is saved." Staff see no price and no discount.';
const noteB = 'B: one product at a time with a large keypad, made for a phone in a shop. Start: the shops are on the page itself, press one. Change shop opens the drawer; the day button and Add a discount open the delivery drawer. Other product and Add another product open the product grid. Save order saves and opens the order page. Staff see no price and no discount.';

const v = (name, note, html) => ({ name, note, css, html });
export default {
  ...shared,
  section: 'so-new',
  title: 'Screen 13.2: New sales order, version A and version B',
  note: 'From "New order" on Sales orders (or a shop or product page). Save order opens the order page. A (01 to 05): the warehouse shelf beside the order. B (06 to 10): one product at a time with a big keypad. Change shop and the delivery day or discount open drawers. Staff see no price and no discount.',
  variants: [
    v('A. Start: choose the shop', noteA, base_(startA)),
    v('A. Shop drawer', noteA, base_(startA, shopDrawer(''))),
    v('A. Filled: shelf beside your order', noteA, base_(filledA)),
    v('A. Delivery and discount drawer', noteA, base_(filledA, deliveryDrawer)),
    v('A. Saved: the order page', noteA, savedA),
    v('B. Start: press the shop', noteB, base_(startB)),
    v('B. Filled: one product, big keypad', noteB, base_(filledB)),
    v('B. Change shop drawer', noteB, base_(filledB, shopDrawer(green.name))),
    v('B. Delivery and discount drawer', noteB, base_(filledB, deliveryDrawer)),
    v('B. Saved: one sheet', noteB, savedB),
  ],
};
