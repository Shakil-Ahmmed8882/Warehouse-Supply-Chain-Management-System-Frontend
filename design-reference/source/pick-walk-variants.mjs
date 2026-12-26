// 15.3 "Pick an order", two arrangements. Controls follow PickWalk.tsx, ScanField.tsx,
// QuantityStepper.tsx, PickOrderHomeLayout.tsx and the planned "Less is there" drawer (API-15-1).
// The demo data has shelf codes but no rack map, so only the shelf to take from carries a code.
import {
  P, rice, water, total, house, order, shop, icon, pack, mark, shared, css, staffPage, crumb, btn, field,
  stepper, alert, packsOf, carton, boxItems, scanIcon, svg, lessDrawer,
} from './pick-pack-kit.mjs';

const progress = (done) => `<div class="prog"><span class="bar"><i class="${done > 0 ? 'on' : ''}"></i><i class="${done > 1 ? 'on' : ''}"></i></span>${done} of 2 picked</div>`;
const frame = (body, { done = 0, overlay = '' } = {}) => staffPage({ title: shop.name, line: crumb(`${order.soNumber}, ${house}`), actions: progress(done), body, overlay });

/* ---------- version A: in front of the rack ---------- */
const boxes = (n) => Array.from({ length: n }, () => `<span class="crate"><i></i></span>`).join('');
const rackArt = (wrong) => `<div class="rack${wrong ? ' wrong' : ''}">
<div class="lv">${boxes(5)}</div>
<div class="lv here"><span class="chip">${rice.shelf}</span><div class="on-shelf">${Array.from({ length: rice.n }, () => pack(rice.k, 46)).join('')}</div><span class="take">Take ${rice.n}</span></div>
<div class="lv">${boxes(4)}</div>
<div class="lv">${boxes(6)}</div></div>`;

const rackCard = (wrong) => `<section class="card pad rk"><div class="rw sb"><h2 class="t22">Go to shelf ${rice.shelf}</h2><span class="mu">Step 1 of 2 on this walk</span></div>${rackArt(wrong)}</section>`;

const productHead = (l) => `<div class="rw" style="gap:16px">${mark(l.k, 72)}<div style="min-width:0"><h3 style="font-size:24px;font-weight:600">${l.name}</h3><p class="mu">Batch ${l.batch}</p></div></div>`;
const nextCard = `<section class="card pad" style="gap:10px"><h3 class="t16">Then, from shelf ${water.shelf}</h3>
<div class="rw sb soft" style="padding:10px 14px"><div class="rw" style="gap:12px">${mark(water.k, 44)}<div><p class="t16">${water.name}</p><p class="cs mu">Batch ${water.batch}</p></div></div><p class="huge" style="font-size:28px">${water.n}</p></div>
<p class="mu cs">After the last shelf: pack the order.</p></section>`;

const taskA = (wrong) => `<section class="card pad">${productHead(rice)}
<div class="f"><span class="fl">Pieces taken</span>${stepper(rice.n, 76)}</div>
${wrong ? `${alert(`This is not ${rice.name}. It is ${water.name}.`)}
<div class="rw" style="gap:10px;align-items:flex-end">${field('Barcode or product code', '', { ph: rice.barcode, ico: scanIcon(18), style: 'flex:1' })}${btn('Check')}</div>
<div class="rw sb">${btn('Scan with the camera')}${btn('Close the scanner')}</div>` : btn(`${scanIcon(22)}Scan the product`, 'big')}
<div class="foot" style="margin-top:6px">${btn('Less is there', 'big')}${btn(`I have ${rice.n}`, `p big${wrong ? ' off' : ''}`)}</div></section>`;

const bodyA = (wrong) => `<div class="ga">${rackCard(wrong)}<div class="col" style="gap:16px">${taskA(wrong)}${nextCard}</div></div>`;

const doneBanner = (h = 150) => `<div class="bn"><div class="bnr" style="height:${h}px"><div style="padding-bottom:20px"><p class="lb">Everything is picked</p><p class="nr"><b>${total}</b><span>of ${total} pieces</span></p></div><div class="art" style="gap:20px">${carton(boxItems(), { w: 200 })}</div></div><div class="road"></div></div>`;
const pickedCard = (l, size = 30) => `<div class="soft col" style="gap:14px"><div class="rw sb"><div class="rw" style="gap:12px">${mark(l.k, 48)}<div><p class="t16">${l.name}</p><p class="cs mu">From shelf ${l.shelf}, batch ${l.batch}</p></div></div><p class="huge" style="font-size:30px">${l.n}</p></div>${packsOf(l, l.n, size, 12)}<p class="st ok">${icon.tick(16)}All ${l.n} taken</p></div>`;
const finishedA = `<section class="card" style="overflow:hidden">${doneBanner()}<div class="pad"><p class="mu" style="font-size:16px">Put the goods into the box and count them once more.</p><div class="two" style="align-items:stretch">${pickedCard(rice)}${pickedCard(water)}</div><div class="foot" style="padding-top:8px">${btn('Pack the order', 'p big')}</div></div></section>`;

