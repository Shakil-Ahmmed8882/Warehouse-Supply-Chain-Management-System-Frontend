// Batch detail and recall (12.5). Record: mock-data/api/batches.journey.json, batch MJ-2412.
// Blocked by Sadia on 9 December; the "before" frames show the same record just before that.
import { banner, btn, css, data, date, dim, done, fullDate, icon, key, mk, pack, pill, row, screen, shared, split, truck, win } from './stock-batch-kit.mjs';

const j = data('batches.journey');
const b = j.batch;
const name = b.product.name;
const shop = j.recipients[0];
const received = j.movements.filter((m) => m.movementType === 'RECEIVE').reduce((a, m) => a + m.quantityDelta, 0);
const place = (w, s) => j.locations.find((l) => l.warehouse.name === w && l.shelf.code === s).onHand;
const dk = place('Dhaka', 'A-01-03'), dq = place('Dhaka', 'Q-01'), ck = place('Chattogram', 'A-01-03'), cq = place('Chattogram', 'Q-01');
const held = b.stock.onHand;
const shelves = dk + ck, quar = dq + cq, back = 10, lost = received - held - shop.quantityKept - back;
const msg = `Please stop selling ${name}, batch ${b.batchNumber}, and keep it aside. Our staff will collect it and adjust your bill.`;

const shopArt = (w = 96) => `<svg width="${w}" height="${w * 0.82}" viewBox="0 0 100 82"><rect x="8" y="24" width="84" height="58" rx="4" fill="#fff"/><path d="M4 26L12 4h76l8 22z" fill="#ff385c"/>${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${4 + i * 15.33} 26a7.66 7.66 0 0 0 15.33 0z" fill="${i % 2 ? '#fdecf0' : '#ff385c'}"/>`).join('')}<rect x="18" y="46" width="30" height="24" rx="3" fill="#e6f5fc"/><rect x="60" y="46" width="22" height="36" rx="3" fill="#222"/></svg>`;
// shelves of a rack: [code, pieces]
const rack = (rows, width = 190) => `<div style="width:${width}px;display:flex;flex-direction:column;gap:8px;border-left:3px solid #e6e6e6;border-right:3px solid #e6e6e6;padding:0 6px">${rows.map(([code, count]) => `<div><div style="display:flex;gap:3px;justify-content:center;align-items:flex-end;height:26px">${row(name, Math.max(1, Math.min(6, Math.ceil(count / 6))), 22)}</div><div style="display:flex;justify-content:space-between;background:#f2f2f2;color:#222;font-size:11px;font-weight:600;border-radius:4px;padding:2px 6px"><span>${code}</span><span>${count}</span></div></div>`).join('')}</div>`;
const tileRack = (wh, rows, width) => `<div class="tile" style="border-radius:10px 10px 0 0;padding:10px 10px 6px"><p class="cs" style="font-weight:600;margin-bottom:4px">${wh}</p>${rack(rows, width)}</div>`;

/* ---------- history ---------- */
const moves = [
  ['21 November', `Jamal received ${received} on ${b.firstGoodsReceipt.grnNumber}`],
  ['22 November', `Sadia sent ${back} back to ${b.supplier.name}`],
  ['24 November', `${shop.quantitySent} sent to ${shop.shop.name} on ${shop.salesOrder.soNumber}`],
  ['24 November', `${shop.quantityReturned} came back on RET-34`],
  ['6 December', '39 of 40 arrived in Chattogram, TR-21'],
  ['7 December', '2 lost, found by count CNT-14'],
];
const hist = (blocked) => [...moves, ...(blocked ? [['9 December', 'Sadia blocked it. 1 reservation moved.']] : [])];
const timeline = (list, gap = 10) => `<div style="display:flex;flex-direction:column;gap:${gap}px">${list.map(([d, t], i) => `<div style="display:flex;gap:10px"><span style="width:12px;height:12px;border-radius:99px;flex:none;margin-top:4px;background:${i === list.length - 1 ? '#ff385c' : '#fdecf0'}"></span><div><p style="font-weight:500;font-size:13px">${t}</p><p class="cs mu">${d}</p></div></div>`).join('')}</div>`;

const parts = [['On the shelves', shelves, '#ff385c'], ['In quarantine', quar, '#f59e0b'], [`With ${shop.shop.name}`, shop.quantityKept, '#2b8fc0'], [`Back to ${b.supplier.name}`, back, '#929292'], ['Lost or missing', lost, '#ddd']];
const bar = `<div style="display:flex;gap:3px;height:22px;border-radius:99px;overflow:hidden">${parts.map(([, v, c]) => `<span style="flex:${v} 0 0;background:${c};min-width:8px"></span>`).join('')}</div>
<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px">${parts.map(([k, v, c]) => `<div><p class="num" style="font-size:20px;font-weight:600">${v}</p><p class="cs mu" style="display:flex;gap:6px"><span style="width:8px;height:8px;border-radius:99px;background:${c};flex:none;margin-top:5px"></span>${k}</p></div>`).join('')}</div>`;

