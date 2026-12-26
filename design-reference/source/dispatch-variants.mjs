// Screens 15.6 Dispatch (the page) and 15.5 Assign a delivery (the window it opens), two arrangements.
// Controls follow DispatchHomeLayout.tsx, dispatch-stops.ts, sections/StopCard.tsx, StopRows.tsx, CityMap.tsx,
// AssignModal.tsx and screens/15-picking-packing-and-delivery.md. Records: assets/so-flow-data.json.
import fs from 'node:fs';
import { P } from './app-dash-kit.mjs';
import { page, pageCss } from './page-kit.mjs';
import { icon, pack, shared, truck, whiteTruck } from './receive-window-kit.mjs';

// The app's own colour for each product (lib/packArt toneOf).
const tint = (k, c, s) => Object.assign(P[k], { c, s });
tint('rice', '#f59e0b', '#fff3dc'); tint('flour', '#2b8fc0', '#e6f5fc'); tint('mango', '#d6457a', '#fde9ef');
tint('water', '#a32638', '#f9e8ea'); tint('biscuit', '#a8672b', '#f7ede3'); tint('soap', '#e8640c', '#ffecdd');

const data = JSON.parse(fs.readFileSync(new URL('../assets/so-flow-data.json', import.meta.url), 'utf8'));
const keyOf = (name) => ['soap', 'flour', 'rice', 'mango', 'biscuit', 'water'].find((k) => name.toLowerCase().includes(k));
const orderOf = (no) => {
  const row = data['owner GET /sales-orders?limit=50'].find((o) => o.soNumber === no);
  const full = data[`owner GET /sales-orders/${row.id}`];
  return { ...full, goods: full.items.map((i) => ({ k: keyOf(i.product.name), n: i.quantityOrdered, name: i.product.name })) };
};
// The stops of buildStops(): on the road, ready, waiting for a person, being picked.
const [road, ready, waiting, picking] = ['SO-3', 'SO-4', 'SO-5', 'SO-6'].map(orderOf);
const num = (n) => Number(n).toLocaleString('en-US');
const money = (v) => `BDT ${num(v)}`;
const PINK = '#ff385c';
const kinds = {
  road: { label: 'On the road', c: '#2f5bb7', s: '#eaf1fd' },
  ready: { label: 'Ready to go', c: '#067647', s: '#e9f6ed' },
  waiting: { label: 'Needs a person', c: PINK, s: '#fdecf0' },
  picking: { label: 'Being picked', c: '#8a8a8a', s: '#f2f2f2' },
};
const stops = [
  { n: 1, kind: 'road', o: road, sub: 'Rana Hossain' },
  { n: 2, kind: 'ready', o: ready, sub: 'Rana Hossain' },
  { n: 3, kind: 'waiting', o: waiting, sub: 'needs a person' },
  { n: 4, kind: 'picking', o: picking, sub: 'being picked' },
];

