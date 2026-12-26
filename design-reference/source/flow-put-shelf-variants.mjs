// "Put goods on a shelf" (screen 11.6), two versions: the panel over the list, and one other state of it.
// Fields and actions follow PutAwayDrawer.tsx. It stays a drawer (the owner's instruction for 11.6).
import {
  boxIcon, css, drawer, expiry, field, gridIcon, icon, mark, minusIcon, pageA, pageB, rackDraw, roadLine,
  scanIcon, shared, stack, tasks,
} from './flow-waiting-shelf-variants.mjs';

const [flour, rice] = tasks;
const title = `Put ${flour.n} ${flour.name} away`;
const line = `Batch ${flour.batch}, until ${expiry}`;
const where = 'Zone A, rack A, level 1';

// Rack A with what lies on it. A-01 holds 50 flour, A-04 holds 108 rice.
const rows = (state) => [
  { code: 'A-04', note: state === 'wrong' ? 'You scanned this one' : '108 pieces', tone: state === 'wrong' ? 'no' : '', items: Array(5).fill('rice') },
  { code: 'A-03', note: 'Empty', items: [] },
  { code: 'A-02', note: 'Empty', items: [] },
  state === 'done'
    ? { code: 'A-01', note: '148 pieces', tone: 'go', items: Array(9).fill('flour') }
    : { code: 'A-01', note: 'Take it here, 50 now', tone: 'go', items: ['flour', 'flour', 'flour', 'flour-in', 'flour-in', 'flour-in'] },
];
const onWhite = (inner, style = '') => `<div style="background:#fff;border-radius:10px 10px 0 0;padding:10px 12px 0;${style}">${inner}</div>`;

const step = ({ ic, name, state, result = '', body = '' }) => {
  const dot = state === 'done' ? '#067647' : state === 'now' ? '#ff385c' : '#f2f2f2';
  return `<section class="cd" style="padding:12px 14px;gap:10px;${state === 'now' ? 'background:#fdecf0' : ''}">
<div class="rw" style="gap:12px"><span style="width:34px;height:34px;border-radius:99px;flex:none;display:grid;place-items:center;background:${dot};color:${state === 'later' ? '#6a6a6a' : '#fff'}">${state === 'done' ? icon.tick(18) : ic(18)}</span>
<div style="flex:1;min-width:0"><p style="font-weight:600">${name}</p>${result ? `<p class="cs" style="color:#067647">${result}</p>` : ''}</div>${state === 'done' ? '<span style="font-weight:600;font-size:13px">Again</span>' : ''}</div>${body}</section>`;
};
const stepper = `<div><p style="font-weight:500;margin-bottom:6px">Of ${flour.n} pieces</p><div class="rw" style="gap:8px"><span class="b" style="width:44px;padding:0">${minusIcon(18)}</span><span class="b num" style="flex:1;font-size:18px">${flour.n}</span><span class="b" style="width:44px;padding:0;color:#c1c1c1">${icon.plus(18)}</span></div></div>`;
const scanned = step({ ic: scanIcon, name: 'Scan the product', state: 'done', result: `${flour.name}, ${flour.sku}` });
const ready = `${scanned}${step({ ic: gridIcon, name: 'Scan the shelf', state: 'done', result: 'A-01 is the right one' })}${step({ ic: boxIcon, name: 'Say how many', state: 'now', body: stepper })}`;
const hint = '<p class="cs mu">Shops can buy it as soon as it is on the shelf.</p>';
const foot = (off = false) => `<span class="b">Later</span><span class="b p" style="${off ? 'opacity:.4' : ''}">Put ${flour.n} on A-01</span>`;

/* A: one narrow panel, the rack in the banner */
const panelA = drawer({
  width: 500,
  title,
  line,
  top: `<div style="background:#ff385c;color:#fff;flex:none"><div style="height:218px;display:flex;align-items:flex-end;justify-content:space-between;padding:0 28px">
<div style="padding-bottom:22px"><p class="lb">Take it to</p><p style="font-size:54px;font-weight:600;line-height:1.1">A-01</p><p>${where}</p></div>
${onWhite(rackDraw(rows(), { width: 214, height: 28, size: 22, gap: 3 }))}</div>${roadLine}</div>`,
  body: `<div class="rw sb"><p><span class="mu">On this shelf now</span> <b>50 pieces</b></p><span class="b" style="height:36px">Another shelf</span></div>${ready}${hint}`,
  foot: foot(),
});

