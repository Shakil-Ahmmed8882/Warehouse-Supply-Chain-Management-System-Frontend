// Approve PO-4 from the dashboard: eight ways the window can look. Words and choices follow
// DecisionView.tsx (Approve, or Send back to Nadia with a reason); figures are PO-4 from flow-data.json.
import fs from 'node:fs';
import { truck, pack, tile, P } from './app-dash-kit.mjs';

const shot = `data:image/png;base64,${fs.readFileSync(new URL('../assets/dashboard-now.png', import.meta.url)).toString('base64')}`;
Object.assign(P.soap, { c: '#e8640c', s: '#ffecdd' }); // the orange bar the dashboard shows

const svg = (d, s = 20, w = 2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const check = (s = 18) => svg('M5 12.5l4.5 4.5L19 7.5', s, 2.6);
const back = (s = 18) => svg('M9 14L4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11', s);
const phone = (s = 18) => svg('M5 4h4l1.5 5-2.5 1.5a12 12 0 0 0 5.5 5.5L15 13.5l5 1.5v4a1.5 1.5 0 0 1-1.5 1.5A15 15 0 0 1 3.5 5.5 1.5 1.5 0 0 1 5 4z', s);
const x = `<span class="x">${svg('M6 6l12 12M18 6L6 18', 18)}</span>`;

const approve = (cls = '') => `<span class="btn p ${cls}">${check()}Approve PO-4</span>`;
const sendBack = (cls = '') => `<span class="btn ${cls}">${back()}Send back to Nadia</span>`;
const waiting = '<span class="tag">Waiting for approval</span>';
const head = (title = 'Approve PO-4', sub = 'Meghna Home Care') => `<header class="hd"><div><h2>${title}</h2><p class="mu">${sub}</p></div>${x}</header>`;
const rows = (list) => `<dl>${list.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const facts = [['Deliver to', 'Dhaka Main (DHK)'], ['Wanted by', 'Thu 31 Dec'], ['Made by', 'Nadia Rahman, 26 Dec']];
const product = (size = 56) => `<div class="pr">${tile('soap', size)}<span class="grow"><b>Dish soap 500 ml</b><span class="mu">1,200 pieces at BDT 70</span></span><strong>BDT 84,000</strong></div>`;

// Dhaka Main with its shelves; full = how many of the six places hold soap.
const house = (w, full = 0) => {
  const places = Array.from({ length: 6 }, (_, i) => {
    const px = 40 + (i % 3) * 42;
    const py = 56 + Math.floor(i / 3) * 40;
    return `<rect x="${px}" y="${py}" width="36" height="32" rx="4" fill="#fff"/>${i < full ? `<g transform="translate(${px + 3} ${py + 1})">${pack('soap', 30)}</g>` : `<rect x="${px + 7}" y="${py + 10}" width="22" height="14" rx="3" fill="none" stroke="#c1c1c1" stroke-width="1.5" stroke-dasharray="3 3"/>`}`;
  }).join('');
  return `<svg width="${w}" height="${(w * 144) / 200}" viewBox="0 0 200 144"><path d="M8 46L100 6l92 40v10H8z" fill="#222"/><rect x="20" y="46" width="160" height="96" fill="#222"/>${places}<rect x="0" y="140" width="200" height="4" rx="2" fill="#222"/></svg>`;
};
const slip = (w) => `<svg width="${w}" height="${w}" viewBox="0 0 120 120"><path d="M24 8h56l22 22v82H24z" fill="#222"/><path d="M80 8v22h22z" fill="#929292"/><g fill="#fff"><rect x="38" y="46" width="50" height="7" rx="3"/><rect x="38" y="64" width="50" height="7" rx="3"/><rect x="38" y="82" width="30" height="7" rx="3"/></g></svg>`;
const packs = (n, size) => Array.from({ length: n }, () => pack('soap', size)).join('');

const base = `body{font-family:Roboto,sans-serif;color:#222;font-size:14px;line-height:1.45;background:url(${shot}) center top/cover}svg{display:block;flex:none}
.dim{position:absolute;inset:0;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;gap:24px}
.m{background:#fff;border-radius:20px;box-shadow:0 24px 60px rgba(0,0,0,.28);overflow:hidden;position:relative}
.hd{display:flex;justify-content:space-between;align-items:flex-start;gap:16px}h2{font-size:22px;font-weight:600;line-height:1.3}h3{font-size:16px;font-weight:600}
.x{width:36px;height:36px;border-radius:99px;border:1px solid #ddd;background:#fff;display:grid;place-items:center;flex:none;color:#222}.mu{color:#6a6a6a;display:block}.grow{flex:1;min-width:0}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:44px;padding:0 22px;border-radius:99px;font-weight:600;border:1px solid #c1c1c1;background:#fff;white-space:nowrap}.btn.p{background:#ff385c;border-color:#ff385c;color:#fff}.w{width:100%}
.tag{display:inline-block;padding:4px 11px;border-radius:99px;background:#fdecf0;color:#c01240;font-size:13px;font-weight:600;white-space:nowrap}
.pnl{border:1px solid #ddd;border-radius:14px;padding:16px 18px;background:#fff}
dl>div{display:flex;justify-content:space-between;gap:16px;padding:9px 0;border-top:1px solid #ebebeb}dl>div:first-child{border-top:0}dt{color:#6a6a6a}dd{font-weight:600;text-align:right}
.tl{border-radius:12px;display:grid;place-items:center;flex:none}.pr{display:flex;align-items:center;gap:14px}.pr b{display:block;font-weight:600;font-size:16px}.pr strong{font-size:20px;font-weight:600;white-space:nowrap}
.big{font-size:40px;font-weight:600;line-height:1.15;letter-spacing:-.02em}.row{display:flex;align-items:center;gap:12px}
.ch{border:1px solid #ddd;border-radius:14px;padding:14px 16px;display:flex;gap:12px;align-items:center}.ch.on{border:2px solid #222;padding:13px 15px}.ch b{display:block;font-weight:600;font-size:15px}
.rd{width:20px;height:20px;border-radius:99px;border:2px solid #c1c1c1;flex:none}.ch.on .rd{border:6px solid #222}
.in{border:2px solid #222;border-radius:14px;padding:12px 14px;height:72px;color:#222}.chips{display:flex;gap:8px;flex-wrap:wrap}.chips span{height:36px;padding:0 14px;border:1px solid #ddd;border-radius:99px;display:flex;align-items:center}.chips span.on{background:#222;border-color:#222;color:#fff}`;

const choice = (on, title, text) => `<div class="ch ${on ? 'on' : ''}"><span class="rd"></span><span><b>${title}</b><span class="mu">${text}</span></span></div>`;

const variants = [
  {
    name: 'Short window in the middle: pick an answer, one button',
    html: `<div class="dim"><div class="m" style="width:540px;padding:28px;display:flex;flex-direction:column;gap:18px">${head('PO-4', 'Waiting for your approval')}
      <div class="pnl">${product()}</div>
      <div class="pnl" style="padding:6px 18px">${rows([['Supplier', 'Meghna Home Care'], ...facts])}</div>
      ${choice(true, 'Approve', 'The order moves on to Meghna Home Care')}${choice(false, 'Send back to Nadia', 'It becomes a draft again')}
      ${approve('w')}</div></div>`,
  },
  {
    name: 'Side drawer: the whole order, answers stay at the bottom',
    html: `<div class="dim" style="justify-content:flex-end"><div class="m dr"><div class="top">${head('PO-4', 'Meghna Home Care')}<div style="margin-top:10px">${waiting}</div></div>
      <div class="bd">
        <div class="pnl" style="text-align:center;padding:22px"><div class="row" style="justify-content:center;gap:4px">${packs(6, 52)}</div><p class="big" style="margin-top:10px">BDT 84,000</p><p class="mu">1,200 dish soap 500 ml at BDT 70. None left in stock.</p></div>
        <div class="pnl" style="padding:6px 18px">${rows([...facts, ['Note', 'None']])}</div>
        <div class="pnl"><h3 style="margin-bottom:12px">History</h3>
          <div class="hs"><i></i><span><b>Nadia Rahman made the order</b><span class="mu">26 Dec, 8:17 pm</span></span></div>
          <div class="hs"><i></i><span><b>Sent for approval</b><span class="mu">26 Dec, 8:17 pm</span></span></div>
          <div class="hs now"><i></i><span><b>You decide</b></span></div></div>
      </div><footer>${sendBack()}${approve()}</footer></div></div>`,
    css: `.dr{width:520px;height:900px;border-radius:20px 0 0 20px;display:flex;flex-direction:column}.top{padding:24px 28px 16px;border-bottom:1px solid #ebebeb}.bd{flex:1;padding:18px 28px;display:flex;flex-direction:column;gap:14px;background:#f7f7f7}
      footer{display:flex;gap:12px;padding:18px 28px;border-top:1px solid #ddd}footer .btn{flex:1}.hs{display:flex;gap:12px;padding-bottom:10px}.hs i{width:12px;height:12px;border-radius:99px;background:#222;margin-top:5px;flex:none}.hs.now{padding:0}.hs.now i{background:#fff;border:3px solid #ff385c}.hs b{font-weight:600;display:block}`,
  },
  {
    name: 'Two steps in one window: decide, then the result page',
    html: `<div class="dim"><div class="m c">${head()}<p class="step">Step 1: your answer</p>
        <div class="pnl" style="text-align:center">${`<div class="row" style="justify-content:center">${tile('soap', 92)}</div>`}<p class="big" style="margin-top:12px">BDT 84,000</p><p class="mu">1,200 dish soap 500 ml</p></div>
        <div class="pnl" style="padding:6px 18px">${rows(facts)}</div><div style="margin-top:auto;display:flex;flex-direction:column;gap:10px">${approve('w')}${sendBack('w')}</div></div>
      <span class="go">${svg('M5 12h14M13 6l6 6-6 6', 26, 2.4)}</span>
      <div class="m c" style="text-align:center"><div style="display:flex;justify-content:flex-end">${x}</div>
        <span class="ok">${check(44)}</span><h2>PO-4 is approved</h2><p class="mu">BDT 84,000 to Meghna Home Care</p>
        <div class="pnl" style="margin-top:8px;text-align:left"><h3>Now ask Meghna Home Care</h3><p class="mu">They do not use the portal. Call them and write their answer down.</p><p class="row" style="margin-top:12px;font-weight:600">${phone()}01800001006</p></div>
        <div style="margin-top:auto;display:flex;flex-direction:column;gap:10px"><span class="btn p w">Record the supplier's answer</span><span class="btn w">Back to dashboard</span></div></div></div>`,
    css: `.c{width:460px;height:640px;padding:28px;display:flex;flex-direction:column;gap:14px}.step{font-weight:600;color:#c01240;margin-top:-8px}.go{width:52px;height:52px;border-radius:99px;background:#fff;display:grid;place-items:center;flex:none}
      .ok{width:96px;height:96px;border-radius:99px;background:#222;color:#fff;display:grid;place-items:center;margin:18px auto 4px}`,
  },
  {
    name: 'Picture first: the truck brings 1,200 soap to Dhaka Main',
    html: `<div class="dim"><div class="m" style="width:760px"><div class="art"><span style="position:absolute;right:20px;top:20px">${x}</span>
        <p class="t">Approve PO-4</p><p class="big">BDT 84,000</p><p>1,200 dish soap 500 ml from Meghna Home Care</p>
        <div class="load">${packs(6, 34)}</div><div class="tr">${truck(190, { a: '#222', b: '#fff', wheel: '#fff' })}</div><div class="wh">${house(190, 0)}</div><div class="road"></div></div>
      <div style="padding:22px 28px;display:flex;flex-direction:column;gap:18px">
        <div class="three"><div class="pnl"><span class="mu">In stock now</span><b style="color:#c01240">None left</b></div><div class="pnl"><span class="mu">Wanted by</span><b>Thu 31 Dec</b></div><div class="pnl"><span class="mu">Made by</span><b>Nadia Rahman</b></div></div>
        <div class="row" style="justify-content:flex-end">${sendBack()}${approve()}</div></div></div></div>`,
    css: `.art{height:360px;background:#ff385c;color:#fff;padding:26px 28px;position:relative}.art .t{font-size:22px;font-weight:600}.art .big{margin-top:6px}.road{position:absolute;left:0;right:0;bottom:0;height:28px;background:#222}.road::after{content:'';position:absolute;left:14px;right:0;top:12px;height:4px;background:repeating-linear-gradient(90deg,#fff 0 28px,transparent 28px 56px)}
      .tr{position:absolute;left:150px;bottom:14px;z-index:1}.load{position:absolute;left:172px;bottom:128px;display:flex;background:#fff;border-radius:10px;padding:3px 6px}.wh{position:absolute;right:56px;bottom:28px}.three{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.three b{display:block;font-size:20px;font-weight:600}`,
  },
  {
    name: 'Two halves: the order on the left, sending it back on the right',
    html: `<div class="dim"><div class="m" style="width:900px;display:grid;grid-template-columns:390px 1fr">
      <div class="left">${waiting}<div class="pic">${packs(9, 76)}</div><div class="pnl"><b style="font-size:16px;font-weight:600">Dish soap 500 ml</b><span class="mu">SOAP-01, 1,200 pieces at BDT 70</span><p class="big" style="margin-top:8px">BDT 84,000</p></div>
        <div class="pnl" style="padding:6px 18px">${rows([['Supplier', 'Meghna Home Care'], ...facts])}</div></div>
      <div style="padding:28px;display:flex;flex-direction:column;gap:14px">${head('Your decision', 'PO-4')}
        ${choice(false, 'Approve', 'The order moves on to Meghna Home Care')}${choice(true, 'Send back to Nadia', 'It becomes a draft again')}
        <p style="font-weight:600;margin-top:6px">Tell Nadia why</p><div class="in">Too many</div><div class="chips"><span class="on">Too many</span><span>Wrong price</span><span>Other supplier</span></div>
        <div style="margin-top:auto"><span class="btn p w">${back()}Send back to Nadia</span></div></div></div></div>`,
    css: `.left{background:#f7f7f7;border-right:1px solid #ddd;padding:28px;display:flex;flex-direction:column;gap:14px}.left .tag{align-self:flex-start}.pic{display:grid;grid-template-columns:repeat(3,76px);justify-content:center;gap:4px 14px;background:#ffecdd;border-radius:14px;padding:12px}`,
  },
  {
    name: 'Shelf before and after: what approving changes',
    html: `<div class="dim"><div class="m" style="width:780px;padding:28px;display:flex;flex-direction:column;gap:18px">${head('Buy 1,200 dish soap?', 'PO-4 from Meghna Home Care')}
      <div class="cmp"><div class="pnl side">${house(230, 0)}<span class="mu">Dhaka Main today</span><p class="big" style="color:#c01240">None left</p></div>
        <span class="ar">${svg('M5 12h14M13 6l6 6-6 6', 24, 2.4)}</span>
        <div class="pnl side">${house(230, 6)}<span class="mu">Wanted by Thu 31 Dec</span><p class="big">1,200 coming</p></div></div>
      <div class="pnl">${product()}</div>
      <div class="row"><span class="mu grow">Made by Nadia Rahman on 26 Dec</span>${sendBack()}${approve()}</div></div></div>`,
    css: `.cmp{display:flex;align-items:center;gap:14px}.side{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;padding:22px}.side svg{margin-bottom:8px}.ar{width:48px;height:48px;border-radius:99px;background:#222;color:#fff;display:grid;place-items:center;flex:none}`,
  },
  {
    name: 'Sheet from the bottom: the road of the order, you are at step 2',
    html: `<div class="dim" style="align-items:flex-end"><div class="m sh">${head('Approve PO-4', '1,200 dish soap 500 ml from Meghna Home Care, BDT 84,000')}
      <div class="path">
        <div class="st">${slip(96)}<b>Nadia made it</b><span class="mu">26 Dec</span></div><i class="ln done"></i>
        <div class="st"><span class="you">${tile('soap', 76)}</span><b style="color:#c01240">You approve</b><span class="mu">Now</span></div><i class="ln"></i>
        <div class="st">${truck(150, { b: '#222' })}<b>Supplier answers</b><span class="mu">By phone</span></div><i class="ln"></i>
        <div class="st">${house(122, 6)}<b>Goods reach Dhaka Main</b><span class="mu">Wanted by Thu 31 Dec</span></div></div>
      <div class="row" style="border-top:1px solid #ebebeb;padding-top:18px"><span class="grow mu">Sending it back makes it a draft for Nadia again.</span>${sendBack()}${approve()}</div></div></div>`,
    css: `.sh{width:1120px;border-radius:24px 24px 0 0;padding:28px 32px;display:flex;flex-direction:column;gap:22px}.path{display:flex;align-items:flex-start}.st{width:190px;display:flex;flex-direction:column;align-items:center;text-align:center;flex:none}.st>svg,.you{height:96px;margin-bottom:12px}.st>svg{width:auto}.you{display:flex;align-items:center}.you .tl{outline:4px solid #ff385c;outline-offset:3px}.st b{font-size:16px;font-weight:600}
      .ln{flex:1;height:4px;border-radius:4px;background:#ddd;margin-top:46px}.ln.done{background:#222}`,
  },
  {
    name: 'Paper order: read it like a slip, then stamp it',
    html: `<div class="dim" style="flex-direction:column;gap:18px"><div class="paper"><span style="position:absolute;right:22px;top:22px">${x}</span>
        <div class="row">${truck(68, { b: '#222' })}<span><b style="font-size:16px;font-weight:600">City Traders</b><span class="mu">Purchase order PO-4</span></span></div>
        <div class="to"><div><span class="mu">To</span><b>Meghna Home Care</b><span class="mu">01800001006</span></div><div><span class="mu">Deliver to</span><b>Dhaka Main (DHK)</b><span class="mu">by Thu 31 Dec</span></div></div>
        <table><tr><th>Product</th><th>Pieces</th><th>Price</th><th>Total</th></tr><tr><td><span class="row">${tile('soap', 44)}<b>Dish soap 500 ml</b></span></td><td>1,200</td><td>BDT 70</td><td>BDT 84,000</td></tr></table>
        <div class="row" style="justify-content:flex-end;gap:20px"><span class="mu">Total</span><span class="big">BDT 84,000</span></div>
        <div class="row" style="justify-content:space-between;margin-top:14px"><span><b style="font-weight:600;display:block">Nadia Rahman</b><span class="mu">Made it on 26 Dec</span></span><span class="stamp">Waiting for you</span></div></div>
      <div class="row">${sendBack()}${approve()}</div></div>`,
    css: `.paper{width:640px;background:#fff;border-radius:8px;padding:32px 36px;position:relative;display:flex;flex-direction:column;gap:20px;box-shadow:0 24px 60px rgba(0,0,0,.28)}.to{display:grid;grid-template-columns:1fr 1fr;gap:12px}.to>div{border:1px solid #ddd;border-radius:14px;padding:14px 16px}.to b{display:block;font-size:16px;font-weight:600}
      table{width:100%;border-collapse:collapse}th{text-align:right;color:#6a6a6a;font-weight:400;padding-bottom:8px;border-bottom:2px solid #222}td{text-align:right;padding:12px 0;border-bottom:1px solid #ddd}th:first-child,td:first-child{text-align:left}td b{font-weight:600}
      .stamp{border:3px solid #ff385c;color:#c01240;border-radius:10px;padding:8px 16px;font-size:20px;font-weight:600;transform:rotate(-7deg)}`,
  },
];

export default {
  section: 'approve-purchase',
  title: 'Approve PO-4: eight variations',
  note: 'Opens from "Approve" in Waiting for you. Two real answers: Approve, or Send back to Nadia (with a reason). Closing the window changes nothing.',
  frame: { width: 1440, height: 900 },
  cols: 2,
  accent: '#ff385c',
  fonts: 'https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600;700&display=swap',
  base,
  variants,
};
