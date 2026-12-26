// "Check the quality" of the receiving flow in two arrangements, each with 2 damaged and with all good.
// Edges (blueprint.md): only cards get a barely visible shadow; inputs and second buttons keep their
// light border (the kit's own); dividers stay, very light.
// Fields and words follow src/modules/company/receiving/sections/count/QualityStep.tsx.
import arrivals from './flow-arrivals-variants.mjs';
import {
  allClear, another, goods, house, icon, name, ok, pack, quality, reasonField, shared, squares, tap, torn, warn,
} from './receive-window-kit.mjs';

const { flour } = goods;
const batch = `Batch ${flour.batch}`;

const faint = '0 1px 6px rgba(0,0,0,.06)';
const line = '#ebebeb';

// Behind the window: Arrivals (version A), where this delivery is opened from, with the same edges.
const picked = arrivals.variants[0];
const edges = `.pk .pn,.pk .row,.pk .pn .cd{border:0;box-shadow:${faint}}.pk .row.on{background:#fdecf0}
.pk .facts,.pk .packs,.pk .pk-bar{border-bottom-color:${line}}.pk .facts .fact+.fact,.pk .keys>div+div,.pk .pk-sub{border-left-color:${line}}
.pk .det .ft,.pk .sum,.pk .pk-me{border-top-color:${line}}.pk .pk-side{border-right-color:${line}}`;
const behind = `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="${shared.fonts}"><style>*{box-sizing:border-box;margin:0;padding:0}html,body{width:1440px;height:900px;overflow:hidden}${arrivals.base}${picked.css}${edges}</style><body>${picked.html}</body>`
  .replace(/&/g, '&amp;').replace(/"/g, '&quot;');

const frame = ({ damaged, body, art }) => quality({
  count: '2 of 2', big: flour.n - damaged, of: flour.n, art, body,
}).replace('<div class="bg">', () => `<div class="bg"><iframe class="bk" srcdoc="${behind}"></iframe>`);

/* ---------- A: the merged window, pieces in boxes of ten ---------- */
const tipped = `<span style="position:relative;background:#ffc9d3;border-radius:8px;padding:4px;transform:translateY(5px) rotate(14deg);margin-left:8px">${pack('flour', 52)}<b style="position:absolute;right:-7px;top:-7px;width:22px;height:22px;border-radius:99px;background:#c50000;color:#fff;display:grid;place-items:center">${icon.x(14)}</b></span>`;
const sackRow = (damaged) => `<div class="rw" style="gap:8px;align-items:flex-end;margin-bottom:8px">${Array.from({ length: 8 - damaged }, () => `<span style="background:#fff;border-radius:8px;padding:4px">${pack('flour', 52)}</span>`).join('')}${tipped.repeat(damaged)}</div>`;

const block = (marks, i) => {
  const from = i * 10;
  const bad = marks.filter((t) => t >= from && t < from + 10).length;
  return `<div class="cd ${bad ? 'hit' : ''}" style="padding:10px 12px;gap:8px">
<div class="rw sb cs"><span class="mu num">${from + 1} to ${from + 10}</span>${bad ? `<b style="font-weight:600;color:#c01240">${bad} damaged</b>` : `<span style="color:#067647">${icon.tick(14)}</span>`}</div>${squares('flour', 10, marks, 5, 4, from)}</div>`;
};

const versionA = (marks) => {
  const damaged = marks.length;
  const found = damaged
    ? `<div class="two top">${reasonField()}<div class="col" style="justify-content:flex-end;align-items:flex-end;gap:8px;padding-bottom:2px">${warn(`${flour.n - damaged} good and ${damaged} damaged`)}<p class="cs mu">Damaged pieces go to quarantine.</p></div></div>${another}`
    : `<div class="rw sb top">${another}${ok(`${flour.n} good and 0 damaged`)}</div>`;
  return frame({
    damaged,
    art: sackRow(damaged),
    body: `<div class="rw sb">${name('flour', batch)}<div class="rw" style="gap:16px"><p class="mu">${tap}</p>${allClear}</div></div>
<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:12px">${Array.from({ length: 10 }, (_, i) => block(marks, i)).join('')}</div>
${found}`,
  });
};

/* ---------- B: every piece in one card, what you found beside it ---------- */
const quarantine = (damaged) => (damaged ? `<div style="height:104px;background:#fff;color:#c01240;border-radius:12px;padding:10px 16px;display:flex;flex-direction:column;align-items:center;justify-content:space-between">
<p style="font-size:13px;font-weight:600">Quarantine ${damaged}</p><div class="rw" style="gap:10px;align-items:flex-end">${`<span style="display:block;transform:rotate(14deg)">${pack('flour', 48)}</span>`.repeat(damaged)}</div></div>` : '');
const shelf = Array(5).fill('flour');
const places = (damaged) => `<div class="rw" style="gap:20px;align-items:flex-end;margin-bottom:2px">${house([shelf, shelf])}${quarantine(damaged)}</div>`;

const tile = (n, label, hit) => `<div style="border-radius:14px;padding:10px 16px;background:${hit ? '#fdecf0;color:#c01240' : '#f7f7f7'}"><p class="num" style="font-size:32px;font-weight:600;line-height:1.2">${n}</p><p class="${hit ? '' : 'mu'}">${label}</p></div>`;

const versionB = (marks) => {
  const damaged = marks.length;
  return frame({
    damaged,
    art: places(damaged),
    body: `<div style="display:grid;grid-template-columns:3fr 2fr;gap:16px">
<section class="cd"><p class="mu">${tap}</p><div class="tall">${squares('flour', flour.n, marks, 10, 6)}</div></section>
<section class="cd" style="gap:16px">${name('flour', batch)}
<div class="two" style="gap:12px">${tile(flour.n - damaged, 'good')}${tile(damaged, 'damaged', damaged > 0)}</div>
${allClear.replace('class="rw"', 'class="rw pair"')}
${damaged ? `${reasonField()}${warn('Damaged pieces go to quarantine.')}` : ok(`All ${flour.n} pieces are good`)}
<div class="top" style="margin-top:auto">${another}</div></section></div>`,
  });
};

/* ---------- the window: cards get the faint shadow, everything else stays as the kit draws it ---------- */
const css = `.bg{background:none;display:grid;place-items:center}
.bk{position:absolute;left:0;top:0;width:1440px;height:900px;border:0}
.bg::after{content:"";position:absolute;inset:0;background:rgba(0,0,0,.5)}
.md{position:relative;left:auto;top:auto;min-height:0;z-index:1}
h2,h3{font-weight:600}
.bd{padding:16px 32px;gap:12px}.ft{padding:16px 32px}
.cd{border:0;box-shadow:${faint}}.cd.hit{background:#fdecf0}
.top{border-top:1px solid ${line};padding-top:12px}
.tall .sq>span{aspect-ratio:auto;height:34px}.tall svg{width:26px;height:26px}
.pair .pl{flex:1;justify-content:center}`;

const none = [];

export default {
  ...shared,
  section: 'flow-quality',
  title: 'Check the quality: version A and version B',
  note: 'Comes from Count the delivery (Next: check quality) / Goes to Receipt saved (Save the receipt), or back to the count (Back to count, Another batch).',
  variants: [
    { name: 'A. Boxes of ten: 2 damaged, with the reason', css, html: versionA(torn) },
    { name: 'A. Boxes of ten: all good', css, html: versionA(none) },
    { name: 'B. All pieces in one card, the result beside it: 2 damaged, with the reason', css, html: versionB(torn) },
    { name: 'B. All pieces in one card, the result beside it: all good', css, html: versionB(none) },
  ],
};