/* ---------- drawn pictures ---------- */
const s = (d, z = 16) => `<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const phone = s('M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z');
const truckIcon = s('M2 6h12v10H2zM14 10h5l3 3v3h-8M6 19a2 2 0 1 0 0-.01M17 19a2 2 0 1 0 0-.01');
const tones = [['#f59e0b', '#fff3dc'], ['#e8640c', '#ffecdd'], ['#d6457a', '#fde9ef'], ['#2b8fc0', '#e6f5fc'], ['#2f8a53', '#e9f6ed'], ['#a8672b', '#f7ede3'], ['#a32638', '#f9e8ea'], ['#2d5fa8', '#e8eff8']];
const toneOf = (name) => tones[[...name].reduce((sum, c) => (sum * 31 + c.charCodeAt(0)) % 100003, 0) % tones.length];
const avatar = (name, size = 44) => {
  const [c, bg] = toneOf(name);
  return `<i class="av" style="width:${size}px;height:${size}px;color:${c};background:${bg}">${name.split(' ').slice(0, 2).map((w) => w[0]).join('')}</i>`;
};
const shop = (o, w = 108) => {
  const goods = o.goods.map((g) => g.k).slice(0, 3);
  return `<svg width="${w}" height="${Math.round((w * 104) / 150)}" viewBox="0 0 150 104"><rect x="8" y="24" width="134" height="80" fill="#222"/><rect x="18" y="50" width="78" height="42" fill="#fff"/><rect x="104" y="50" width="28" height="54" fill="#fff"/>${goods.map((k, i) => `<svg x="${22 + i * 24 + [0, 24, 12, 0][goods.length]}" y="58" width="30" height="30" viewBox="0 0 30 30">${pack(k, 30)}</svg>`).join('')}${[0, 1, 2, 3, 4].map((i) => `<path d="M${i ? i * 30 : 6} 0H${i * 30 + (i === 4 ? 24 : 30)}L${i * 30 + 30} 26v8a15 10 0 0 1-30 0v-8z" fill="${i % 2 ? '#fff' : toneOf(o.shop.name)[0]}" ${i % 2 ? 'stroke="#ebebeb"' : ''}/>`).join('')}</svg>`;
};
const packs = (o, size = 24, max = 12) => o.goods.map((g) => `<div class="rw" style="gap:3px;flex-wrap:nowrap">${Array.from({ length: Math.min(g.n, max) }, () => pack(g.k, size)).join('')}${g.n > max ? `<span class="cs mu" style="margin-left:4px">+${g.n - max}</span>` : ''}</div>`).join('');
const pin = (n, kind, size = 30) => `<span class="pn" style="width:${size}px;height:${size}px;background:${kinds[kind].c}">${n}</span>`;
const redTruck = (w) => truck(w, { a: PINK, b: '#222', wheel: '#222' });

/* ---------- the drawn city map of CityMap.tsx ---------- */
const at = { Uttara: [400, 70], Mirpur: [200, 210], Banani: [480, 225], Shyamoli: [180, 365], Farmgate: [320, 385], Azimpur: [320, 595] };
const roads = ['M0 190 C110 280 170 380 330 410 S600 400 800 370', 'M440 0 C430 160 380 260 390 390 S470 600 640 800', 'M660 0 C640 180 610 330 560 450 S480 640 440 720', 'M0 530 C160 490 290 530 420 545 S660 550 800 575'];
const lanes = ['M90 180 C230 150 390 160 640 180', 'M70 330 C170 350 240 390 320 408', 'M140 620 C280 640 380 690 470 680 S600 700 660 760'];
const mapSvg = (pins, { view = '0 0 800 800', width, height, labels = ['Uttara', 'Mirpur', 'Shyamoli', 'Azimpur'] }) => `<svg class="map" width="${width}" height="${height}" viewBox="${view}" preserveAspectRatio="xMidYMid slice">
<rect x="-100" y="-100" width="1000" height="1000" fill="#f2f2f2"/>
<path d="M690 0H800V800H720C740 560 660 420 700 260S690 70 690 0z" fill="#e6f5fc"/><path d="M0 620C80 700 200 720 330 720S520 750 560 800H0z" fill="#e6f5fc"/>
<ellipse cx="300" cy="90" rx="95" ry="80" fill="#e9f6ed"/><ellipse cx="465" cy="530" rx="45" ry="36" fill="#e9f6ed"/>
<path d="M495 250C540 320 450 390 530 470S560 560 545 600" fill="none" stroke="#e6f5fc" stroke-width="24" stroke-linecap="round"/>
${roads.map((d) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round"/>`).join('')}${lanes.map((d) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`).join('')}
${labels.map((name) => `<text x="${at[name][0]}" y="${at[name][1] + 54}" text-anchor="middle" font-size="22" fill="#6a6a6a">${name}</text>`).join('')}
<g transform="translate(364 390)"><path d="M0 22L30 0l30 22v40H0z" fill="#222"/><rect x="16" y="32" width="28" height="30" fill="#fff"/><path d="M16 42h28M16 52h28" stroke="#c1c1c1" stroke-width="3"/><text x="30" y="88" text-anchor="middle" font-size="20" fill="#6a6a6a">Dhaka Main</text></g>
${pins.map((p) => {
  const x = at[p.area][0] + (p.dx ?? 0); const y = at[p.area][1] + (p.dy ?? 0); const r = p.big ? 38 : 26;
  return `${p.on ? `<circle cx="${x}" cy="${y}" r="${r + 16}" fill="${p.fill}" opacity=".2"/>` : ''}<path d="M${x - 10} ${y + r - 4}l10 16 10-16z" fill="${p.fill}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${p.fill}" stroke="#fff" stroke-width="5"/><text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="${p.big ? 32 : 24}" font-weight="600" fill="#fff">${p.text}</text>${p.caption ? `<text x="${x + (p.cx ?? 0)}" y="${y + r + 44}" text-anchor="middle" font-size="24" font-weight="600" fill="#222" stroke="#fff" stroke-width="8" paint-order="stroke">${p.caption}</text>` : ''}`;
}).join('')}</svg>`;

/* ---------- the page frame (owner) ---------- */
const actions = `<span class="btn">${truckIcon}Waiting to leave</span>`;
const frame = (body, overlay = '') => page({ active: 'Dispatch', title: 'Dispatch', line: '4 stops, Sunday 27 December', actions, body, overlay });
const chips = `<div class="chips"><span class="on">All 4</span><span>On the road 1</span><span>Ready 1</span><span>Needs a person 1</span></div>`;

/* ---------- version A: the list beside the city map ---------- */
const row = (st) => `<div class="row${st.n === 3 ? ' sel' : ''}">${pin(st.n, st.kind)}<span class="pic">${shop(st.o, 62)}</span>
<div style="min-width:0;flex:1"><p class="f1 clip">${st.o.shop.name}</p><p class="cs mu clip">${st.o.area}, ${st.sub}</p></div>
<div class="r"><p class="am">${money(st.o.totalAmount)}</p><p class="cs" style="color:${st.kind === 'waiting' ? '#c01240' : '#6a6a6a'}">${kinds[st.kind].label}</p></div></div>`;
const chosenStop = `<section class="cardw col" style="padding:16px 18px;gap:12px;flex:1">
<div class="rw" style="gap:12px">${pin(3, 'waiting', 34)}<div style="min-width:0;flex:1"><h3>Rupali Traders</h3><p class="cs mu">SO-5, Banani, 34 pieces</p></div><p class="amt">${money(waiting.totalAmount)}</p></div>
<div class="bay">${shop(waiting, 190)}<div class="col" style="gap:8px;align-self:stretch">${waiting.goods.map((g) => `<div class="rw sb"><div class="rw" style="gap:2px">${Array.from({ length: Math.min(g.n, 8) }, () => pack(g.k, 22)).join('')}${g.n > 8 ? `<span class="cs mu" style="margin-left:4px">+${g.n - 8}</span>` : ''}</div><p class="cs mu" style="white-space:nowrap">${g.n} ${g.name}</p></div>`).join('')}</div></div>
<div class="rw sb" style="margin-top:auto"><p class="cs amb">Packed, waiting for a person</p><span class="btn p">Give it to somebody</span></div></section>`;
const mapA = mapSvg([
  { area: 'Uttara', text: '1', fill: kinds.road.c },
  { area: 'Mirpur', text: '2', fill: kinds.ready.c },
  { area: 'Banani', text: '3', fill: kinds.waiting.c, on: true, caption: 'Rupali Traders', cx: 24 },
  { area: 'Uttara', dx: 52, dy: 20, text: '4', fill: kinds.picking.c },
], { width: 650, height: 724, view: '60 0 640 713' });
const legend = `<div class="legend">${Object.values(kinds).map((k) => `<span><u style="background:${k.c}"></u>${k.label}</span>`).join('')}</div>`;
const bodyA = `<div style="display:grid;grid-template-columns:466px 1fr;gap:16px;flex:1;min-height:0">
<div class="col" style="gap:16px;min-height:0"><section class="cardw col" style="padding:10px 10px 8px;gap:2px"><div style="padding:0 2px 6px">${chips}</div>${stops.map(row).join('')}</section>${chosenStop}</div>
<section class="cardw col" style="padding:12px;gap:10px;align-items:stretch">${mapA}${legend}</section></div>`;

/* ---------- version B: who carries what, one road for each person ---------- */
const stopBox = (st, buttons, extra = '') => `<div class="sb1" ${extra}>
<div class="rw" style="gap:12px;align-items:flex-start">${shop(st.o, 104)}<div style="min-width:0;flex:1"><div class="rw" style="gap:8px">${pin(st.n, st.kind, 22)}<p class="f1 clip">${st.o.shop.name}</p></div><p class="cs mu clip">${st.o.soNumber}, ${st.o.area}, ${st.o.pieces} pieces</p>
<div class="rw sb" style="margin-top:4px;gap:8px"><p class="am">${money(st.o.totalAmount)}</p><span class="pill" style="background:${kinds[st.kind].s};color:${st.kind === 'waiting' ? '#c01240' : st.kind === 'picking' ? '#6a6a6a' : kinds[st.kind].c}">${kinds[st.kind].label}</span></div></div></div>
<div class="goods">${st.o.goods.map((g) => `<div class="rw sb"><div class="rw" style="gap:2px">${Array.from({ length: Math.min(g.n, 8) }, () => pack(g.k, 22)).join('')}${g.n > 8 ? `<span class="cs mu" style="margin-left:4px">+${g.n - 8}</span>` : ''}</div><p class="cs mu" style="white-space:nowrap">${g.name}</p></div>`).join('')}</div>
<div class="rw" style="justify-content:flex-end;gap:10px">${buttons}</div></div>`;
const who = (lead, title, line) => `<div class="who">${lead}<div><h3>${title}</h3><p class="cs mu">${line}</p></div></div>`;
const call = `<span class="btn sm">${phone}Call</span>`;
const laneNeed = `<div class="ln need">${who(`<span class="bayic">${Array.from({ length: 4 }, (_, i) => pack(waiting.goods[i % 2].k, 26)).join('')}</span>`, 'At the warehouse', 'Dhaka Main')}
<div class="stopsrow">${stopBox(stops[2], '<span class="btn sm p">Give it to somebody</span>')}${stopBox(stops[3], '<span class="btn sm">Open the order</span>')}</div></div>`;
const laneRana = `<div class="ln">${who(avatar('Rana Hossain'), 'Rana Hossain', '2 deliveries: Uttara, Mirpur')}
<div class="way"><div class="stopsrow">${stopBox(stops[0], `${call}<span class="btn sm">Open the delivery</span>`)}${stopBox(stops[1], `${call}<span class="btn sm">Waits for Rana Hossain</span>`)}</div>
<div class="street2"><span style="left:30%">${redTruck(62)}</span></div></div></div>`;
const laneSumi = `<div class="ln" style="flex:0 0 108px">${who(avatar('Sumi Akter'), 'Sumi Akter', 'Free')}
<div class="way" style="justify-content:flex-end"><p class="cs mu" style="margin:auto 0 0 92px">Nothing to deliver yet</p><div class="street2"><span style="left:14px">${redTruck(62)}</span></div></div></div>`;
const bodyB = `<section class="cardw col" style="flex:1;min-height:0;padding:12px 16px 16px;gap:12px">${chips}${laneNeed}${laneRana}${laneSumi}</section>`;

/* ---------- the window of 15.5 ---------- */
const overlay = (inner, width) => `<div class="ov"><div class="mdl" style="width:${width}px">${inner}</div></div>`;
const close = `<span class="cl">${icon.x(16)}</span>`;
const head = `<header class="mh"><h2>Who delivers to Rupali Traders?</h2><p class="bm mu">34 pieces to Banani, wanted on Sunday, 27 December</p>${close}</header>`;
const banner = (label, art) => `<div class="bn"><div class="bnr"><div style="padding-bottom:14px"><p class="lb">${label}</p><p class="nr"><b>34</b><span>pieces, ${money(waiting.totalAmount)}</span></p></div><div class="art" style="gap:18px">${art}</div></div><div class="road"></div></div>`;
const foot = (person) => `<footer class="ft"><span class="b">Later</span><span class="b p">Give it to ${person}</span></footer>`;
const radio = (on) => `<span class="rd${on ? ' on' : ''}">${on ? icon.tick(14) : ''}</span>`;
const people = [
  { name: 'Rana Hossain', fact: 'Goes to Uttara, Mirpur today', count: '2', fill: kinds.road.c },
  { name: 'Sumi Akter', fact: 'Nothing to deliver yet', count: 'Free', fill: '#a8672b' },
];

// A: the people on the left, the city with the shop and everybody's stops on the right.
const windowA = (chosen) => {
  const map = mapSvg([
    { area: 'Uttara', text: 'R', fill: people[0].fill, on: chosen === 'Rana Hossain' },
    { area: 'Mirpur', text: 'R', fill: people[0].fill, on: chosen === 'Rana Hossain' },
    { area: 'Banani', text: 'R', fill: PINK, big: true, caption: 'Rupali Traders', cx: 20 },
  ], { width: 452, height: 300, view: '70 10 670 445', labels: ['Uttara', 'Mirpur'] });
  return frame(bodyA, overlay(`${head}${banner('SO-5, packed and waiting', `${whiteTruck(132)}${shop(waiting, 108)}`)}
<div class="bd" style="flex-direction:row;gap:16px;padding:20px 32px"><div class="col" style="gap:12px;flex:1">${people.map((p) => `<div class="person${p.name === chosen ? ' on' : ''}">${avatar(p.name)}<div style="min-width:0;flex:1"><p class="f1">${p.name}</p><p class="cs mu">${p.fact}</p></div><b>${p.count}</b>${radio(p.name === chosen)}</div>`).join('')}</div>
<div class="mapbox">${map}</div></div>${foot(chosen)}`, 912));
};

// B: each person's van, with what is already in it and the place this order would take.
const van = (boxes, isOn) => `<svg width="330" height="134" viewBox="0 0 330 134"><rect x="6" y="6" width="236" height="96" rx="14" fill="#fff" stroke="#e6e6e6" stroke-width="3"/>
<path d="M248 38h44l32 34v30h-76z" fill="${PINK}"/><path d="M260 48h28l20 22h-48z" fill="#e6f5fc"/>
${[0, 1, 2].map((i) => {
  const x = 18 + i * 74;
  if (boxes[i]) return `<rect x="${x}" y="28" width="64" height="62" rx="6" fill="#e9c39a"/><path d="M${x + 24} 28h16v24h-16z" fill="#f6e2cc"/><text x="${x + 32}" y="76" text-anchor="middle" font-size="13" font-weight="600" fill="#222">${boxes[i]}</text>`;
  if (i === boxes.filter(Boolean).length && isOn) return `<rect x="${x}" y="28" width="64" height="62" rx="6" fill="${PINK}"/><path d="M${x + 24} 28h16v24h-16z" fill="#ffc2cd"/><text x="${x + 32}" y="76" text-anchor="middle" font-size="13" font-weight="600" fill="#fff">Banani</text>`;
  return `<rect x="${x}" y="28" width="64" height="62" rx="6" fill="none" stroke="#dddddd" stroke-width="2" stroke-dasharray="6 5"/>`;
}).join('')}
${[56, 286].map((x) => `<circle cx="${x}" cy="108" r="20" fill="#222"/><circle cx="${x}" cy="108" r="8" fill="#fff"/>`).join('')}</svg>`;
const loads = { 'Rana Hossain': ['Uttara', 'Mirpur'], 'Sumi Akter': [] };
const vanCard = (p, chosen) => `<div class="vc${p.name === chosen ? ' on' : ''}"><div class="rw" style="gap:12px">${avatar(p.name)}<div style="min-width:0;flex:1"><p class="f1">${p.name}</p><p class="cs mu">${p.fact}</p></div><b>${p.count}</b>${radio(p.name === chosen)}</div>
<div style="align-self:center">${van(loads[p.name], p.name === chosen)}</div></div>`;
const bannerB = banner('Goes to 5 Banani Road, Dhaka', `<div class="crate">${waiting.goods.map((g) => `<div class="rw" style="gap:3px">${Array.from({ length: 8 }, () => pack(g.k, 22)).join('')}</div>`).join('')}</div>${shop(waiting, 120)}`);
const windowB = (chosen) => frame(bodyB, overlay(`${head}${bannerB}
<div class="bd" style="padding:20px 32px"><div class="two">${people.map((p) => vanCard(p, chosen)).join('')}</div></div>${foot(chosen)}`, 912));

/* ---------- the result page ---------- */
const result = (body, extra) => frame(body, overlay(`<div class="res">${close}<span class="ok">${s('M20 6L9 17l-5-5', 48)}</span><h2 style="margin-top:14px">Sumi Akter has it.</h2><p class="bm mu">SO-5 for Rupali Traders waits to be loaded.</p>${extra}</div><footer class="ft"><span class="b">Close</span></footer>`, 768));
const resultA = result(bodyA, `<div class="rc">${shop(waiting, 84)}<div style="text-align:left;flex:1"><p class="f1">Rupali Traders, Banani</p><p class="cs mu">34 pieces, ${money(waiting.totalAmount)}</p></div><div class="col" style="gap:4px;align-items:flex-end">${packs(waiting, 22, 8)}</div></div>`);
const resultB = result(bodyB, `<div style="margin-top:18px">${van([], true)}</div>`);

const css = `${pageCss}
h2,h3,p{margin:0}h3{font-size:16px;font-weight:600;line-height:1.3}
.cardw{background:#fff;border-radius:14px;box-shadow:0 1px 6px rgba(0,0,0,.06);min-width:0}
.cs{font-size:13px;line-height:1.35}.f1{font-weight:600;line-height:1.35}.clip{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.r{text-align:right}.amb{color:#c01240;font-weight:600}
.am{font-weight:600;font-variant-numeric:tabular-nums;line-height:1.35}.amt{font-size:20px;font-weight:600;font-variant-numeric:tabular-nums}
.btn{height:40px;padding:0 18px;border-radius:99px;border:1px solid #c1c1c1;background:#fff;color:#222;display:inline-flex;align-items:center;gap:8px;font-size:14px;font-weight:500;white-space:nowrap}
.btn.p{background:#ff385c;border-color:#ff385c;color:#fff}.btn.sm{height:34px;padding:0 14px;font-size:13px}
.av{border-radius:99px;display:grid;place-items:center;font:600 13px Roboto;font-style:normal;flex:none}
.pn{border-radius:99px;display:grid;place-items:center;color:#fff;font-size:12px;font-weight:600;flex:none}
.chips{display:flex;gap:4px;flex:none}.chips span{height:36px;padding:0 12px;border-radius:99px;display:flex;align-items:center;font-weight:500;color:#6a6a6a;white-space:nowrap}.chips span.on{background:#fdecf0;color:#c01240}
.row{display:flex;align-items:center;gap:12px;height:72px;padding:0 10px;border-radius:12px;border-top:1px solid #f2f2f2}.row.sel{background:#fdecf0;border-top-color:#fdecf0}.pic{width:62px;flex:none}
.bay{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;background:#f7f7f7;border-radius:12px;padding:12px 14px}
.map{border-radius:10px;display:block;max-width:100%}
.legend{display:flex;gap:20px;padding:0 6px;font-size:13px}.legend span{display:flex;align-items:center;gap:8px}.legend u{width:12px;height:12px;border-radius:6px}
.ln{display:flex;gap:16px;flex:1 1 auto;min-height:0;border-radius:14px;padding:12px 16px;box-shadow:0 1px 8px rgba(0,0,0,.08);background:#fff}.ln.need{background:#fdecf0;box-shadow:none}
.who{width:184px;flex:none;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:10px}
.bayic{display:grid;grid-template-columns:repeat(2,26px);gap:6px;background:#fff;border-radius:8px;padding:8px}
.stopsrow{display:grid;grid-template-columns:1fr 1fr;gap:14px;flex:1;min-width:0;align-content:center}
.goods{display:flex;flex-direction:column;justify-content:center;gap:6px;height:66px;background:#f7f7f7;border-radius:10px;padding:0 10px}.goods p{min-width:0}
.sb1{background:#fff;border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:10px;min-width:0;box-shadow:0 1px 6px rgba(0,0,0,.08)}
.way{flex:1;min-width:0;display:flex;flex-direction:column;gap:8px}.way .stopsrow{flex:0 0 auto}
.street2{position:relative;height:16px;margin-top:auto;border-radius:4px;background:repeating-linear-gradient(90deg,transparent 0 14px,#fff 14px 42px,transparent 42px 56px) 0 50%/56px 3px repeat-x #d9d9d9}.street2 span{position:absolute;bottom:4px}
.pill{display:inline-flex;align-items:center;height:22px;padding:0 10px;border-radius:99px;font-size:12px;font-weight:600;white-space:nowrap}
.ov{position:absolute;inset:0;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;z-index:5}
.mdl{background:#fff;border-radius:20px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 2px 6px rgba(0,0,0,.04),0 4px 8px rgba(0,0,0,.1)}
.person{display:flex;align-items:center;gap:12px;height:88px;padding:0 16px;border-radius:14px;box-shadow:0 1px 8px rgba(0,0,0,.09);background:#fff}.person.on,.vc.on{background:#fdecf0}
.rd{width:22px;height:22px;border-radius:11px;border:1px solid #c1c1c1;background:#fff;display:grid;place-items:center;color:#fff;flex:none}.rd.on{background:#ff385c;border-color:#ff385c}
.mapbox{width:452px;flex:none;height:300px;border-radius:10px;overflow:hidden}
.crate{display:flex;flex-direction:column;gap:6px;background:#fff;border-radius:8px;padding:8px;margin-bottom:2px}
.vc{border-radius:14px;box-shadow:0 1px 8px rgba(0,0,0,.09);padding:16px;display:flex;flex-direction:column;gap:18px;background:#fff;min-width:0}
.res{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;padding:36px 32px 28px}
.ok{width:92px;height:92px;border-radius:46px;background:#2f8a53;color:#fff;display:grid;place-items:center}
.rc{display:flex;align-items:center;gap:16px;width:100%;margin-top:20px;padding:14px 18px;border-radius:14px;box-shadow:0 1px 8px rgba(0,0,0,.08)}
`;

const noteA = 'A: from Dispatch in the sidebar. A row or a pin chooses a stop, its card under the list has the next step: Give it to somebody (or Try again) opens window 15.5, Open the delivery goes to the delivery, Open the order to the order. Waiting to leave opens the send out window. The same 15.5 window opens from the result of packing. Pressing a person never moves the choices; Give it saves and shows the result, Later and the cross close. Close returns to the page, now Ready to go.';
const noteB = 'B: same entry and same controls, but the page is sorted by who carries what: waiting orders at the warehouse, then one road for each person. Call rings the shop. Chips filter the stop cards. Give it to somebody opens window 15.5, where each van shows what is in it and the pink box is where this order would go.';

const v = (name, note, html) => ({ name, note, css, html });
// Joined: the owner ticked both pages, so one page with a switch that never moves.
const viewSwitch = (at) => `<span class="vsw">${['Map', 'By person'].map((l, i) => `<i class="${i === at ? 'on' : ''}">${l}</i>`).join('')}</span>`;
const joined = (at) => page({ active: 'Dispatch', title: 'Dispatch', line: '4 stops, Sunday 27 December', actions: `${viewSwitch(at)}${actions}`, body: at ? bodyB : bodyA });
const cssJoined = `${css}.vsw{display:inline-flex;gap:2px;padding:4px;background:#f2f2f2;border-radius:99px;margin-right:12px}.vsw i{font-style:normal;font-weight:500;font-size:14px;height:32px;padding:0 16px;border-radius:99px;display:flex;align-items:center;color:#6a6a6a;white-space:nowrap}.vsw i.on{background:#fff;color:#222;box-shadow:0 1px 4px rgba(0,0,0,.1)}`;
export default {
  ...shared,
  section: 'dispatch',
  title: '15.6 Dispatch and 15.5 Assign a delivery: version A and version B',
  note: 'A: a list of stops beside the city map. B: who carries what, one road for each person. Frames 2 to 4 and 6 to 8 are the 15.5 window: choose, another choice (nothing moves), result.',
  variants: [
    v('A1. 15.6 Dispatch: list and city map', noteA, frame(bodyA)),
    v('A2. 15.5 Window: choose (suggested person)', '15.5: opened by Give it to somebody.', windowA('Sumi Akter')),
    v('A3. 15.5 Window: another person pressed, nothing moves', '15.5: only the tint, the pins and the button change.', windowA('Rana Hossain')),
    v('A4. 15.5 Window: result', '15.5: Close returns to Dispatch.', resultA),
    v('B1. 15.6 Dispatch: who carries what', noteB, frame(bodyB)),
    v('B2. 15.5 Window: choose a van (suggested)', '15.5: opened by Give it to somebody.', windowB('Sumi Akter')),
    v('B3. 15.5 Window: another van pressed, nothing moves', '15.5: only the tint, the pink box and the button change.', windowB('Rana Hossain')),
    v('B4. 15.5 Window: result', '15.5: Close returns to Dispatch.', resultB),
    { name: 'Joined 15.6: Map', note: 'The switch at the top changes only the view.', css: cssJoined, html: joined(0) },
    { name: 'Joined 15.6: By person', note: 'Same place, same chips and actions.', css: cssJoined, html: joined(1) },
  ],
};
