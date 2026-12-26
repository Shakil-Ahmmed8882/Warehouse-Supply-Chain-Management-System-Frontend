// What opens on "Confirm SO-9" in the dashboard's "Waiting for you" list. Records: assets/flow-data.json (SO-9).
// Words and actions follow ConfirmOrder.tsx. The over-limit variant uses example money and says so.
import fs from 'node:fs';
import { truck, pack, P } from './app-dash-kit.mjs';

const bg = `data:image/png;base64,${fs.readFileSync(new URL('../assets/dashboard-now.png', import.meta.url)).toString('base64')}`;
P.rice.c = '#f59e0b';
P.rice.s = '#fff3dc';

const bag = (s) => pack('rice', s);
const svg = (d, s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const tick = (s) => svg('M5 12.5l4.5 4.5L19 7.5', s);
const x = `<span class="x">${svg('M6 6l12 12M18 6L6 18')}</span>`;
const shop = (w, c = '#d6457a') => `<svg width="${w}" height="${(w * 104) / 150}" viewBox="0 0 150 104"><rect x="8" y="24" width="134" height="80" fill="#222"/><rect x="18" y="50" width="78" height="42" fill="#fff"/><rect x="104" y="50" width="28" height="54" fill="#fff"/>${[0, 1, 2].map((i) => `<svg x="${22 + i * 24}" y="58" width="30" height="30" viewBox="0 0 48 48">${bag(48)}</svg>`).join('')}${[0, 1, 2, 3, 4].map((i) => `<path d="M${i === 0 ? 6 : i * 30} 0H${i * 30 + (i === 4 ? 24 : 30)}L${i * 30 + 30} 26v8a15 10 0 0 1-30 0v-8z" fill="${i % 2 ? '#fff' : c}" ${i % 2 ? `stroke="${c}" stroke-width="1"` : ''}/>`).join('')}</svg>`;
const lorry = (w) => truck(w, { b: '#222', wheel: '#222' });

const btn = (t, p, style = '') => `<span class="btn ${p ? 'p' : ''}" style="${style}">${t}</span>`;
const confirm = (style) => btn(`${tick()}Confirm and hold 6`, 1, style);
const cancel = (style) => btn('Cancel order', 0, style);
const acts = `<div class="acts">${cancel()}${confirm()}</div>`;
const face = (s = 48) => `<span class="face" style="width:${s}px;height:${s}px">${shop(s * 0.82)}</span>`;
const who = `<div class="row">${face()}<div><b class="t16">Green Corner Shop</b><p class="mu">Monir Hossain, 01700002004, Dhanmondi</p></div></div>`;
const line = `<div class="row ln"><span class="tl">${bag(38)}</span><div class="f1"><b class="t16">6 Miniket rice 5 kg</b><p class="mu">BDT 390 each, 100 free in Dhaka Main</p></div><b class="fact">BDT 2,340</b></div>`;
const meter = (used, held, label, right, over) => `<div class="meter"><div class="row sb"><span>${label}</span><b>${right}</b></div><div class="track ${over ? 'over' : ''}"><i style="width:${used}%;background:#222"></i><i style="width:${held}%;background:#ff385c"></i></div></div>`;
const credit = meter(0, 4.7, 'Credit limit BDT 50,000', 'BDT 2,340 after this order') ;
const owes = `<p class="mu">Owes you nothing today. Pays in 15 days.</p>`;
const steps = (now = 1) => `<ol class="steps">${[['Rana entered it', '26 Dec'], ['You confirm', 'Holds 6 pieces'], ['Packed', 'With the invoice'], ['On the road', 'From Dhaka Main'], ['At the shop', 'Wanted 27 Dec']].map(([a, b], i) => `<li class="${i < now ? 'done' : i === now ? 'now' : ''}"><em>${i < now ? tick(16) : i + 1}</em><b>${a}</b><span>${b}</span></li>`).join('')}</ol>`;
// 100 free pieces, the 6 held ones in pink
const packs = (cols, size) => `<div class="packs" style="grid-template-columns:repeat(${cols},1fr)">${Array.from({ length: 100 }, (_, i) => `<span class="${i < 6 ? 'held' : ''}" style="height:${size}px">${bag(size - 9)}</span>`).join('')}</div>`;
const shelfBar = `<p class="shelf"><b>Shelf A-04, best before 20 Jan</b><span>Goods that expire first are held first</span></p>`;

const scrim = (inner, place = 'mid') => `<div class="bg"></div><div class="scrim ${place}">${inner}</div>`;

const variants = [
  {
    name: 'Centred modal: see the stock you hold',
    html: scrim(`<section class="m" style="width:760px"><header><div><h1>Confirm SO-9</h1><p class="mu">Hold 6 of the 100 Miniket rice 5 kg</p></div>${x}</header>
      <div class="box">${packs(20, 34)}${shelfBar}</div>
      <div class="row sb">${who}<div style="text-align:right"><b class="fact">BDT 2,340</b><p class="mu">uses 5 percent of the credit limit</p></div></div>${acts}</section>`),
  },
  {
    name: 'Side drawer: the whole order beside the dashboard',
    html: scrim(`<aside class="dr"><header><div><h1>Confirm SO-9</h1><p class="mu">Entered by Rana Hossain on 26 Dec</p></div>${x}</header>
      <div class="hero">${shop(190)}<div><b class="fact">Green Corner Shop</b><p class="mu">7 Dhanmondi Road, Dhaka</p><p class="mu">Monir Hossain, 01700002004</p></div></div>
      <div class="box pad">${line}<div class="six">${Array(6).fill(`<span>${bag(46)}</span>`).join('')}</div><p class="mu">From shelf A-04, best before 20 Jan. 94 stay free.</p></div>
      <div class="box pad">${credit}${owes}</div>
      <div class="box pad"><p class="row sb"><span class="mu">Wanted</span><b class="t16">Today, 27 December</b></p></div>
      <div class="acts end">${cancel()}${confirm()}</div></aside>`, 'right'),
  },
  {
    name: 'Two steps, then a result page',
    html: scrim(`<div class="film">
      <section class="m"><p class="prog"><i class="on"></i><i></i></p><h1>6 bags to hold</h1><div class="art">${Array(6).fill(`<span>${bag(82)}</span>`).join('')}</div><p class="t16"><b>Miniket rice 5 kg</b></p><p class="mu">Shelf A-04, best before 20 Jan</p><p class="mu">100 free now, 94 after this</p><div class="acts col">${btn('Next: money', 1)}${cancel()}</div></section>
      <section class="m"><p class="prog"><i class="on"></i><i class="on"></i></p><h1>BDT 2,340</h1><div class="art">${shop(210)}</div><p class="t16"><b>Green Corner Shop</b></p><p class="mu">Owes you nothing. Pays in 15 days.</p><div style="width:100%">${meter(0, 4.7, 'Limit BDT 50,000', '5 percent')}</div><div class="acts col">${confirm()}${btn('Back')}</div></section>
      <section class="m"><span class="ok">${tick(40)}</span><h1>SO-9 is confirmed</h1><p class="t16">The stock is held.</p><div class="art">${lorry(230)}</div><p class="mu">Next: pick and pack 6 pieces in Dhaka Main</p><div class="acts col">${btn('See the order', 1)}${btn('Back to dashboard')}</div></section></div>`),
  },
  {
    name: 'Shop front: who is waiting, picture first',
    html: scrim(`<section class="m flush" style="width:640px"><div class="street">${x}<div class="scene"><div class="say"><b>6 bags of rice</b><span>Wanted today</span></div>${shop(250)}${Array(1).fill(`<div style="margin-left:14px">${truck(190, { a: '#fff', b: '#222', wheel: '#fff' })}</div>`)}</div><div class="road"></div></div>
      <div class="body"><div class="row sb"><div><h1>Green Corner Shop</h1><p class="mu">Monir Hossain, 7 Dhanmondi Road</p></div><div style="text-align:right"><b class="big">BDT 2,340</b><p class="mu">SO-9</p></div></div>
      <div class="trio"><div><b class="fact">100</b><span>free in Dhaka Main</span></div><div><b class="fact">BDT 0</b><span>owed to you today</span></div><div><b class="fact">5%</b><span>of BDT 50,000 limit</span></div></div>${acts}</div></section>`),
  },
  {
    name: 'At the shelf: split view, goods left, money right',
    html: scrim(`<section class="m flush split" style="width:1000px"><div class="rack"><p class="tag">Dhaka Main, shelf A-04</p><div class="unit">${[0, 1, 2].map((r) => `<div class="deck">${Array.from({ length: 6 }, (_, i) => `<span class="${r === 2 ? 'held' : ''}">${bag(58)}</span>`).join('')}</div>`).join('')}</div><p class="mu">The 6 pink bags are held for this order. Best before 20 Jan.</p></div>
      <div class="body">${x}<div><h1>Hold 6 bags?</h1><p class="mu">SO-9, entered by Rana Hossain</p></div>${who}<div class="sum"><p><span>6 x BDT 390</span><b>BDT 2,340</b></p><p><span>Already owed</span><b>BDT 0</b></p><p class="tot"><span>Shop will owe</span><b>BDT 2,340</b></p></div>${credit}<div class="acts col">${confirm()}${cancel()}</div></div></section>`),
  },
  {
    name: 'Order slip: yes on the left, no with a reason',
    html: scrim(`<div class="pair"><section class="m slip" style="width:560px"><div class="row sb"><div><h1>SO-9</h1><p class="mu">City Traders, Dhaka Main</p></div>${lorry(120)}</div><hr>${who}<hr>${line}<hr>
      <p class="row sb"><span class="mu">Delivery</span><b>27 December</b></p><p class="row sb"><span class="mu">Pay in</span><b>15 days</b></p><p class="row sb"><span class="mu">Credit limit left</span><b>BDT 47,660</b></p><hr><p class="row sb"><span class="t16">Total</span><b class="big">BDT 2,340</b></p>${confirm('width:100%')}</section>
      <section class="m" style="width:340px"><h2>Did Monir change his mind?</h2><p class="mu">A cancelled order cannot be opened again.</p><div class="art" style="height:110px">${shop(140, '#929292')}</div><label>Why is it cancelled?</label><div class="area">For example, the shop ordered by mistake</div>${cancel('width:100%')}</section></div>`),
  },
  {
    name: 'Over the credit limit: reason needed (example money)',
    html: scrim(`<section class="m" style="width:620px"><header><div class="row">${face(56)}<div><h1>Green Corner Shop is over the limit</h1><p class="mu">SO-9, 6 Miniket rice 5 kg, BDT 2,340</p></div></div>${x}</header>
      <div class="box pad pink"><div class="trio flat"><div><b class="fact">BDT 48,500</b><span>owed today (example)</span></div><div><b class="fact">BDT 2,340</b><span>this order</span></div><div><b class="fact pk">BDT 50,840</b><span>after you confirm</span></div></div>${meter(95.4, 4.6, 'Limit BDT 50,000', 'BDT 840 over', 1)}</div>
      <p>This order takes Green Corner Shop to BDT 50,840, above the limit of BDT 50,000. Give a reason to confirm it.</p>
      <div><label>Why do you confirm it?</label><div class="area on">For example, Monir pays the old bill on Thursday</div></div>${acts}</section>`),
  },
  {
    name: 'Bottom sheet: the road this order takes',
    html: scrim(`<section class="sheet"><header><div><h1>Confirm SO-9 for Green Corner Shop</h1><p class="mu">You say yes, then the warehouse picks and packs it.</p></div>${x}</header>${steps(1)}
      <div class="cols"><div class="box pad">${line}<p class="mu">Shelf A-04, best before 20 Jan. 94 stay free.</p></div><div class="box pad">${credit}${owes}</div><div class="end2">${confirm('width:100%;height:52px;font-size:16px')}${cancel('width:100%')}</div></div></section>`, 'bottom'),
  },
];

export default {
  section: 'confirm-sale',
  title: 'Confirm SO-9: eight ways it can open',
  note: 'Opens from "Waiting for you" on the dashboard. All use real SO-9 records; only variant 07 uses example money to show the over-limit state.',
  frame: { width: 1440, height: 900 },
  cols: 2,
  accent: '#ff385c',
  fonts: 'https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600&display=swap',
  base: `body{font-family:Roboto,sans-serif;color:#222;font-size:14px;line-height:1.45}svg{display:block;flex:none}b{font-weight:600}
h1{font-size:22px;font-weight:600;line-height:1.3}h2{font-size:20px;font-weight:600}.mu{color:#6a6a6a}.t16{font-size:16px}.fact{font-size:20px;font-weight:600;white-space:nowrap}.big{font-size:28px;font-weight:600;white-space:nowrap}.pk{color:#c01240}
.bg{position:absolute;inset:0;background:url(${bg}) center top/cover}.scrim{position:absolute;inset:0;background:rgba(20,20,20,.52);display:flex}.mid{align-items:center;justify-content:center}.right{justify-content:flex-end}.bottom{align-items:flex-end}
.m{background:#fff;border-radius:18px;padding:24px;display:flex;flex-direction:column;gap:18px;position:relative;box-shadow:0 20px 60px rgba(0,0,0,.28)}header{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}
.x{width:36px;height:36px;border-radius:99px;border:1px solid #ddd;background:#fff;display:grid;place-items:center;flex:none}
.row{display:flex;align-items:center;gap:12px}.sb{justify-content:space-between}.f1{flex:1}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:44px;padding:0 22px;border-radius:99px;border:1px solid #c1c1c1;background:#fff;font-weight:600;white-space:nowrap;flex:none}.btn.p{background:#ff385c;border-color:#ff385c;color:#fff}
.acts{display:flex;justify-content:space-between;gap:12px}.acts.col{flex-direction:column-reverse;align-self:stretch}.acts.end{margin-top:auto}
.box{border:1px solid #ddd;border-radius:14px;overflow:hidden;flex:none}.box.pad{padding:16px;display:flex;flex-direction:column;gap:10px}.box.pink{background:#fdecf0;border-color:#ffb8c6;gap:16px}
.face{border-radius:99px;background:#fde9ef;display:grid;place-items:center;flex:none}.tl{width:52px;height:52px;border-radius:12px;background:#fff3dc;display:grid;place-items:center;flex:none}
.meter{display:flex;flex-direction:column;gap:8px}.track{height:10px;border-radius:9px;background:#ebebeb;display:flex;overflow:hidden}.track.over{background:#fff}.track i{display:block;height:100%}
.packs{display:grid;gap:5px;padding:14px}.packs span{border-radius:6px;background:#fff3dc;display:grid;place-items:center}.packs span.held{background:#fdecf0;box-shadow:inset 0 0 0 2px #ff385c}
.shelf{background:#222;color:#fff;padding:12px 16px;display:flex;justify-content:space-between}
.dr{width:520px;height:900px;background:#fff;padding:24px;display:flex;flex-direction:column;gap:14px}.hero{background:#f7f7f7;border-radius:14px;padding:18px;display:flex;align-items:flex-end;gap:18px;flex:none}
.six{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}.six span{height:64px;border-radius:10px;background:#fdecf0;border:2px solid #ff385c;display:grid;place-items:center}
.film{display:flex;gap:28px;align-items:stretch}.film .m{width:390px;height:600px;align-items:center;text-align:center;gap:10px}.film .acts{margin-top:auto}.prog{display:flex;gap:6px;align-self:stretch}.prog i{flex:1;height:5px;border-radius:9px;background:#ebebeb}.prog i.on{background:#222}
.art{height:190px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;align-content:center;flex:none;max-width:320px}.ok{width:76px;height:76px;border-radius:99px;background:#222;color:#fff;display:grid;place-items:center;flex:none}
.flush{padding:0;overflow:hidden;gap:0}.street{background:#ff385c;position:relative;height:300px;display:flex;flex-direction:column;justify-content:flex-end}.street .x{position:absolute;right:16px;top:16px}.scene{display:flex;align-items:flex-end;justify-content:center;position:relative}.say{position:absolute;left:20px;top:-82px;background:#fff;border-radius:14px;padding:10px 16px;display:flex;flex-direction:column}.say b{font-size:20px}.say span{color:#6a6a6a}
.road{height:30px;background:#222 linear-gradient(90deg,#fff 55%,transparent 0) 0 14px/52px 3px repeat-x;flex:none}.flush .body{padding:24px;display:flex;flex-direction:column;gap:18px}
.trio{display:grid;grid-template-columns:repeat(3,1fr);border:1px solid #ddd;border-radius:14px}.trio div{padding:12px 16px;border-left:1px solid #ddd;display:flex;flex-direction:column}.trio div:first-child{border:0}.trio span{color:#6a6a6a}.trio.flat{background:#fff;border:0}
.split{flex-direction:row}.rack{width:540px;background:#f7f7f7;padding:28px;display:flex;flex-direction:column;justify-content:center;gap:18px}.tag{align-self:flex-start;background:#222;color:#fff;font-weight:600;padding:6px 14px;border-radius:99px}.unit{border-left:10px solid #222;border-right:10px solid #222}.deck{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;padding:18px 8px 0;border-bottom:10px solid #222}.deck span{height:96px;display:grid;place-items:center;border-radius:10px 10px 0 0}.deck span.held{background:#fdecf0;box-shadow:inset 0 0 0 2px #ff385c}.split .body{flex:1;position:relative}.split .body>.x{position:absolute;right:20px;top:20px}
.sum{border-top:1px solid #ddd;border-bottom:1px solid #ddd;padding:12px 0;display:flex;flex-direction:column;gap:8px}.sum p{display:flex;justify-content:space-between}.sum .tot{font-size:20px;font-weight:600}
.pair{display:flex;gap:20px;align-items:stretch}.slip{gap:14px}hr{border:0;border-top:2px dashed #ddd}label{display:block;font-weight:600;margin-bottom:6px}.area{border:1px solid #c1c1c1;border-radius:18px;padding:12px 16px;min-height:78px;color:#929292}.area.on{border:2px solid #222}
.sheet{width:100%;background:#fff;border-radius:24px 24px 0 0;padding:28px 120px 32px;display:flex;flex-direction:column;gap:24px}
.steps{list-style:none;display:grid;grid-template-columns:repeat(5,1fr)}.steps li{display:flex;flex-direction:column;align-items:center;gap:4px;position:relative}.steps li+li::before{content:'';position:absolute;top:25px;left:calc(-50% + 40px);width:calc(100% - 80px);height:2px;background:#ddd}.steps li.done+li::before{background:#222}.steps em{width:52px;height:52px;border-radius:99px;border:2px solid #ddd;display:grid;place-items:center;font-style:normal;font-weight:600;color:#6a6a6a}.steps .done em{background:#222;border-color:#222;color:#fff}.steps .now em{background:#ff385c;border-color:#ff385c;color:#fff;box-shadow:0 0 0 7px #fdecf0}.steps span{color:#6a6a6a}
.cols{display:grid;grid-template-columns:1fr 1fr 280px;gap:16px}.cols .box{justify-content:center}.ln{gap:14px}.end2{display:flex;flex-direction:column;justify-content:center;gap:10px}`,
  variants,
};
