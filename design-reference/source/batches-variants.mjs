// Batches and expiry (12.4). Records: mock-data/api/batches.json. Today is 27 December 2026.
import { banner, btn, css, data, date, daysFrom, dim, drawer, icon, key, mk, n, pack, pill, row, screen, shared, split, truck, win } from './stock-batch-kit.mjs';

const all = data('batches');
const by = (no) => all.find((b) => b.batchNumber === no);
const expired = all.filter((b) => b.isExpired);
const week = all.filter((b) => !b.isExpired && daysFrom(b.expiryDate) <= 7);
const sum = (l) => l.reduce((a, b) => a + b.stock.onHand, 0);
const left = (b) => { const d = daysFrom(b.expiryDate); return b.isExpired ? `Expired ${-d} days ago` : d === 0 ? 'Expires today' : d === 1 ? 'Expires tomorrow' : `${d} days left`; };
const tone = (b) => (b.isExpired ? 'soft' : daysFrom(b.expiryDate) <= 7 ? 'amber' : 'grey');
const chosen = by('MO500-OP1');
const name = (b) => b.product.name;

const search = `<div class="inp" style="flex:1">Search batch number, product or SKU</div><div class="inp">All statuses</div><div class="inp">Any expiry</div>`;

/* ---------- A: list beside the chosen batch ---------- */
const listRow = (b) => `<div style="display:grid;grid-template-columns:40px 1fr 140px 92px;gap:14px;align-items:center;padding:0 12px;height:54px;border-radius:12px;${b === chosen ? 'background:#fdecf0' : ''}">${mk(name(b), 40)}
<div style="min-width:0"><p style="font-weight:600;white-space:nowrap">${name(b)}</p><p class="cs mu">${b.batchNumber}, ${b.supplier.name}</p></div><div>${pill(left(b), tone(b))}</div><p style="text-align:right"><b class="num" style="font-size:16px">${n(b.stock.onHand)}</b> <span class="cs mu">pieces</span></p></div>`;
const listA = ['CW330-OP1', 'GM50-OP1', 'TC100-OP1', 'TP-2612B', 'MO500-OP1', 'HO200-OP1', 'IN62-OP1', 'CU100-OP1', 'BT400-OP1'].map(by);
const fig = (k, v, c = '#222') => `<div><p class="cs mu">${k}</p><p class="num" style="font-size:20px;font-weight:600;color:${c}">${v}</p></div>`;
const stat = (label, big, sub, pink) => `<section class="card" style="flex:1;padding:14px 20px;gap:2px;${pink ? 'background:#ff385c;color:#fff' : ''}"><p style="font-weight:500">${label}</p><p class="num" style="font-size:30px;font-weight:600;line-height:1.2">${big}</p><p class="cs" style="${pink ? '' : 'color:#6a6a6a'}">${sub}</p></section>`;
const pageA = screen({
  active: 'Batches',
  title: 'Batches and expiry',
  line: 'First to expire on top',
  body: `<div style="display:flex;gap:16px">${stat('Expired, still on the shelf', `${n(sum(expired))} pieces`, `${expired.length} batches. They cannot be sold.`, true)}${stat('Expiring within 7 days', `${n(sum(week))} pieces`, `${week.length} batches. Sell these first.`)}${stat('All batches', '112', 'In this company')}</div>
<div style="display:grid;grid-template-columns:1fr 372px;gap:16px;flex:1;min-height:0">
<section class="card" style="padding:14px;gap:4px"><div style="display:flex;gap:10px;margin-bottom:6px">${search}</div>${listA.map(listRow).join('')}<p class="cs mu" style="padding:6px 12px 0">Showing 9 of 112. More load as you scroll.</p></section>
<section class="card" style="padding:0;gap:0;overflow:hidden"><div style="background:#ff385c;color:#fff;padding:20px 20px 0;height:190px;display:flex;flex-direction:column;justify-content:space-between"><div><p style="font-weight:500">Expires tomorrow</p><p style="font-size:40px;font-weight:600;line-height:1.15">${n(chosen.stock.onHand)} <span style="font-size:16px">pieces</span></p></div><div class="tile" style="border-radius:10px 10px 0 0;display:grid;grid-template-columns:repeat(11,1fr);justify-items:center;gap:4px">${row(name(chosen), 22, 24)}</div></div>
<div style="padding:20px;display:flex;flex-direction:column;gap:16px;flex:1"><div style="display:flex;gap:12px;align-items:center">${mk(name(chosen))}<div><h3>${name(chosen)}</h3><p class="cs mu">Batch ${chosen.batchNumber}, expires ${date(chosen.expiryDate)}</p></div></div>
<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px">${fig('Free to sell', chosen.stock.available, '#067647')}${fig('Reserved', chosen.stock.reserved)}${fig('Quarantine', chosen.stock.quarantined)}</div>
<div class="sep" style="padding-top:12px;display:flex;justify-content:space-between"><span class="mu">Supplier</span><b>${chosen.supplier.name}</b></div>
<div style="display:flex;justify-content:space-between"><span class="mu">Status</span><b>Can be sold</b></div>
<div style="display:flex;justify-content:flex-end;gap:12px;margin-top:auto">${btn('Block batch')}${btn('Open batch', 'p')}</div></div></section></div>`,
});