/* ---------- version B: the walk on the left, one big task ---------- */
const stop = (n, state, title, sub, count = '') => `<div class="stop ${state}"><i>${state === 'done' ? icon.tick(16) : n}</i><div style="min-width:0;flex:1"><p class="t16">${title}</p><p class="cs mu">${sub}</p></div>${count ? `<b>${count}</b>` : ''}</div>`;
const walk = (done) => `<section class="card pad walk"><h2 class="t22">The walk</h2>
${stop(1, done ? 'done' : 'now', `Shelf ${rice.shelf}`, rice.name, rice.n)}
${stop(2, done ? 'done' : 'next', `Shelf ${water.shelf}`, water.name, water.n)}
${stop(3, done ? 'now' : 'next', 'Pack the order', `For ${shop.name}`)}
<p class="mu cs" style="margin-top:auto">${done ? 'Both shelves are done.' : 'Press another shelf to take it first.'}</p></section>`;

const taskB = (wrong) => `<section class="card tb${wrong ? ' wrong' : ''}">
<header class="rw sb" style="padding:16px 24px"><div class="rw" style="gap:14px">${mark(rice.k, 56)}<div><h2 class="t22">${rice.name}</h2><p class="mu">Batch ${rice.batch}</p></div></div><span class="mu">Step 1 of 2</span></header>
<div class="bn"><div class="bnr" style="height:196px"><div class="rw" style="gap:28px;align-self:center"><div><p class="lb">${wrong ? 'Wrong product' : 'Go to shelf'}</p><div class="sign">${rice.shelf}</div></div><div><p class="lb">Take</p><p class="nr"><b style="font-size:72px">${rice.n}</b><span>pieces</span></p></div></div>
<div class="art" style="align-self:center"><div style="background:#fff;border-radius:12px;padding:14px">${packsOf(rice, rice.n, 48, 4)}</div></div></div><div class="road"></div></div>
<div class="pad" style="flex:1">${wrong ? alert(`This is not ${rice.name}. It is ${water.name}. Scan the right product to go on.`) : ''}
<div class="two" style="align-items:start"><div class="soft col" style="gap:12px"><div class="rw" style="gap:10px;align-items:flex-end">${field('Barcode or product code', '', { ph: rice.barcode, ico: scanIcon(18), style: 'flex:1', bad: wrong })}${btn('Check')}</div><div class="rw sb">${btn('Scan with the camera')}<span class="mu cs">A hand scanner types here</span></div></div>
<div class="soft col" style="gap:12px"><div class="f"><span class="fl">Pieces taken</span>${stepper(rice.n, 76)}</div></div></div>
<div class="foot" style="margin-top:auto">${btn('Less is there', 'big')}${btn(`I have ${rice.n}`, `p big${wrong ? ' off' : ''}`)}</div></div></section>`;

const doneB = `<section class="card tb">${doneBanner(196)}<div class="pad" style="flex:1"><h2 class="t22">Put the goods into the box and count them once more</h2>
<div class="two">${pickedCard(rice, 20)}${pickedCard(water, 20)}</div><div class="foot" style="margin-top:auto">${btn('Pack the order', 'p big')}</div></div></section>`;

const bodyB = (wrong) => `<div class="gb">${walk(false)}${taskB(wrong)}</div>`;

/* ---------- joined: the walk, the rack, the task ---------- */
const joinedTask = (wrong) => `<section class="card pad jt">${productHead(rice)}
<div class="f"><span class="fl">Pieces taken</span>${stepper(rice.n, 76)}</div>
${wrong ? alert(`This is not ${rice.name}. It is ${water.name}. Scan the right product to go on.`) : ''}
<div class="rw" style="gap:10px;align-items:flex-end">${field('Barcode or product code', '', { ph: rice.barcode, ico: scanIcon(18), style: 'flex:1', bad: wrong })}${btn('Check')}</div>
<div class="rw sb">${btn('Scan with the camera')}<span class="mu cs">A hand scanner types here</span></div>
<div class="foot" style="margin-top:auto">${btn('Less is there', 'big')}${btn(`I have ${rice.n}`, `p big${wrong ? ' off' : ''}`)}</div></section>`;
const joined = (wrong) => `<div class="gj">${walk(false)}${rackCard(wrong)}${joinedTask(wrong)}</div>`;
const noteJ = 'Joined: the walk from B on the left, the rack from A in the middle, the product and the buttons on the right. A shelf in The walk is taken first when pressed. The code box is always open for a hand scanner; Scan with the camera opens the camera; a wrong code turns the rack red and stops I have 8. Less is there opens the side panel. I have 8 saves and moves to the next shelf; after the last one the finished page shows.';