/* A done: the result in the same panel */
const doneA = drawer({
  width: 500,
  title: 'On the shelf',
  line: `${flour.name}, batch ${flour.batch}, until ${expiry}`,
  top: `<div style="background:#ff385c;color:#fff;flex:none"><div style="height:262px;display:flex;align-items:flex-end;justify-content:space-between;padding:0 28px">
<div style="padding-bottom:26px"><p class="lb">Put on A-01</p><p class="nr"><b>${flour.n}</b><span>pieces</span></p></div>
${onWhite(rackDraw(rows('done'), { width: 250, height: 36, size: 23, gap: 1 }))}</div>${roadLine}</div>`,
  body: `<section class="cd" style="margin-top:8px;flex-direction:row;align-items:center;gap:16px;padding:20px"><span style="width:48px;height:48px;border-radius:99px;flex:none;display:grid;place-items:center;background:#067647;color:#fff">${icon.tick(24)}</span><div><p style="font-size:20px;font-weight:600">${flour.n} pieces are on A-01</p><p class="mu">Shops can buy them now.</p></div></section>
<section class="cd" style="padding:20px;gap:14px"><p style="font-weight:600">Still in the receiving area</p><div class="rw sb"><div class="rw" style="gap:12px">${mark(rice.k, 44)}<div><p style="font-weight:600">${rice.name}</p><p class="cs mu">Batch ${rice.batch}, shelf ${rice.shelf}</p></div></div><p><b class="num" style="font-size:20px">${rice.n}</b> <span class="mu">pieces</span></p></div></section>`,
  foot: '<span class="b p">Close</span>',
});

/* B: a wide panel, the rack on the left, the steps on the right */
const bannerB = `<div style="background:#ff385c;color:#fff;flex:none"><div style="height:156px;display:flex;align-items:flex-end;justify-content:space-between;padding:0 28px">
<div style="padding-bottom:18px"><p class="lb">Take it to</p><p class="nr"><b style="font-size:54px">A-01</b><span>${where}</span></p></div>
<div class="rw" style="gap:18px;align-items:flex-end">${onWhite(stack(flour.k, [3, 4, 5], 30), 'border-radius:10px;padding:12px 14px 6px;margin-bottom:8px')}<div style="margin-bottom:52px">${icon.arrow(34)}</div>${onWhite(rackDraw([{ code: 'A-01', items: Array(5).fill('flour-in') }], { width: 190, height: 44, size: 29 }), 'margin-bottom:0')}</div></div>${roadLine}</div>`;

const rackCard = (state) => `<section class="cd" style="padding:16px;gap:14px"><div class="rw sb"><div><p style="font-weight:600">Rack A</p><p class="cs mu">Dhaka Main, Zone A</p></div><span class="b" style="height:36px">Another shelf</span></div>
<div style="flex:1;display:flex;align-items:center;justify-content:center">${rackDraw(rows(state), { width: 342, height: 62, size: 36, gap: 6 })}</div>
<div class="rw sb" style="border-top:1px solid #ddd;padding-top:12px"><span class="mu">On shelf A-01 now</span><b>50 pieces</b></div></section>`;

const wide = (state, steps, off) => drawer({
  width: 860,
  title,
  line,
  top: bannerB,
  body: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;flex:1;min-height:0">${rackCard(state)}<div style="display:flex;flex-direction:column;gap:12px;min-width:0">${steps}${hint}</div></div>`,
  foot: foot(off),
});

const wrongSteps = `${scanned}${step({
  ic: gridIcon,
  name: 'Scan the shelf',
  state: 'now',
  body: `${field('Shelf code', 'A-01', 'That is A-04. Take it to A-01.')}<span class="b" style="align-self:flex-start;height:40px">${scanIcon(18)}Scan with the camera</span>`,
})}${step({ ic: boxIcon, name: 'Say how many', state: 'later' })}`;

export default {
  ...shared,
  section: 'flow-put-shelf',
  base: css,
  title: 'Put goods on a shelf',
  note: 'Comes from Put away on a card, or Scan a product / Goes to: Another shelf lists the shelves in the same panel, Later or close returns to the list, Put 98 on A-01 saves and shops can buy the pieces.',
  variants: [
    { name: 'A. Narrow panel, rack in the banner', html: pageA(panelA) },
    { name: 'A done: saved, what still waits', html: pageA(doneA) },
    { name: 'B. Wide panel, rack beside the steps', html: pageB(wide('', ready, false)) },
    { name: 'B wrong shelf: the rack shows it', html: pageB(wide('wrong', wrongSteps, true)) },
  ],
};
