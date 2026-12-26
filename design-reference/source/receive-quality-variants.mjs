// Step 2 of receiving PO-7, "Check the quality". Fields and words follow
// src/modules/company/receiving/sections/count/QualityStep.tsx. The 2 torn flour packs are an example.
import {
  allClear, another, expiry, goods, house, icon, mixed, mixedTorn, name, ok, order, pack, packsBox, pallet,
  quality, rack, reasonField, shared, squares, tap, torn, truckBox, warn, whiteTruck,
} from './receive-window-kit.mjs';

const { rice, flour } = goods;
const sub = (g) => `Batch ${g.batch}`;
const counts = (good, bad) => `<div class="two" style="gap:12px">
<div style="border:1px solid #ddd;border-radius:14px;padding:10px 16px"><p class="num" style="font-size:32px;font-weight:600;line-height:1.2">${good}</p><p class="mu">good</p></div>
<div style="border:1px solid ${bad ? '#c50000' : '#ddd'};border-radius:14px;padding:10px 16px" class="${bad ? 'red' : ''}"><p class="num" style="font-size:32px;font-weight:600;line-height:1.2">${bad}</p><p class="${bad ? '' : 'mu'}">damaged</p></div></div>`;
const result = (good, bad) => (bad ? warn(`${good} good and ${bad} damaged`) : ok(`${good} good and ${bad} damaged`));

/* 1: the same two cards as the count, both products together */
const card1 = (g, marked, per, extra) => `<section class="cd"><div class="rw sb">${name(g.k, sub(g))}${allClear}</div>
<div style="min-height:154px;border-bottom:1px solid #222;padding-bottom:8px;display:flex;flex-direction:column;justify-content:flex-end">${squares(g.k, g.n, marked, per, 4)}</div>
${result(g.n - marked.length, marked.length)}<div style="min-height:70px;display:flex;flex-direction:column;justify-content:flex-end">${extra}</div>${another}</section>`;
const v1 = quality({
  big: 138, of: 140, art: truckBox(mixedTorn),
  body: `<p class="mu">${tap}</p><div class="two">${card1(rice, [], 12, '')}${card1(flour, torn, 18, reasonField())}</div>`,
  bodyStyle: 'padding-top:16px;padding-bottom:16px;gap:12px',
});

/* 2: one product, its pieces across the whole window */
const sackRow = `<div class="rw" style="gap:8px;align-items:flex-end;margin-bottom:6px">${Array.from({ length: 6 }, () => `<span style="background:#fff;border-radius:8px;padding:4px">${pack('flour', 52)}</span>`).join('')}${Array.from({ length: 2 }, () => `<span style="position:relative;background:#222;border-radius:8px;padding:4px;transform:rotate(9deg)">${pack('flour', 52)}<b style="position:absolute;right:-7px;top:-7px;width:22px;height:22px;border-radius:99px;background:#fff;color:#c50000;display:grid;place-items:center">${icon.x(14)}</b></span>`).join('')}</div>`;
const v2 = quality({
  count: '2 of 2', big: 98, of: 100, art: sackRow,
  body: `<section class="cd" style="gap:14px"><div class="rw sb">${name('flour', sub(flour))}<div class="rw" style="gap:16px"><p class="mu">${tap}</p>${allClear}</div></div>
${squares('flour', 100, torn, 25, 5)}
<div style="border-top:1px solid #ebebeb;padding-top:12px" class="two">${reasonField()}<div class="col" style="justify-content:flex-end;align-items:flex-end;gap:8px;padding-bottom:12px">${result(98, 2)}<p class="cs mu">Damaged pieces go to quarantine.</p></div></div></section>${another}`,
});