const own = `${css}
.gj{display:grid;grid-template-columns:270px minmax(0,1fr) 420px;gap:16px;flex:1;min-height:0}.gj .jt{gap:16px}
.gj .lv.here{flex:2;flex-wrap:wrap;align-content:center;justify-content:space-between;row-gap:14px}.gj .lv.here .on-shelf{order:3;width:100%;justify-content:center;align-self:center}
.gj .rk h2{white-space:nowrap}.gj .rk .rw.sb>span{display:none}
.ga{display:grid;grid-template-columns:1fr 500px;gap:16px;flex:1;min-height:0;align-items:start}.rk{height:100%}
.rack{flex:1;display:flex;flex-direction:column;border-left:10px solid #e2e2e2;border-right:10px solid #e2e2e2;border-radius:8px 8px 0 0;background:#fff;min-height:0}
.lv{flex:1;display:flex;align-items:flex-end;justify-content:center;gap:14px;border-bottom:10px solid #e2e2e2;background:#fafafa;padding:0 14px}
.lv.here{flex:1.5;background:#fdecf0;border-bottom-color:#ff385c;justify-content:space-between;align-items:center;gap:12px}
.rack.wrong{border-color:#f3a5a5}.rack.wrong .lv{border-bottom-color:#f3a5a5}.rack.wrong .lv.here{background:#fdeaea;border-bottom-color:#e26b6b}
.crate{width:64px;height:52px;background:#ead8c0;border-radius:4px 4px 0 0;display:flex;justify-content:center}.crate i{width:12px;height:100%;background:#f4e9da}
.chip{background:#ff385c;color:#fff;border-radius:8px;padding:6px 12px;font-weight:600;font-size:16px}
.on-shelf{display:flex;align-items:flex-end;gap:2px;align-self:flex-end;padding-bottom:2px}.take{font-size:22px;font-weight:600;color:#c01240;white-space:nowrap}
.gb{display:grid;grid-template-columns:320px 1fr;gap:16px;flex:1;min-height:0}
.walk{gap:10px}.stop{display:flex;align-items:center;gap:12px;border-radius:12px;padding:14px 12px;background:#f7f7f7}.stop.now{background:#fdecf0}.stop>i{width:30px;height:30px;border-radius:15px;background:#fff;display:grid;place-items:center;font-weight:600;font-style:normal;flex:none}.stop.now>i{background:#ff385c;color:#fff}.stop.done>i{background:#067647;color:#fff}.stop.next{color:#444}.stop b{font-size:22px;font-weight:600}
.tb{display:flex;flex-direction:column;overflow:hidden}
.sign{background:#fff;color:#c01240;border-radius:14px;padding:4px 22px;font-size:56px;font-weight:600;line-height:1.25;margin-top:6px;white-space:nowrap}
.tb.wrong .bn{background:#c50000}
`;

const noteA = 'A: from Pick and pack in the sidebar, then an order on Orders to pick, or a pick task. The top link goes back to Orders to pick. Scan the product opens the code box and the camera button; a wrong code turns the rack red and stops I have 8. Less is there opens the side panel. I have 8 saves and moves to shelf C-03; after the last shelf, Pack the order opens the packing page.';
const noteB = 'B: same entry. A shelf in The walk is taken first when pressed. The code box is always open for a hand scanner; Scan with the camera opens the camera. Less is there opens the side panel. I have 8 saves and moves to the next shelf; Pack the order opens the packing page.';

export default {
  ...shared,
  section: 'pick-walk',
  title: '15.3 Pick an order: version A and version B',
  note: 'A: the rack from the front. B: the walk on the left and one big task. Four frames each. Staff: Rana Hossain, order SO-6.',
  variants: [
    { name: 'A. In front of the rack: doing', note: noteA, css: own, html: frame(bodyA(false)) },
    { name: 'A. A wrong product was scanned', note: noteA, css: own, html: frame(bodyA(true)) },
    { name: 'A. Less is there (needs a new backend call)', note: noteA, css: own, html: frame(bodyA(false), { overlay: lessDrawer }) },
    { name: 'A. Finished: everything is picked', note: noteA, css: own, html: frame(finishedA, { done: 2 }) },
    { name: 'B. The walk and one big task: doing', note: noteB, css: own, html: frame(bodyB(false)) },
    { name: 'B. A wrong product was scanned', note: noteB, css: own, html: frame(bodyB(true)) },
    { name: 'B. Less is there (needs a new backend call)', note: noteB, css: own, html: frame(bodyB(false), { overlay: lessDrawer }) },
    { name: 'B. Finished: everything is picked', note: noteB, css: own, html: frame(`<div class="gb">${walk(true)}${doneB}</div>`, { done: 2 }) },
    { name: 'Joined: doing', note: noteJ, css: own, html: frame(joined(false)) },
    { name: 'Joined: a wrong product was scanned', note: noteJ, css: own, html: frame(joined(true)) },
    { name: 'Joined: Less is there (needs a new backend call)', note: noteJ, css: own, html: frame(joined(false), { overlay: lessDrawer }) },
  ],
};
