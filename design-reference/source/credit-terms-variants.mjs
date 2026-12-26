// Screen 9.4, Credit limit and payment days: a centred window over the shop page (9.3), two insides. Controls
// follow CreditTermsModal.tsx and screens/09-shops.md. Values are Rupali Traders' own (shops-money-data.json).
import { viewA as shopPage, viewB as pickedShopPage, pageCss, who } from './shop-detail-variants.mjs';
import { icon, ic, signFront, truck, sheet } from './shop-kit.mjs';

const behind = shopPage(who.rupali, 4360);
const chips = (list, on) => `<div class="pick">${list.map((c) => `<span class="${c === on ? 'on' : ''}">${c}</span>`).join('')}</div>`;
const input = (label, value, unit, after = false) => `<div class="fl"><label>${label}</label><span>${after ? '' : `<b>${unit}</b>`}<u>${value}</u>${after ? `<b>${unit}</b>` : ''}</span></div>`;
const dayChips = chips(['7 days', '15 days', '30 days'], '15 days');
const limitChips = chips(['0', '5,000', '15,000', '30,000'], '');
const note = 'This counts for new orders. Orders already confirmed do not change.';
const over = 'An order above the limit is still possible, but you have to write a reason.';

const win = (body, foot, { title = 'Credit for Rupali Traders', width = 960 } = {}) => `<div class="dim">${behind}</div><div class="hold"><div class="wn" style="width:${width}px">
<header class="wh"><div><h2>${title}</h2><p>Shirin Sultana, Banani</p></div><span class="x">${icon.x(16)}</span></header>${body}<footer class="wf">${foot}</footer></div></div>`;
const save = '<span class="btn">Cancel</span><span class="btn p">Save credit terms</span>';

/* ---------- version A: days on a calendar beside the limit ---------- */
// Sunday 27 December to Saturday 23 January. Goods arrive today, so day 15 is Monday 11 January.
const calendar = `<div class="cal">${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => `<em>${d}</em>`).join('')}${Array.from({ length: 28 }, (_, i) => {
  const d = i < 5 ? 27 + i : i - 4;
  const kind = i === 0 ? 'now' : i < 15 ? 'in' : i === 15 ? 'last' : '';
  return `<span class="${kind}">${d}${i === 5 ? '<small>Jan</small>' : ''}</span>`;
}).join('')}</div>`;
const formA = win(`<div class="wb" style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
<section class="box"><h3>Pay within 15 days</h3><div class="rw sb" style="align-items:flex-end;gap:8px">${dayChips}<div style="width:118px">${input('Days', '15', 'days', true)}</div></div>
<p class="cs mu">Example: goods delivered today, 27 December.</p>${calendar}
<div class="rw sb cs"><div><p class="f1">Goods arrive</p><p class="mu">27 December</p></div><div style="text-align:center"><p class="f1" style="color:#c01240">Last day to pay</p><p class="mu">Monday 11 January</p></div><div class="r"><p class="f1">Late</p><p class="mu">Shows in red</p></div></div></section>
<section class="box"><h3>Up to BDT 50,000</h3>${input('Credit limit', '50,000', 'BDT')}${limitChips}
<div class="split"><span style="flex:none;width:96px;background:#ff385c;color:#fff">4,360</span><span style="flex:1;background:#fdecf0;color:#c01240">45,640 left</span></div><p class="cs mu">4,360 is owed now.</p>
<p class="say" style="margin-top:auto">${over}</p></section>
<p class="cs mu" style="grid-column:1/-1">${note}</p></div>`, save);