/* 3: two cards, pieces on the left, what you found on the right (all good) */
const v3 = quality({
  count: '1 of 2', big: 40, of: 40, next: 'Next product',
  art: `<div class="rw" style="gap:16px;align-items:flex-end">${whiteTruck()}<div style="margin-bottom:4px">${packsBox(mixed.slice(0, 5).concat(mixed.slice(0, 5)))}</div></div>`,
  body: `<div class="two" style="flex:1"><section class="cd"><p class="mu">${tap}</p>${squares('rice', 40, [], 8, 8)}</section>
<section class="cd">${name('rice', sub(rice))}${counts(40, 0)}${allClear}${ok('All 40 pieces are good')}<div style="margin-top:auto;border-top:1px solid #ebebeb;padding-top:12px">${another}</div></section></div>`,
});

/* 4: counted in tens */
const block = (i) => {
  const from = i * 10;
  const bad = torn.filter((t) => t >= from && t < from + 10);
  return `<div style="border:1px solid ${bad.length ? '#c50000' : '#ddd'};border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:8px">
<div class="rw sb cs"><span class="mu num">${from + 1} to ${from + 10}</span>${bad.length ? `<b class="red" style="font-weight:600">${bad.length} damaged</b>` : `<span style="color:#067647">${icon.tick(14)}</span>`}</div>${squares('flour', 10, torn, 5, 4, from)}</div>`;
};
const v4 = quality({
  count: '2 of 2', big: 98, of: 100, art: truckBox(['flour', 'flour', 'flour', 'flour', 'flour', 'flour', 'flour', 'flour', 'bad', 'bad']),
  body: `<div class="rw sb">${name('flour', sub(flour))}<div class="rw" style="gap:16px"><p class="mu">${tap}</p>${allClear}</div></div>
<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:12px">${Array.from({ length: 10 }, (_, i) => block(i)).join('')}</div>
<div class="two" style="align-items:end">${reasonField()}<div class="col" style="align-items:flex-end;gap:10px;padding-bottom:2px">${result(98, 2)}${another}</div></div>`,
  bodyStyle: 'padding-top:16px;padding-bottom:16px;gap:14px',
});

/* 5: good stays, damaged goes into the quarantine box */
const gaps = `<div class="sq" style="grid-template-columns:repeat(15,1fr);gap:5px">${Array.from({ length: 100 }, (_, i) => (torn.includes(i)
  ? '<span style="border:1px dashed #c50000"></span>'
  : `<span style="background:#e6f5fc">${pack('flour', '76%')}</span>`)).join('')}</div>`;
const tornPack = `<span style="position:relative;display:block;transform:rotate(-10deg)">${pack('flour', 64)}<b style="position:absolute;right:0;top:0;width:22px;height:22px;border-radius:99px;background:#c50000;color:#fff;display:grid;place-items:center">${icon.x(14)}</b></span>`;
const v5 = quality({
  count: '2 of 2', big: 98, of: 100,
  art: `<div style="margin-bottom:2px">${rack([Array(9).fill('flour'), Array(9).fill('flour')], 30, true)}</div>`,
  body: `<div style="display:grid;grid-template-columns:2fr 1fr;gap:16px;flex:1">
<section class="cd"><div class="rw sb">${name('flour', sub(flour))}${allClear}</div><p class="mu">${tap}</p>${gaps}<div class="rw sb" style="margin-top:auto">${ok('98 good')}${another}</div></section>
<section class="cd" style="border-color:#c50000"><div class="rw sb"><h3>Quarantine</h3><b class="red num" style="font-size:28px;font-weight:600;line-height:1">2</b></div>
<div class="rw" style="justify-content:center;gap:16px;align-items:flex-end;border-bottom:1px solid #222;padding:8px 0 4px;min-height:96px">${tornPack}${tornPack}</div>
<p class="cs mu">Damaged pieces go to quarantine.</p><div style="margin-top:auto">${reasonField()}</div></section></div>`,
});

