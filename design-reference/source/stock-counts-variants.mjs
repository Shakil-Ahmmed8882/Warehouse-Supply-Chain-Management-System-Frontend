// 16.2 Stock counts and adjustments, versions A and B.
import { banner, box, btn, css, day, done, mark, mock, opens, page, pk, sheet, sum, win } from './stock-flow-kit.mjs';

const counts = mock('stock-counts');
const c = mock('stock-counts.detail'); // CNT-16, rack C-03, waiting for approval
const c17 = counts.find((x) => x.countNumber === 'CNT-17');
const c18 = counts.find((x) => x.countNumber === 'CNT-18');
const diff = c.items.find((i) => i.difference !== 0);
const matched = c.items.length - 1;
const shelves = [...new Set(c.items.map((i) => i.shelf.code))].sort().reverse();
const on = (s) => c.items.filter((i) => i.shelf.code === s);
const small = (label) => btn(label).replace('class="b ', 'class="b sm ');

// The rack drawn: one row of packs for each shelf, the shelf that differs in pink.
const rackArt = (size = 20) => `<div style="background:#fff;border-radius:10px;padding:8px 12px 4px;display:flex;flex-direction:column;gap:4px">${shelves.map((s) => `<div style="display:flex;gap:5px;align-items:flex-end;border-bottom:3px solid #e6e6e6;padding:2px 4px;${s === diff.shelf.code ? 'background:#fdecf0' : ''}">${on(s).map((i) => pk(i.product.name, size)).join('')}<span style="margin-left:auto;padding-left:14px;font-size:11px;font-weight:600;color:#222">${s}</span></div>`).join('')}</div>`;
const figs = (big = 34) => `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">${[['Expected', diff.systemQtyAtStart, ''], ['Counted', diff.countedQty, ''], ['Difference', diff.difference, '#c01240']].map(([l, v, col]) => `<div class="soft" style="padding:10px 14px"><p class="cs mu">${l}</p><p style="font-size:${big}px;font-weight:600;line-height:1.2;color:${col || '#222'}">${v}</p></div>`).join('')}</div>`;
const reasons = (pick) => `<div style="display:flex;gap:8px;flex-wrap:wrap">${['Damaged', 'Lost', 'Found', 'Expired', 'Entry mistake'].map((r) => `<span class="chip ${r === pick ? 'pink' : ''}" style="height:32px">${r}</span>`).join('')}</div>`;
const head = (i) => `<div class="rw" style="gap:12px">${mark(i.product.name)}<div><h3>${i.product.name}</h3><p class="cs mu">Shelf ${i.shelf.code}, batch ${i.batch.batchNumber}</p></div></div>`;
const counting = (x) => { const got = x.items.filter((i) => i.countedQty !== null).length; return `<div class="ln"><div style="flex:1;min-width:0"><p class="f1">${x.countNumber}, ${x.scopeCode ? `shelf ${x.scopeCode}` : 'whole warehouse'}</p><p class="cs mu">${x.warehouse.name}, ${x.assignedTo.name}</p><div style="height:6px;border-radius:3px;background:#ebebeb;margin-top:8px"><i style="display:block;height:6px;border-radius:3px;background:#ff385c;width:${(got / x.items.length) * 100}%"></i></div></div><span class="cs mu">${got} of ${x.items.length} counted</span></div>`; };

/* ---------- A: the difference first ---------- */
const hero = `<section class="pn" style="overflow:hidden;flex:none"><div class="rw sb" style="padding:14px 28px"><div><h2 class="t22">${c.countNumber}, rack ${c.scopeCode}</h2><p class="mu">${c.warehouse.name}, counted by ${c.assignedTo.name}, started ${day(c.startedAt)}</p></div><span class="chip pink">Waiting for your approval</span></div>
${banner({ label: 'Needs your decision', big: 1, of: `difference in ${c.items.length} lines`, h: 196, art: rackArt(28) })}</section>`;
const decide = `<section class="pn pd" style="gap:16px">${head(diff)}${figs()}<div><p class="cs mu" style="margin-bottom:6px">Reason given by the counter</p>${reasons('Damaged')}</div><div class="acts" style="margin-top:auto">${btn('Ask for a recount')}${btn('Approve correction', 'p')}</div></section>`;
const rest = `<section class="pn pd" style="gap:8px"><div class="rw sb"><h3>${matched} lines match</h3><span class="chip green">No change</span></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${c.items.filter((i) => i !== diff).map((i) => `<div class="ln" style="padding:5px 8px;gap:8px">${mark(i.product.name, 26)}<p class="cs" style="flex:1">${i.shelf.code}</p><b>${i.countedQty}</b></div>`).join('')}</div></section>`;
const screenA = page({ active: 'Stock counts', line: 'Count shelves, then approve what differs', actions: btn('Start a count'),
  body: `${hero}<div style="display:grid;grid-template-columns:1.2fr 1fr .95fr;gap:16px;flex:1;min-height:0">${decide}${rest}<section class="pn pd" style="gap:10px"><h3>Being counted now</h3>${counting(c17)}${counting(c18)}<p class="cs mu" style="margin-top:auto">The counter does not see the expected number.</p></section></div>` });

/* ---------- A opens: approve ---------- */
const top = banner({ label: 'Stock will change by', big: diff.difference, of: 'pieces', h: 112, art: box(Array(2).fill(diff.product.name), 30, 2) });
const ask = win({ title: 'Approve this correction?', line: `${c.countNumber}, shelf ${diff.shelf.code}`, top,
  body: `${head(diff)}${figs(28)}<div><p class="cs mu" style="margin-bottom:6px">Reason</p>${reasons('Damaged')}</div>`, foot: btn('Back') + btn('Approve correction', 'p') });
