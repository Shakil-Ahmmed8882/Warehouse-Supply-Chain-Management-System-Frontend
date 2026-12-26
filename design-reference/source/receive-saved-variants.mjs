// Step 3 of receiving PO-7, the saved result. Facts, columns, next step and buttons follow
// ReceiptStep.tsx and ReceiptPaper.tsx. GRN-4 is the number after GRN-3; the time is an example.
import {
  banner, btn, expiry, goods, house, icon, mark, mixed, mixedTorn, name, ok, order, pack, packsBox, rack,
  reason, shared, torn, truckBox, warn, whiteTruck, who, win,
} from './receive-window-kit.mjs';

const { rice, flour } = goods;
const received = '27 December, 4:12 pm';

// The two states drawn: 2 flour packs damaged, or everything good.
const state = (bad) => ({
  bad,
  good: 140 - bad,
  missing: bad,
  owed: bad ? 'BDT 22,616' : 'BDT 22,800',
  rows: [{ g: rice, bad: 0 }, { g: flour, bad }],
});
const hurt = state(2);
const fine = state(0);

const saved = ({ top, body, foot, bodyStyle }) => win({
  title: 'Receipt saved',
  line: `GRN-4 for ${order}`,
  banner: top,
  body,
  foot,
  bodyStyle,
});
const top = (s, art, { label = 'Good pieces in', big = s.good, of = 'of 140 pieces' } = {}) => banner({ label, big, of, art });

const print = btn(`${icon.print(20)}Print`);
const next = btn('Next delivery');
const put = (s) => btn(`Put ${s.good} on a shelf`, 'p');
const footPink = (s) => print + next + put(s);
const waitText = (s) => `${s.good} pieces wait in the receiving area. Nobody can sell them until they are on a shelf.`;
const owesTitle = (s) => (s.missing ? `${who} owes ${s.missing} pieces` : 'Everything that was expected has arrived');
const owesLines = (s) => [
  s.missing ? 'The order stays open.' : '',
  s.bad ? `${s.bad} damaged pieces went to quarantine. The owner or a manager decides what happens with them.` : '',
  `${s.owed} is now owed to ${who} for the good pieces.`,
].filter(Boolean);

const nextCard = (s, button = false, style = '') => `<section class="cd" style="${style}"><p class="tm">Next</p><p class="mu">${waitText(s)}</p>${button ? `<span class="b p" style="height:52px;margin-top:auto">Put ${s.good} on a shelf</span>` : ''}</section>`;
const owesCard = (s, style = '') => `<section class="cd" style="gap:6px;${style}"><h3>${owesTitle(s)}</h3>${owesLines(s).map((t) => `<p class="mu">${t}</p>`).join('')}</section>`;

const fact = (k, v) => `<div style="min-width:0"><p class="cs mu">${k}</p><p style="font-weight:600">${v}</p></div>`;
const facts = (cols = 4) => `<div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:12px">${cols === 5 ? fact('Warehouse', 'Dhaka Main') : ''}${fact('From', who)}${fact('Order', 'PO-7')}${fact('Received', received)}${fact('Counted by', 'Karim Ahmed')}</div>`;
const num = (v, extra = '') => `<td class="num" style="text-align:right;padding:0 0 0 8px;${extra}">${v}</td>`;
const table = (s, h = 50, art = true) => `<table style="width:100%;border-collapse:collapse"><thead><tr class="mu cs" style="text-align:right"><th style="text-align:left;font-weight:500;padding-bottom:6px">Product</th>${['Expected', 'Arrived', 'Good', 'Damaged'].map((c) => `<th style="font-weight:500;padding:0 0 6px 8px">${c}</th>`).join('')}</tr></thead><tbody>${s.rows.map(({ g, bad }) => `<tr style="height:${h}px;border-top:1px solid #ebebeb"><td style="padding:0"><div class="rw" style="gap:10px">${art ? mark(g.k, 36) : ''}<div><p>${g.name}</p><p class="cs mu">Batch ${g.batch}, until ${expiry}</p></div></div></td>${num(g.n)}${num(g.n)}${num(g.n - bad, 'font-weight:700')}${num(bad, `font-weight:700;color:${bad ? '#c50000' : '#222'}`)}</tr>`).join('')}</tbody></table>`;
const paperHead = `<div class="rw sb" style="border-bottom:1px solid #222;padding-bottom:10px"><div><p style="font-size:22px;font-weight:500;line-height:1.2">Goods receipt</p><p class="mu">City Traders, Dhaka Main</p></div><p style="font-size:22px;font-weight:500">GRN-4</p></div>`;
const note = (s) => (s.bad ? `<p><b>Note:</b> ${reason}</p>` : '');
const paper = (s, cols = 4, style = '') => `<section class="cd" style="border-radius:8px;padding:18px 20px;${style}">${paperHead}${facts(cols)}${table(s, 50, cols === 4)}${note(s)}</section>`;