const shopRow = `<div style="display:grid;grid-template-columns:44px 1fr auto auto;gap:14px;align-items:center"><span class="mk" style="width:44px;height:44px;background:#fdecf0">${shopArt(34)}</span><div><p style="font-weight:600">${shop.shop.name}</p><p class="cs mu">Order ${shop.salesOrder.soNumber}, ${shop.shop.email}</p></div>
<p><b class="num" style="font-size:18px">${shop.quantityKept}</b> <span class="cs mu">of ${shop.quantitySent} pieces kept</span></p>${btn(`Call ${shop.shop.phone}`)}</div>`;

const title = (blocked) => `Batch ${b.batchNumber} <span style="margin-left:8px;vertical-align:3px">${blocked ? pill('Blocked') : pill('Can be sold', 'green')}</span>`;
const crumb = `Batches / ${name}, from ${b.supplier.name}, expires ${fullDate(b.expiryDate)}`;

/* ---------- A: the order page shape ---------- */
const pageA = (blocked) => screen({
  active: 'Batches',
  title: title(blocked),
  line: crumb,
  actions: btn('Print the list'),
  body: `<div style="display:grid;grid-template-columns:1fr 356px;gap:16px;flex:1;min-height:0">
<div style="display:flex;flex-direction:column;gap:16px;min-width:0">
<section style="background:#ff385c;color:#fff;border-radius:14px;overflow:hidden;flex:none"><div style="height:196px;display:flex;justify-content:space-between;align-items:flex-end;padding:0 24px">
<div style="padding-bottom:20px"><p style="font-weight:500">${blocked ? `Blocked by ${b.blockedBy.name} on ${date(b.blockedAt)}` : 'In the two warehouses'}</p><p style="font-size:48px;font-weight:600;line-height:1.15">${held} <span style="font-size:16px">${blocked ? 'pieces nobody can sell' : 'pieces'}</span></p><p>${blocked ? b.blockReason : `Received on ${b.firstGoodsReceipt.grnNumber}, ${received} pieces`}</p></div>
<div style="display:flex;gap:12px;align-items:flex-end">${tileRack('Dhaka', [['A-01-03', dk], ['Q-01', dq]], 170)}${tileRack('Chattogram', [['A-01-03', ck], ['Q-01', cq]], 170)}</div></div><div class="road"></div></section>
<section class="card"><h3>Where the ${received} pieces are</h3>${bar}</section>
<section class="card" style="flex:1"><h3>Shops that got it</h3>${shopRow}<p class="cs mu sep" style="padding-top:10px">${blocked ? 'Goods that come back go to quarantine first.' : 'If you block it, you can send these shops a recall email.'}</p></section></div>
<div style="display:flex;flex-direction:column;gap:16px;min-width:0">
<section class="card"><h3>${blocked ? 'Tell the shops' : 'Something wrong with it?'}</h3><p class="mu">${blocked ? `${shop.shop.name} still has ${shop.quantityKept} pieces. Send the recall, or allow the batch again.` : 'Blocking stops picking and selling in every warehouse.'}</p>
<div style="display:flex;justify-content:flex-end;gap:10px">${blocked ? btn('Allow it again') + btn('Send the recall', 'p') : btn('Block this batch', 'p')}</div></section>
<section class="card" style="flex:1"><h3>History</h3>${timeline(hist(blocked))}</section></div></div>`,
});