/* the block window, opened from the list */
const reason = (t, on) => `<div class="ch${on ? ' on' : ''}" style="flex:1;padding:12px"><span class="dot"></span><b style="font-weight:600;font-size:13px">${t}</b></div>`;
const effect = (t) => `<p style="display:flex;gap:10px;align-items:center"><span style="color:#8a4b00">${icon.warn(16)}</span>${t}</p>`;
const reasons = `<div style="display:flex;gap:10px">${reason('Quality problem', 1)}${reason('Wrong label or date')}${reason('Something else')}</div>
<div><p style="font-weight:500;margin-bottom:6px">What happened?</p><div class="area">For example: seals are broken on several bottles</div></div>
${effect('Nobody can pick or sell it, in every warehouse.')}${effect(`The ${chosen.stock.reserved} reserved pieces move to another batch when there is one.`)}`;
const blockA = dim(pageA, win({
  title: `Block batch ${chosen.batchNumber}?`,
  line: `${name(chosen)} from ${chosen.supplier.name}`,
  banner: banner('Pieces that stop selling', n(chosen.stock.onHand), 'pieces', `<div class="tile" style="display:grid;grid-template-columns:repeat(6,26px);gap:4px;margin-bottom:12px">${row(name(chosen), 12, 26)}</div>`),
  body: reasons,
  foot: btn('Cancel') + btn(`Block ${n(chosen.stock.onHand)} pieces`, 'p'),
}));