const ticked = `<span style="width:72px;height:72px;border-radius:99px;background:#fff;color:#222;display:grid;place-items:center;align-self:center">${icon.tick(40)}</span>`;

/* 1: the paper, with the next step beside it */
const v1 = saved({
  top: top(hurt, truckBox(mixedTorn)),
  body: `<div style="display:grid;grid-template-columns:3fr 2fr;gap:16px;flex:1">${paper(hurt, 2)}
<div class="col" style="gap:16px">${nextCard(hurt, true, 'flex:1')}${owesCard(hurt)}</div></div>`,
  foot: print + next,
});

/* 2: one card per product, like the count */
const stat = (k, v, red) => `<div><p class="num${red ? ' red' : ''}" style="font-size:20px;font-weight:600">${v}</p><p class="cs mu">${k}</p></div>`;
const productCard = (s, { g, bad }) => `<section class="cd">${name(g.k, `Batch ${g.batch}, until ${expiry}`)}
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${stat('Expected', g.n)}${stat('Arrived', g.n)}${stat('Good', g.n - bad)}${stat('Damaged', bad, bad)}</div>
<div class="rw" style="gap:5px;border-bottom:1px solid #222;padding-bottom:6px">${Array.from({ length: 18 }, (_, i) => (bad && i > 15 ? `<span style="width:20px;height:20px;border-radius:5px;background:#c50000;color:#fff;display:grid;place-items:center">${icon.x(14)}</span>` : pack(g.k, 20))).join('')}</div>
${bad ? warn(`${bad} damaged pieces went to quarantine`) : ok('Same as still expected')}</section>`;
const v2 = saved({
  top: top(hurt, truckBox(mixedTorn)),
  body: `<div class="two">${hurt.rows.map((r) => productCard(hurt, r)).join('')}</div>
<section class="cd" style="gap:8px">${facts(5)}${note(hurt)}</section>
<div class="two">${nextCard(hurt, false, 'gap:6px')}${owesCard(hurt)}</div>`,
  bodyStyle: 'padding-top:20px;padding-bottom:20px;gap:12px',
  foot: footPink(hurt),
});

/* 3: one full sheet of paper */
const v3 = saved({
  top: top(hurt, `<div class="rw" style="gap:16px;align-items:flex-end">${whiteTruck()}<div style="background:#fff;border-radius:8px 8px 0 0;width:74px;height:96px;padding:10px;color:#222"><p style="font-size:12px;font-weight:700">GRN-4</p>${'<i style="display:block;height:3px;background:#ddd;margin-top:8px"></i>'.repeat(5)}</div></div>`),
  body: `${paper(hurt)}<div class="two">${owesCard(hurt)}${nextCard(hurt)}</div>`,
  bodyStyle: 'padding-top:16px;padding-bottom:16px;gap:12px',
  foot: footPink(hurt),
});