/* 6: both products stacked on their pallets, all good */
const card6 = (g, per, gap) => `<section class="cd"><div class="rw sb">${name(g.k, sub(g))}${allClear}</div>
<div style="flex:1;display:flex;align-items:flex-end;min-height:192px">${pallet(squares(g.k, g.n, [], per, gap))}</div>${ok(`All ${g.n} pieces are good`)}${another}</section>`;
const v6 = quality({
  big: 140, of: 140, art: `<div style="margin-bottom:2px">${house([['rice', 'rice', 'rice', 'rice'], ['flour', 'flour', 'flour', 'flour']])}</div>`,
  body: `<p class="mu">${tap}</p><div class="two" style="flex:1">${card6(rice, 10, 4)}${card6(flour, 16, 3)}</div>`,
  bodyStyle: 'padding-top:14px;padding-bottom:16px;gap:10px',
});

/* 7: two shelves, one product under the other */
const row7 = (g, marked, per, below) => `<section class="cd" style="display:grid;grid-template-columns:220px 1fr 132px;gap:20px">
<div class="col" style="gap:12px">${name(g.k, sub(g))}${result(g.n - marked.length, marked.length)}</div>
<div class="col" style="gap:12px"><div style="border-bottom:1px solid #222;padding-bottom:8px">${squares(g.k, g.n, marked, per, 4)}</div>${below}</div>
<div class="col" style="gap:8px;align-items:stretch">${`<span class="pl" style="justify-content:center">All are good</span><span class="pl" style="justify-content:center">Clear</span>`}</div></section>`;
const v7 = quality({
  big: 138, of: 140, art: truckBox(mixedTorn),
  body: `<p class="mu">${tap}</p>${row7(rice, [], 22, another)}${row7(flour, torn, 25, `<div class="rw sb" style="align-items:flex-end">${reasonField('width:320px')}${another}</div>`)}`,
  bodyStyle: 'padding-top:16px;padding-bottom:16px;gap:12px',
});

/* 8: both products on top, the one being checked below */
const tabCard = (g, state, on) => `<section class="cd" style="flex-direction:row;align-items:center;justify-content:space-between;padding:12px 16px;border-color:${on ? '#222' : '#ddd'}">${name(g.k, sub(g))}${state}</section>`;
const v8 = quality({
  big: 138, of: 140, art: `<div class="rw" style="gap:20px;align-items:flex-end">${whiteTruck()}<div style="margin-bottom:2px">${rack([mixed.slice(0, 5), mixed.slice(5)], 26, true)}</div></div>`,
  body: `<div class="two">${tabCard(rice, ok('All 40 good'))}${tabCard(flour, warn('2 damaged'), true)}</div>
<section class="cd"><div class="rw sb"><p class="mu">${tap}</p>${allClear}</div>${squares('flour', 100, torn, 25, 5)}
<div class="rw sb" style="align-items:flex-end;border-top:1px solid #ebebeb;padding-top:12px">${reasonField('width:420px')}<div class="col" style="align-items:flex-end;gap:10px;padding-bottom:2px">${result(98, 2)}${another}</div></div></section>`,
  bodyStyle: 'padding-top:16px;padding-bottom:16px',
});

export default {
  ...shared,
  section: 'receive-quality',
  title: 'Receive PO-7, step 2: check the quality',
  note: `${order}: Miniket rice 5 kg (40, batch B-O-7-1) and Wheat flour 2 kg (100, batch B-O-7-2), expiry ${expiry}. The 2 torn flour packs and their reason are an example of what you would mark. 03 and 06 show all good.`,
  variants: [
    { name: 'The same two cards as the count', html: v1 },
    { name: 'One product, its pieces across the whole window', html: v2 },
    { name: 'Pieces on the left, what you found on the right', html: v3 },
    { name: 'Counted in tens', html: v4 },
    { name: 'Damaged packs go into the quarantine box', html: v5 },
    { name: 'Stacked on their pallets', html: v6 },
    { name: 'Two shelves, one under the other', html: v7 },
    { name: 'Both products on top, the one being checked below', html: v8 },
  ],
};