const reason = (t, on) => `<div class="ch${on ? ' on' : ''}" style="flex:1;padding:12px"><span class="dot"></span><b style="font-weight:600;font-size:13px">${t}</b></div>`;
const effect = (t) => `<p style="display:flex;gap:10px;align-items:center"><span style="color:#8a4b00">${icon.warn(16)}</span>${t}</p>`;
const what = `<div><p style="font-weight:500;margin-bottom:6px">What happened?</p><div class="area f">${b.blockReason}</div></div>`;
const effects = `${effect('Nobody can pick or sell it, in every warehouse.')}${effect('Reserved pieces move to another batch when there is one.')}`;
const letter = `<div class="sep" style="padding-top:12px;display:flex;justify-content:space-between;gap:12px"><span class="mu">To</span><b>${shop.shop.name}, ${shop.shop.email}</b></div><div><p style="font-weight:500;margin-bottom:6px">Message</p><div class="area f" style="min-height:92px">${msg}</div></div><p class="cs mu">Goods that come back go to quarantine first.</p>`;
const packTile = (count, cols, size = 26) => `<div class="tile" style="display:grid;grid-template-columns:repeat(${cols},${size}px);gap:4px;margin-bottom:12px">${row(name, count, size)}</div>`;

const winBlock = win({ title: `Block batch ${b.batchNumber}?`, line: `${name} from ${b.supplier.name}`, banner: banner('Pieces that stop selling', held, 'pieces', packTile(12, 6)),
  body: `<div style="display:flex;gap:10px">${reason('Quality problem', 1)}${reason('Wrong label or date')}${reason('Something else')}</div>${what}${effects}`, foot: btn('Cancel') + btn(`Block ${held} pieces`, 'p') });
const winBlocked = win({ title: 'Batch blocked', line: `${name}, batch ${b.batchNumber}`, banner: banner('Held in two warehouses', held, 'pieces', packTile(12, 6)),
  body: done(`${b.batchNumber} cannot be sold now`, `1 reservation moved to another batch. ${shop.shop.name} still has ${shop.quantityKept} pieces.`), foot: btn('Close') + btn('Write the recall email', 'p') });
const winRecall = win({ title: 'Recall email', line: `Check it, then send. Batch ${b.batchNumber}`, banner: banner(`With ${shop.shop.name}`, shop.quantityKept, 'pieces to bring back', `<div style="margin-bottom:10px">${shopArt(100)}</div>${packTile(9, 3, 22)}`),
  body: letter, foot: btn('Cancel') + btn('Send recall to 1 shop', 'p') });
const winSent = win({ title: 'Recall sent', line: `${name}, batch ${b.batchNumber}`, banner: banner('Shops emailed', 1, 'of 1 shop', `${truck(150, { a: '#fff', b: '#222', wheel: '#222' })}<div style="margin-bottom:8px">${shopArt(96)}</div>`),
  body: done(`${shop.shop.name} has the email`, `${shop.quantityKept} pieces to bring back. They go to quarantine first.`), foot: btn('Close', 'p') });