const approved = win({ title: 'Approve this correction?', line: `${c.countNumber}, shelf ${diff.shelf.code}`,
  body: done('Correction approved', 'It is written to the stock movements and cannot be edited.', [['Product', diff.product.name], ['Shelf now holds', `${diff.countedQty} pieces`], ['Reason', 'Damaged'], ['Counted by', c.assignedTo.name], ['Approved by', 'Karim Ahmed']]), foot: btn('Done', 'p') });
const openA = opens([['Approve correction asks first', ask], ['The result. Ask for a recount opens the same two pages', approved]]);

/* ---------- B: shelf by shelf ---------- */
const status = { OPEN: ['In progress', 'pink'], SUBMITTED: ['To approve', 'amber'], PARTLY_APPROVED: ['Partly approved', 'amber'], APPROVED: ['Approved', 'green'], CANCELLED: ['Cancelled', ''] };
const place = (x) => (x.scopeCode ? `${{ SHELF: 'Shelf', RACK: 'Rack', ZONE: '' }[x.scopeType]} ${x.scopeCode}`.trim() : 'Whole warehouse');
const list = `<section class="pn pd" style="gap:8px">${counts.slice(0, 8).map((x) => `<div class="ln${x.countNumber === c.countNumber ? ' on' : ''}" style="padding:10px 12px"><div style="flex:1;min-width:0"><p class="f1">${x.countNumber}, ${place(x)}</p><p class="cs mu">${x.warehouse.name}, ${x.assignedTo.name}</p></div><span class="chip ${status[x.status][1]}">${status[x.status][0]}</span></div>`).join('')}<p class="cs mu" style="margin-top:auto;text-align:right">Showing 8 of ${counts.length}</p></section>`;
const cell = (i) => `<div class="ln${i === diff ? ' on' : ''}" style="padding:6px 8px;gap:8px">${mark(i.product.name, 30)}<div style="flex:1;min-width:0"><p class="cs f1" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${i.product.name}</p><p class="cs mu">${i.batch ? i.batch.batchNumber : 'No batch'}</p></div><b class="k" style="font-size:16px">${i.countedQty}</b></div>`;
const shelf = (s) => `<div class="soft" style="padding:8px 12px 10px;display:flex;flex-direction:column;gap:8px"><div class="rw sb"><h3>Shelf ${s}</h3>${on(s).includes(diff) ? '<span class="chip pink">1 differs</span>' : '<span class="chip green">All match</span>'}</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${on(s).map(cell).join('')}</div>${on(s).includes(diff) ? `<div class="rw sb" style="flex-wrap:wrap;gap:8px"><p class="cs">Expected ${diff.systemQtyAtStart}, counted ${diff.countedQty}. <b>${diff.difference} damaged.</b></p><div class="acts">${small('Ask for a recount')}${small('Approve correction').replace('class="b sm "', 'class="b sm p"')}</div></div>` : ''}</div>`;
const sheetB = `<section class="pn pd" style="gap:10px"><div class="rw sb"><div><h2 class="t22">${c.countNumber}, rack ${c.scopeCode}</h2><p class="mu">${c.warehouse.name}, started by ${c.startedBy.name}, counted by ${c.assignedTo.name}</p></div><div class="rw" style="gap:24px"><div><p class="cs mu">Counted</p><p class="k">${c.items.length} of ${c.items.length}</p></div><div><p class="cs mu">Match</p><p class="k">${matched}</p></div><div><p class="cs mu">Differ</p><p class="k" style="color:#c01240">1</p></div></div></div>${shelves.map(shelf).join('')}</section>`;
const screenB = page({ active: 'Stock counts', line: 'Count shelves, then approve what differs', actions: btn('Start a count', 'p').replace('class="b p"', 'class="b"'), body: `<div style="display:grid;grid-template-columns:320px 1fr;gap:16px;flex:1;min-height:0">${list}${sheetB}</div>` });

/* ---------- B opens: start a count ---------- */
const field = (l, v) => `<div class="fd"><span>${l}</span><i>${v}</i></div>`;
const start = win({ title: 'Start a count', line: 'The counter will not see the expected number',
  body: `${field('Warehouse', 'Dhaka')}<div class="fd"><span>What to count</span><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${['One shelf', 'One rack', 'One zone', 'Whole warehouse'].map((t) => `<div class="soft${t === 'One shelf' ? ' on' : ''}" style="padding:14px 6px;text-align:center;font-weight:600;font-size:13px">${t}</div>`).join('')}</div></div>${field('Shelf', 'B-01-04')}${field('Who counts', 'Jamal')}`,
  foot: btn('Cancel') + btn('Start count', 'p') });
const started = win({ title: 'Start a count', line: 'Dhaka, shelf B-01-04',
  body: done(`${c17.countNumber} has started`, `${c17.assignedTo.name} sees it in their list.`, [['Place', `Shelf ${c17.scopeCode}`], ['Lines to count', c17.items.length], ['Counter', c17.assignedTo.name], ['Started by', c17.startedBy.name]]), foot: btn('Done', 'p') });
const openB = opens([['Start a count', start], ['The result', started]]);

export default sheet({
  section: 'stock-counts',
  title: '16.2 Stock counts and adjustments, version A and version B',
  note: 'Sample records: no backend yet. From: Stock, Stock counts. / A: Approve correction and Ask for a recount ask first, then show the result; Start a count opens the same window as B. / B: a row shows that count shelf by shelf; the two buttons on the pink shelf open the same windows as A.',
  variants: [
    { name: 'A. The difference first', css, html: screenA },
    { name: 'A. What it opens: approve', css, html: openA },
    { name: 'B. Shelf by shelf', css, html: screenB },
    { name: 'B. What it opens: start a count', css, html: openB },
  ],
});