/* 4: where the pieces went */
const line = (g, value, sub) => `<div class="rw" style="gap:10px;border-top:1px solid #ebebeb;padding-top:10px">${mark(g.k, 36)}<div style="flex:1;min-width:0"><p style="font-weight:500">${g.name}</p><p class="cs mu">${sub}</p></div><b class="num" style="font-size:20px;font-weight:600">${value}</b></div>`;
const place = (title, total, art, rows, red) => `<section class="cd" style="${red ? 'border-color:#c50000' : ''}"><div class="rw sb"><h3>${title}</h3><b class="num${red ? ' red' : ''}" style="font-size:32px;font-weight:600;line-height:1">${total}</b></div>
<div style="height:84px;display:flex;align-items:flex-end;justify-content:center;border-bottom:1px solid #222;padding-bottom:6px">${art}</div>${rows}</section>`;
const pile = (list, size, per) => `<div style="display:grid;grid-template-columns:repeat(${per},${size}px);gap:3px">${list.map((k) => pack(k, size)).join('')}</div>`;
const xPack = `<span style="position:relative;display:block">${pack('flour', 56)}<b style="position:absolute;right:0;top:0;width:20px;height:20px;border-radius:99px;background:#c50000;color:#fff;display:grid;place-items:center">${icon.x(13)}</b></span>`;
const v4 = saved({
  top: top(hurt, `<div style="margin-bottom:2px">${house([['rice', 'rice', 'rice', 'rice'], ['flour', 'flour', 'flour', 'flour']])}</div>`),
  body: `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px">
${place('Receiving area', 138, pile([...Array(8).fill('rice'), ...Array(16).fill('flour')], 26, 8), line(rice, 40, `40 expected, 40 arrived<br>${rice.batch}, until ${expiry}`) + line(flour, 98, `100 expected, 100 arrived<br>${flour.batch}, until ${expiry}`))}
${place('Quarantine', 2, `<div class="rw" style="gap:12px">${xPack}${xPack}</div>`, `${line(flour, 2, `Batch ${flour.batch}`)}<p><b>Note:</b> ${reason}</p><p class="cs mu">The owner or a manager decides what happens with them.</p>`, true)}
${place(`Still to come`, 2, `<div class="rw" style="gap:12px;align-items:flex-end">${[0, 1].map(() => `<span style="width:52px;height:56px;border:1px dashed #929292;border-radius:8px"></span>`).join('')}</div>`, `<p><b>${who} owes 2 pieces</b></p><p class="mu">The order stays open.</p><p class="mu">${hurt.owed} is now owed to ${who} for the good pieces.</p>`)}</div>
<section class="cd" style="gap:6px">${facts(5)}</section><p class="mu">Nobody can sell the 138 pieces until they are on a shelf.</p>`,
  bodyStyle: 'padding-top:20px;padding-bottom:20px;gap:12px',
  foot: footPink(hurt),
});

/* 5: the way to the shelf */
const stop = (title, sub, done, last) => `<div style="display:flex;gap:12px;${last ? '' : 'min-height:64px'}"><div class="col" style="align-items:center"><span style="width:28px;height:28px;border-radius:99px;display:grid;place-items:center;flex:none;background:${done ? '#067647' : '#ff385c'};color:#fff">${done ? icon.tick(16) : icon.arrow(16)}</span>${last ? '' : '<i style="width:1px;flex:1;background:#ddd"></i>'}</div><div style="padding-bottom:10px"><p class="tm">${title}</p><p class="mu">${sub}</p></div></div>`;
const v5 = saved({
  top: top(hurt, `<div class="rw" style="gap:18px;align-items:flex-end">${whiteTruck()}<span style="margin-bottom:30px">${icon.arrow(32)}</span><div style="margin-bottom:2px">${rack([Array(5).fill(null), Array(5).fill(null)], 26, true)}</div></div>`, { label: 'In the receiving area' }),
  body: `<div style="display:grid;grid-template-columns:300px 1fr;gap:16px;flex:1">
<section class="cd" style="gap:0">${stop('Counted', '140 pieces came', true)}${stop('Checked', '2 damaged, sent to quarantine', true)}${stop('Saved', `GRN-4, ${received}`, true)}${stop('Put on a shelf', 'Nobody can sell the 138 pieces until then.', false, true)}</section>
<div class="col" style="gap:16px">${paper(hurt, 2, 'flex:1')}</div></div>${owesCard(hurt, 'gap:4px')}`,
  bodyStyle: 'padding-top:16px;padding-bottom:16px;gap:12px',
  foot: footPink(hurt),
});