/* ---------- B: the road the batch took ---------- */
const stop = (label, count, note, art, hot) => `<section class="card" style="flex:1;padding:14px;gap:8px;align-items:center;text-align:center;${hot ? 'background:#fdecf0' : ''}"><div style="height:104px;display:flex;align-items:flex-end">${art}</div><h3>${label}</h3><p><b class="num" style="font-size:24px">${count}</b> <span class="cs mu">pieces</span></p><p class="cs mu">${note}</p></section>`;
const roadH = '<div style="height:14px;background:repeating-linear-gradient(90deg,transparent 0 14px,#fff 14px 42px,transparent 42px 56px) 0 50%/56px 3px repeat-x #222;border-radius:99px"></div>';
const pageB = (blocked) => screen({
  active: 'Batches',
  title: title(blocked),
  line: crumb,
  actions: blocked ? btn('Print the list') + btn('Allow it again') + btn('Send the recall', 'p') : btn('Print the list') + btn('Block this batch', 'p'),
  body: `<section class="card" style="flex-direction:row;align-items:center;gap:16px;padding:14px 20px;${blocked ? 'background:#ff385c;color:#fff' : ''}">${mk(name)}<div style="flex:1"><p style="font-size:20px;font-weight:600">${blocked ? `Blocked in every warehouse by ${b.blockedBy.name} on ${date(b.blockedAt)}` : `${held} pieces in the two warehouses`}</p><p>${blocked ? `${b.blockReason}. The pieces stay on their shelves.` : `Received on ${b.firstGoodsReceipt.grnNumber}. Nothing stops it from being sold.`}</p></div><p style="font-size:30px;font-weight:600">${held} <span style="font-size:14px">${blocked ? 'held' : 'in stock'}</span></p></section>
<section style="display:flex;flex-direction:column;gap:0;flex:none" class="card"><h3>Where it went, ${received} pieces from ${b.supplier.name}</h3><div style="display:flex;gap:12px">
${stop(b.supplier.name, back, 'Sent back on 22 November', truck(110, { a: '#ff385c', b: '#222', wheel: '#222' }))}
${stop('Dhaka', dk + dq, `${dk} on A-01-03, ${dq} on Q-01`, rack([['A-01-03', dk], ['Q-01', dq]], 170))}
${stop('Chattogram', ck + cq, `${ck} on A-01-03, ${cq} on Q-01`, rack([['A-01-03', ck], ['Q-01', cq]], 170))}
${stop(shop.shop.name, shop.quantityKept, `Kept of ${shop.quantitySent} on ${shop.salesOrder.soNumber}`, shopArt(100), blocked)}</div>${roadH}<p class="cs mu">${lost} more pieces are lost or missing: 2 found by count CNT-14, 1 did not arrive on TR-21.</p></section>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;flex:1;min-height:0">
<section class="card"><h3>Shops that got it</h3><div style="display:flex;justify-content:space-between;align-items:center"><div><p style="font-weight:600">${shop.shop.name}</p><p class="cs mu">${shop.shop.email}</p></div><p><b class="num" style="font-size:18px">${shop.quantityKept}</b> <span class="cs mu">kept</span></p></div>
<div style="display:flex;justify-content:space-between;align-items:center" class="sep"><p class="mu" style="padding-top:12px">Order ${shop.salesOrder.soNumber}</p><span style="margin-top:12px">${btn(`Call ${shop.shop.phone}`)}</span></div></section>
<section class="card" style="padding:14px 20px;gap:8px"><h3>History</h3>${timeline(hist(blocked), 3)}</section></div>`,
});