/* ---------- version B: one sentence on top, then the limit and the days as things ---------- */
const bannerB = `<div class="bn"><div class="bnr" style="height:150px;padding:0 28px"><div style="align-self:center"><p class="lb">Rupali Traders can owe up to</p><p class="nr"><b>BDT 50,000</b></p><p class="lb">and has 15 days to pay</p></div>
<div class="art" style="background:#fff;border-radius:14px 14px 0 0;padding:8px 18px 0">${signFront({ name: 'Rupali Traders', w: 172 })}</div></div><div class="road"></div></div>`;
const crates = `<div class="crates">${Array.from({ length: 10 }, (_, i) => `<span><i style="height:${i ? 0 : 87}%"></i></span>`).join('')}</div>`;
const dayRoad = `<div class="droad">${Array.from({ length: 16 }, (_, i) => `<span class="${i === 15 ? 'last' : ''}">${i === 0 ? truck(34, { a: '#ff385c', b: '#222', wheel: '#222' }) : i === 15 ? ic.money(18) : ''}<b>${i}</b></span>`).join('')}</div>`;
const formB = win(`${bannerB}<div class="wb col" style="gap:14px">
<section class="box"><div class="rw sb"><div><h3>Credit limit</h3><p class="cs mu">4,360 owed, 45,640 left. Each box is BDT 5,000.</p></div><div class="rw" style="gap:12px;align-items:flex-end">${limitChips}<div style="width:190px">${input('Limit', '50,000', 'BDT')}</div></div></div>${crates}<p class="cs mu">${over}</p></section>
<section class="box"><div class="rw sb"><div><h3>Days to pay</h3><p class="cs mu">Counted from the day the goods arrive.</p></div><div class="rw" style="gap:12px;align-items:flex-end">${dayChips}<div style="width:120px">${input('Days', '15', 'days', true)}</div></div></div>${dayRoad}</section>
<p class="cs mu">${note}</p></div>`, save);

/* ---------- the result page of both ---------- */
const done = (extraTop, width) => win(`${extraTop}<div class="wb col" style="align-items:center;justify-content:center;gap:16px;min-height:${extraTop ? 424 : 560}px;text-align:center">
${extraTop ? '' : signFront({ name: 'Rupali Traders', sub: 'Banani', w: 240 })}<span class="ok">${icon.tick(30)}</span><h3 style="font-size:22px">Credit terms saved</h3><p class="mu">New orders from Rupali Traders use these.</p>
<div class="rw" style="gap:14px"><div class="res"><p class="cs mu">Credit limit</p><p class="big">BDT 50,000</p></div><div class="res"><p class="cs mu">Time to pay</p><p class="big">15 days</p></div></div></div>`, '<span class="btn p">Done</span>', { width });

const extra = `.dim{position:absolute;inset:0}.dim:after{content:'';position:absolute;inset:0;background:rgba(0,0,0,.45)}
.hold{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.wn{position:relative;background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,.14)}
.wh{display:flex;justify-content:space-between;align-items:center;padding:14px 28px;border-bottom:1px solid #ebebeb}.wh h2{font-size:22px;font-weight:600;letter-spacing:0;margin:0}.wh p{color:#6a6a6a;font-size:13px}
.x{width:32px;height:32px;border-radius:16px;border:1px solid #ddd;display:grid;place-items:center}
.wb{padding:18px 28px}.wf{display:flex;justify-content:flex-end;gap:12px;padding:14px 28px;border-top:1px solid #ebebeb}
.box{border-radius:14px;box-shadow:0 1px 8px rgba(0,0,0,.08);padding:14px 18px;display:flex;flex-direction:column;gap:12px;min-width:0}
.pick{display:flex;gap:6px}.pick span{height:40px;padding:0 13px;border-radius:99px;background:#f7f7f7;display:flex;align-items:center;font-weight:500;white-space:nowrap}.pick span.on{background:#fdecf0;color:#c01240}
.fl{display:flex;flex-direction:column;gap:3px}.fl label{font-size:13px;font-weight:500}.fl>span{height:40px;border:1px solid #c1c1c1;border-radius:99px;display:flex;align-items:center;gap:8px;padding:0 16px}.fl u{text-decoration:none;flex:1}.fl b{font-weight:500;color:#6a6a6a;font-size:13px}
.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}.cal em{font-style:normal;font-size:11px;color:#6a6a6a;text-align:center}.cal span{height:40px;border-radius:8px;background:#f2f2f2;color:#6a6a6a;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:13px;line-height:1.1}.cal small{font-size:10px}
.cal .in{background:#fdecf0;color:#222}.cal .now{background:#fff;color:#222;font-weight:700;box-shadow:0 1px 8px rgba(0,0,0,.18)}.cal .last{background:#ff385c;color:#fff;font-weight:700}
.split{display:flex;gap:4px}.split span{height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-weight:600}
.say{background:#f7f7f7;border-radius:12px;padding:12px 16px;font-size:13px}
.crates{display:grid;grid-template-columns:repeat(10,1fr);gap:8px}.crates span{height:52px;border-radius:8px;background:#fdecf0;display:flex;flex-direction:column;justify-content:flex-end;overflow:hidden}.crates i{display:block;background:#ff385c}
.droad{display:grid;grid-template-columns:repeat(16,1fr)}.droad span{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;height:56px}.droad b{width:100%;height:24px;background:#fdecf0;color:#c01240;display:grid;place-items:center;font-size:12px}.droad span:first-child b{border-radius:8px 0 0 8px}.droad .last{color:#c01240}.droad .last b{background:#ff385c;color:#fff;border-radius:0 8px 8px 0}
.ok{width:60px;height:60px;border-radius:30px;background:#e9f6ed;color:#067647;display:grid;place-items:center}
.res{min-width:180px;border-radius:14px;box-shadow:0 1px 8px rgba(0,0,0,.08);padding:12px 20px}`;