/* 6: all good, the tick first */
const v6 = saved({
  top: top(fine, `<div class="rw" style="gap:20px;align-items:flex-end"><div style="margin-bottom:26px">${ticked}</div>${whiteTruck()}</div>`, { label: 'All pieces are in' }),
  body: `<div class="two"><section class="cd" style="flex-direction:row;align-items:center;gap:20px">${rack([Array(4).fill(null), Array(4).fill(null)], 28)}<div><p class="tm" style="margin-bottom:6px">Next: put them on a shelf</p><p class="mu">${waitText(fine)}</p></div></section>
${owesCard(fine, 'justify-content:center')}</div>
<section class="cd" style="gap:14px">${facts(5)}${table(fine, 56)}</section>`,
  foot: footPink(fine),
});

/* 7: what you now owe, up front */
const v7 = saved({
  top: top(fine, truckBox(mixed), { label: `Now owed to ${who}`, big: 'BDT 22,800', of: 'for 140 good pieces' }),
  body: `${paper(fine)}<div class="two">${owesCard(fine)}${nextCard(fine)}</div>`,
  bodyStyle: 'padding-top:20px;padding-bottom:20px;gap:12px',
  foot: footPink(fine),
});

/* 8: a printed slip */
const slipRow = (g) => `<div style="border-top:1px dashed #c1c1c1;padding-top:8px"><div class="rw sb"><div class="rw" style="gap:8px">${pack(g.k, 24)}<b style="font-weight:600">${g.name}</b></div><b class="num" style="font-size:18px">${g.n} good</b></div><p class="cs mu">Batch ${g.batch}, until ${expiry}</p><p class="cs mu">Expected ${g.n}, arrived ${g.n}, damaged 0</p></div>`;
const slipFact = (k, v) => `<div class="rw sb"><span class="mu">${k}</span><b style="font-weight:600">${v}</b></div>`;
const slip = `<div style="filter:drop-shadow(0 2px 8px rgba(0,0,0,.16))"><div style="background:#fff;padding:18px 24px 24px;display:flex;flex-direction:column;gap:8px;clip-path:polygon(0 0,100% 0,100% calc(100% - 9px),${Array.from({ length: 41 }, (_, i) => `${100 - i * 2.5}% ${i % 2 ? '100%' : 'calc(100% - 9px)'}`).join(',')})">
<div class="rw sb" style="border-bottom:1px solid #222;padding-bottom:8px"><div><p style="font-size:20px;font-weight:500">Goods receipt</p><p class="cs mu">City Traders, Dhaka Main</p></div><p style="font-size:20px;font-weight:500">GRN-4</p></div>
${slipFact('From', who)}${slipFact('Order', 'PO-7')}${slipFact('Received', received)}${slipFact('Counted by', 'Karim Ahmed')}${slipRow(rice)}${slipRow(flour)}</div></div>`;
const v8 = saved({
  top: top(fine, `<div style="margin-bottom:2px">${rack([mixed.slice(0, 5).concat('rice', 'rice'), mixed.slice(5).concat('flour', 'flour')], 30, true)}</div>`),
  body: `<div class="two" style="flex:1">${slip}<div class="col" style="gap:16px">${nextCard(fine, true, 'flex:1')}${owesCard(fine)}</div></div>`,
  foot: print + next,
});

export default {
  ...shared,
  section: 'receive-saved',
  title: 'Receive PO-7, step 3: the receipt is saved',
  note: `${order}. 01 to 05 show 2 damaged flour packs (an example), 06 to 08 show all good. 01 and 08 keep the pink button inside the Next card as the app does today; the others move it to the footer.`,
  variants: [
    { name: 'The paper receipt, the next step beside it', html: v1 },
    { name: 'One card per product, like the count', html: v2 },
    { name: 'One full sheet of paper', html: v3 },
    { name: 'Where the pieces went', html: v4 },
    { name: 'The way to the shelf', html: v5 },
    { name: 'All good, the tick first', html: v6 },
    { name: 'What you now owe, up front', html: v7 },
    { name: 'A printed slip', html: v8 },
  ],
};