/* ---------- B: a road of days, one column for each stretch of time ---------- */
const columns = [
  ['Expired', 'Cannot be sold', ['CW330-OP1', 'GM50-OP1', 'TC100-OP1']],
  ['Today and tomorrow', '27 and 28 December', ['TP-2612B', 'MO500-OP1', 'HO200-OP1']],
  ['This week', '29 December to 3 January', ['IN62-OP1', 'CU100-OP1', 'BT400-OP1']],
  ['Next week', '4 to 10 January', ['SM500-OP1', 'DW500-OP1', 'TB300-OP1']],
  ['Later', 'From 11 January', ['CW330-OP2', 'GM50-OP2', 'MP500-OP1']],
];
const card = (b, on) => `<div class="ch${on ? ' on' : ''}" style="flex-direction:column;align-items:stretch;gap:5px;padding:8px 10px;flex:1;justify-content:center">
<div style="display:flex;gap:10px;align-items:center">${mk(name(b), 36)}<div style="min-width:0"><p style="font-weight:600;font-size:13px;line-height:1.25">${name(b)}</p><p class="cs mu">${b.batchNumber}</p></div></div>
<div style="display:flex;gap:3px;background:${on ? '#fff' : '#f7f7f7'};border-radius:8px;padding:3px;justify-content:center">${row(name(b), 7, 19)}</div>
<div style="display:flex;justify-content:space-between;align-items:center"><p><b class="num" style="font-size:18px">${n(b.stock.onHand)}</b> <span class="cs mu">pieces</span></p></div><p>${pill(left(b), tone(b))}</p></div>`;
const roadStrip = `<div style="height:14px;border-radius:99px;background:repeating-linear-gradient(90deg,transparent 0 14px,#fff 14px 42px,transparent 42px 56px) 0 50%/56px 3px repeat-x #222"></div>`;
const pageB = screen({
  active: 'Batches',
  title: 'Batches and expiry',
  line: 'Showing the first 20 of 112 batches, by expiry date',
  body: `<section class="card" style="flex-direction:row;padding:12px;gap:10px">${search}</section>
<section style="background:#ff385c;color:#fff;border-radius:14px;overflow:hidden;flex:none"><div style="display:flex;justify-content:space-between;align-items:flex-end;padding:0 24px;height:112px"><div style="padding-bottom:14px"><p style="font-weight:500">Expired and still on the shelf</p><p style="font-size:42px;font-weight:600;line-height:1.15">${n(sum(expired))} <span style="font-size:16px">pieces in ${expired.length} batches</span></p></div><div style="display:flex;gap:14px;align-items:flex-end">${truck(150, { a: '#fff', b: '#222', wheel: '#222' })}<div class="tile" style="display:flex;gap:4px;margin-bottom:8px">${expired.map((b) => row(name(b), 3, 28)).join('')}</div></div></div>${roadStrip.replace('border-radius:99px', 'border-radius:0')}</section>
<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:12px;flex:1;min-height:0">${columns.map(([t, sub, list]) => `<section class="card" style="padding:10px;gap:10px"><div style="padding:4px 4px 0"><h3 style="font-size:15px">${t}</h3><p class="cs mu">${sub}</p></div>${list.map((no) => card(by(no))).join('')}</section>`).join('')}</div>`,
});
const selected = pageB.replace(card(chosen), card(chosen, true));
const line = (k, v) => `<div style="display:flex;justify-content:space-between;gap:12px"><span class="mu">${k}</span><b>${v}</b></div>`;
const drawerB = dim(selected, drawer({
  title: name(chosen),
  line: `Batch ${chosen.batchNumber} from ${chosen.supplier.name}`,
  body: `<div style="background:#ff385c;color:#fff;border-radius:14px;padding:20px 20px 16px;display:flex;flex-direction:column;gap:12px"><div><p style="font-weight:500">Expires tomorrow, ${date(chosen.expiryDate)}</p><p style="font-size:40px;font-weight:600;line-height:1.15">${n(chosen.stock.onHand)} <span style="font-size:16px">pieces</span></p></div><div class="tile" style="display:grid;grid-template-columns:repeat(10,1fr);justify-items:center;gap:6px">${row(name(chosen), 30, 26)}</div></div>
<section class="card" style="gap:12px">${line('Free to sell', `${chosen.stock.available} pieces`)}${line('Reserved for orders', `${chosen.stock.reserved} pieces`)}${line('In quarantine', `${chosen.stock.quarantined} pieces`)}${line('Status', 'Can be sold')}</section>`,
  foot: btn('Block batch') + btn('Open batch', 'p'),
}));

export default {
  ...shared,
  base: css,
  title: 'Batches and expiry (12.4)',
  note: 'Sample records: no backend yet. Comes from the menu, Stock, Batches. Search and both filters narrow the list. A: a row shows the batch on the right; Open batch goes to the batch page (12.5); Block batch opens the window, then its result page as drawn in 12.5. B: the days are columns; a card opens a side panel with Open batch and Block batch.',
  variants: [
    { name: 'A: list beside the chosen batch', html: pageA },
    { name: 'A opens: Block batch, the question', html: blockA },
    { name: 'B: a road of days', html: pageB },
    { name: 'B opens: press a card, the side panel', html: drawerB },
  ],
};