/* B's windows: the places on the left, the decision on the right */
const where = (rows) => `<div><p style="font-weight:500">${rows[0]}</p><p style="font-size:48px;font-weight:600;line-height:1.15">${rows[1]}</p><p>${rows[2]}</p></div>`;
const leftRacks = (top) => `${where(top)}<div style="display:flex;flex-direction:column;gap:10px">${tileRack('Dhaka', [['A-01-03', dk], ['Q-01', dq]], 262).replace('10px 10px 0 0', '10px')}${tileRack('Chattogram', [['A-01-03', ck], ['Q-01', cq]], 262).replace('10px 10px 0 0', '10px')}</div>`;
const leftShop = (top) => `${where(top)}<div style="display:flex;flex-direction:column;align-items:center;gap:14px">${shopArt(200)}<div class="tile" style="display:grid;grid-template-columns:repeat(9,24px);gap:4px">${row(name, shop.quantityKept, 24)}</div></div>`;
const choice = (t, sub, on) => `<div class="ch${on ? ' on' : ''}"><span class="dot"></span><div><p style="font-weight:600">${t}</p><p class="cs mu">${sub}</p></div></div>`;
const bBlock = split({ left: leftRacks(['Stops selling', held, 'pieces in two warehouses']), title: `Block batch ${b.batchNumber}?`, line: `${name} from ${b.supplier.name}`, height: 600,
  body: `${choice('Quality problem', 'Bad taste, damage or a supplier warning', 1)}${choice('Wrong label or date', 'What is printed is not right')}${choice('Something else', 'Write it below')}${what}${effects}`, foot: btn('Cancel') + btn(`Block ${held} pieces`, 'p') });
const bBlocked = split({ left: leftRacks(['Held', held, 'pieces stay on their shelves']), title: 'Batch blocked', line: `${name}, batch ${b.batchNumber}`, height: 600,
  body: `<div style="margin:auto 0">${done('Nobody can sell it now', '1 reservation moved to another batch.')}<div class="ch" style="margin-top:16px;justify-content:space-between"><div><p style="font-weight:600">${shop.shop.name} still has it</p><p class="cs mu">Order ${shop.salesOrder.soNumber}</p></div><p><b style="font-size:20px">${shop.quantityKept}</b> <span class="cs mu">pieces</span></p></div></div>`, foot: btn('Close') + btn('Write the recall email', 'p') });
const bRecall = split({ left: leftShop(['To bring back', shop.quantityKept, `pieces from ${shop.shop.name}`]), title: 'Recall email', line: 'Check it, then send', height: 600, body: letter, foot: btn('Cancel') + btn('Send recall to 1 shop', 'p') });
const bSent = split({ left: leftShop(['Emailed', '1 shop', shop.shop.name]), title: 'Recall sent', line: `${name}, batch ${b.batchNumber}`, height: 600,
  body: `<div style="margin:auto 0">${done(`${shop.shop.name} has the email`, `${shop.quantityKept} pieces to bring back. They go to quarantine first.`)}</div>`, foot: btn('Close', 'p') });

export default {
  ...shared,
  base: css + '.pk-bar h1{white-space:nowrap}',
  title: 'Batch detail and recall (12.5), MJ-2412',
  note: 'Sample records: no backend yet. Comes from Batches, Open batch. Block this batch opens the window, its result opens the recall email, then the sent page; Close stays on the batch page. Send the recall opens the same email. Allow it again opens the same window and asks why it is safe. Print the list prints the shops. Call dials the shop.',
  variants: [
    { name: 'A1: before blocking', html: pageA(false) },
    { name: 'A2: Block this batch, the question', html: dim(pageA(false), winBlock) },
    { name: 'A3: blocked, the result', html: dim(pageA(true), winBlocked) },
    { name: 'A4: the same page, blocked', html: pageA(true) },
    { name: 'A5: the recall email to check', html: dim(pageA(true), winRecall) },
    { name: 'A6: recall sent', html: dim(pageA(true), winSent) },
    { name: 'B1: the road the batch took', html: pageB(false) },
    { name: 'B2: Block this batch, the question', html: dim(pageB(false), bBlock) },
    { name: 'B3: blocked, the result', html: dim(pageB(true), bBlocked) },
    { name: 'B4: the same page, blocked', html: pageB(true) },
    { name: 'B5: the recall email to check', html: dim(pageB(true), bRecall) },
    { name: 'B6: recall sent', html: dim(pageB(true), bSent) },
  ],
};