const noteA = 'A: from Change in the Credit card of the shop (9.3), owner and manager only. Chips or typing redraw the calendar and the bar. Cancel closes, and asks first if something changed. Save credit terms shows the saved page.';
const noteB = 'B: same entry. The pink sentence changes as you choose and stays on top; boxes show the limit, the road shows the days. Save credit terms shows the saved page under the same top.';

/* ---------- joined: B's sentence on top, A's calendar, B's ten boxes, over the picked shop page (9.3 B) ---------- */
const limitBoxes = `<div class="crates" style="grid-template-columns:repeat(5,1fr)">${Array.from({ length: 10 }, (_, i) => `<span><i style="height:${i ? 0 : 87}%"></i></span>`).join('')}</div>`;
const formJ = win(`${bannerB}<div class="wb" style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
<section class="box"><h3>Days to pay</h3><div class="rw sb" style="align-items:flex-end;gap:8px">${dayChips}<div style="width:118px">${input('Days', '15', 'days', true)}</div></div>
<p class="cs mu">Example: goods delivered today, 27 December.</p>${calendar}
<div class="rw sb cs"><div><p class="f1">Goods arrive</p><p class="mu">27 December</p></div><div style="text-align:center"><p class="f1" style="color:#c01240">Last day to pay</p><p class="mu">Monday 11 January</p></div><div class="r"><p class="f1">Late</p><p class="mu">Shows in red</p></div></div></section>
<section class="box"><h3>Credit limit</h3>${input('Limit', '50,000', 'BDT')}${limitChips}${limitBoxes}<p class="cs mu">4,360 owed, 45,640 left. Each box is BDT 5,000.</p>
<p class="say" style="margin-top:auto">${over}</p></section>
<p class="cs mu" style="grid-column:1/-1">${note}</p></div>`, save).replace(behind, pickedShopPage(who.rupali, 4360));

export default sheet('credit-terms', '9.4 Credit limit and payment days: version A and version B', 'A: days on a calendar beside the limit. B: one sentence on top, limit as boxes, days as a road. Under each: the saved page.', [
  ['A. Credit window', noteA, formA, extra],
  ['B. Credit window', noteB, formB, extra],
  ['A. Saved', 'A: Done closes the window and the shop page shows the new terms.', done('', 960), extra],
  ['B. Saved', 'B: the same top, then the saved page. Done closes the window.', done(bannerB, 960), extra],
  ['Joined: credit window', 'From Change on the shop page. The sentence on top changes as you choose. Chips or typing redraw the calendar and the boxes. Save credit terms shows the saved page.', formJ, pageCss + extra],
]);
