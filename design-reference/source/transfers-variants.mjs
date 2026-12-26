// 16.1 Transfers between warehouses, versions A and B.
import { banner, box, btn, css, day, done, mark, mock, opens, page, pk, sheet, sum, truck, white, win } from './stock-flow-kit.mjs';

const all = mock('transfers');
const by = (n) => all.find((t) => t.transferNumber === n);
const [draft, road, d21] = [by('TR-25'), by('TR-24'), by('TR-21')];
const sug = mock('transfers.suggestions')[0];
const pieces = (t) => sum(t.items, (i) => i.quantitySent);
const good = (t) => sum(t.items, (i) => i.quantityReceivedGood ?? 0);
const mix = (t, n = 12) => Array.from({ length: n }, (_, i) => t.items[i % t.items.length].product.name);
const states = { DRAFT: ['Not sent', ''], IN_TRANSIT: ['On the way', 'pink'], RECEIVED: ['Arrived', 'green'], RECEIVED_WITH_DIFFERENCE: ['With a difference', 'amber'], CANCELLED: ['Cancelled', ''] };
const chip = (t) => `<span class="chip ${states[t.status][1]}">${states[t.status][0]}</span>`;
const way = (t) => `${t.fromWarehouse.name} to ${t.toWarehouse.name}`;

// Two warehouses and the road between them, the truck at `at` percent.
const route = (from, to, at) => `<div><div style="position:relative;height:46px"><div style="position:absolute;left:${at}%;bottom:0;transform:translateX(-50%)">${truck(68, { a: '#ff385c', b: '#222', wheel: '#222' })}</div></div><div class="road" style="border-radius:8px;height:12px"></div><div class="rw sb" style="margin-top:6px"><p class="f1">${from}</p><p class="f1">${to}</p></div></div>`;

/* ---------- A: a good idea first ---------- */
const idea = `<section class="pn" style="overflow:hidden;flex:none">
<div class="rw sb" style="padding:14px 28px"><div><h2 class="t22">A better place for these goods</h2><p class="mu">${sug.product.name}, batch ${sug.batch.batchNumber}, expires 14 Jan 2027</p></div><div class="acts">${btn('Not now')}${btn('Make this transfer', 'p')}</div></div>
${banner({ label: `Move to ${sug.toWarehouse.name}`, big: sug.suggestedQuantity, of: `of ${sug.available} in ${sug.fromWarehouse.name}`, art: `${white(150)}<div style="margin-bottom:4px">${box(Array(12).fill(sug.product.name))}</div>` })}
<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:14px 28px"><div class="ln">${mark(sug.product.name)}<div style="flex:1"><p class="f1">${sug.fromWarehouse.name}</p><p class="cs mu">Sells slowly here</p></div><p class="k">${sug.dailySalesFrom}</p><span class="cs mu">a day</span></div><div class="ln on">${mark(sug.product.name)}<div style="flex:1"><p class="f1">${sug.toWarehouse.name}</p><p class="cs mu">Sells faster here</p></div><p class="k">${sug.dailySalesTo}</p><span class="cs mu">a day</span></div></div></section>`;
const lines = (t) => `<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${t.items.map((i) => `<div class="ln" style="padding:8px 10px">${mark(i.product.name, 34)}<p class="cs" style="flex:1">${i.product.name}</p><b>${i.quantitySent}</b></div>`).join('')}</div>`;
const tCard = (t, head, extra, acts) => `<section class="pn pd"><div class="rw sb"><div><h3>${head}</h3><p class="cs mu">${t.transferNumber}, ${pieces(t)} pieces, ${t.items.length} products</p></div>${chip(t)}</div>${extra}${lines(t)}<div class="acts" style="margin-top:auto">${acts}</div></section>`;
const past = all.filter((t) => !['DRAFT', 'IN_TRANSIT'].includes(t.status));
const before = `<section class="pn pd" style="gap:8px"><div class="rw sb"><h3>Before</h3>${btn(`See all ${all.length}`).replace('class="b ', 'class="b sm ')}</div>${past.slice(0, 5).map((t) => `<div class="ln" style="padding:8px 12px"><div style="flex:1;min-width:0"><p class="f1">${t.transferNumber}</p><p class="cs mu">${way(t)}</p><p class="cs mu">${day(t.createdAt)}, ${pieces(t)} pieces</p></div>${chip(t)}</div>`).join('')}</section>`;
const screenA = page({ active: 'Transfers', line: 'Stock moving between your warehouses', actions: btn('New transfer'),
  body: `${idea}<div style="display:grid;grid-template-columns:1fr 1fr .8fr;gap:16px;flex:1;min-height:0">${tCard(road, 'On the way', route(road.fromWarehouse.name, road.toWarehouse.name, 55), btn('Receive goods', 'p'))}${tCard(draft, 'Not sent yet', route(draft.fromWarehouse.name, draft.toWarehouse.name, 8), btn('Cancel transfer') + btn('Send it', 'p'))}${before}</div>` });

/* ---------- A opens: receive ---------- */
const count = (l, v) => `<div style="width:64px;text-align:center"><p class="cs mu">${l}</p><div class="fd"><i style="height:36px;justify-content:center;padding:0">${v}</i></div></div>`;
const receive = win({ title: `Receive ${road.transferNumber}`, line: `Count the goods at ${road.toWarehouse.name}`,
  top: banner({ label: 'Counted good', big: pieces(road), of: `of ${pieces(road)} sent`, art: white(130), h: 112 }),
  body: road.items.map((i) => `<div class="ln">${mark(i.product.name, 38)}<div style="flex:1;min-width:0"><p class="f1">${i.product.name}</p><p class="cs mu">${i.quantitySent} sent</p></div>${count('Good', i.quantitySent)}${count('Damaged', 0)}${count('Missing', 0)}</div>`).join(''),
  foot: btn('Cancel') + btn('Confirm receipt', 'p') });
const received = win({ title: `Receive ${road.transferNumber}`, line: way(road),
  body: done(`${road.transferNumber} has arrived`, 'Everything arrived, so there is no difference to report.', [['Added to Chattogram', `${pieces(road)} pieces`], ['Damaged, to quarantine', '0'], ['Missing', '0']]),
  foot: btn('Done', 'p') });
const openA = opens([['Receive goods: count, then confirm', receive], ['The result. Send it and Cancel transfer open the same kind of window', received]]);

/* ---------- B: list beside one transfer ---------- */
const row = (t) => `<div class="ln${t === road ? ' on' : ''}" style="padding:9px 12px"><div style="flex:1;min-width:0"><p class="f1">${t.transferNumber}, ${pieces(t)} pieces</p><p class="cs mu">${way(t)}</p></div>${chip(t)}</div>`;
const list = `<section class="pn pd" style="gap:8px"><div class="ln" style="background:#fdecf0;flex-direction:column;align-items:stretch;gap:8px"><p class="f1">Move ${sug.suggestedQuantity} ${sug.product.name} to ${sug.toWarehouse.name}</p><p class="cs mu">Sells ${sug.dailySalesTo} a day there, ${sug.dailySalesFrom} here. Expires 14 Jan 2027.</p><div class="acts">${btn('Not now').replace('class="b ', 'class="b sm ')}${btn('Make this transfer').replace('class="b ', 'class="b sm ')}</div></div>
${[draft, road, ...past.slice(0, 5)].map(row).join('')}<p class="cs mu" style="margin-top:auto;text-align:right">Showing 7 of ${all.length}</p></section>`;
const step = (t, s, on) => `<div class="ln" style="flex:1"><span class="chip ${on ? 'pink' : ''}">${t}</span><p class="cs">${s}</p></div>`;
const detail = `<section class="pn" style="overflow:hidden;display:flex;flex-direction:column">
<div class="rw sb" style="padding:16px 28px"><div><h2 class="t22">${road.transferNumber}, ${way(road)}</h2><p class="mu">Sent by ${road.sentBy.name} on ${day(road.sentAt)}</p></div>${chip(road)}</div>
${banner({ label: 'On the road', big: pieces(road), of: 'pieces', h: 150, art: `<p class="f1" style="padding-bottom:6px">Dhaka</p>${white(170)}<div style="margin-bottom:4px">${box(mix(road))}</div><p class="f1" style="padding-bottom:6px">Chattogram</p>` })}
<div style="display:flex;gap:12px;padding:16px 28px 0">${step('Draft', `Made by ${road.createdBy.name}`, false)}${step('On the way', `${day(road.sentAt)}, ${road.sentBy.name}`, true)}${step('Arrived', 'Waiting for the count', false)}</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:16px 28px;flex:1">${road.items.map((i) => `<div class="soft pd" style="justify-content:space-between;gap:8px"><div class="rw" style="gap:12px">${mark(i.product.name)}<div style="flex:1"><h3>${i.product.name}</h3><p class="cs mu">${i.batch ? `Batch ${i.batch.batchNumber}, ` : ''}from shelf ${i.fromShelf.code}</p></div><p class="k">${i.quantitySent}</p></div><div style="display:flex;flex-wrap:wrap;gap:3px">${Array.from({ length: i.quantitySent }, () => pk(i.product.name, 20)).join('')}</div></div>`).join('')}</div>
<div class="rw sb" style="padding:0 28px 18px"><p class="cs mu">These pieces belong to neither warehouse until they are received.</p>${btn('Receive goods', 'p')}</div></section>`;
const screenB = page({ active: 'Transfers', line: 'Stock moving between your warehouses', actions: btn('New transfer'), body: `<div style="display:grid;grid-template-columns:330px 1fr;gap:16px;flex:1;min-height:0">${list}${detail}</div>` });

/* ---------- B opens: new transfer ---------- */
const field = (l, v) => `<div class="fd" style="flex:1"><span>${l}</span><i>${v}</i></div>`;
const create = win({ title: 'New transfer', line: 'Only goods that are free to move are offered',
  body: `<div class="rw" style="gap:12px">${field('From', 'Dhaka')}${field('To', 'Chattogram')}</div>${draft.items.map((i) => `<div class="ln">${mark(i.product.name, 38)}<div style="flex:1;min-width:0"><p class="f1">${i.product.name}</p><p class="cs mu">Batch ${i.batch.batchNumber}</p></div><div class="fd" style="width:90px"><i style="height:36px">${i.quantitySent}</i></div></div>`).join('')}<div class="acts">${btn('Add product').replace('class="b ', 'class="b sm ')}</div>`,
  foot: btn('Cancel') + btn('Save draft', 'p') });
const saved = win({ title: 'New transfer', line: 'Dhaka to Chattogram',
  body: done(`${draft.transferNumber} is saved as a draft`, 'Nothing has left the warehouse yet.', [['Products', draft.items.length], ['Pieces', pieces(draft)], ['Next step', 'Send it']]),
  foot: btn('Done', 'p') });
const openB = opens([['New transfer: choose what moves', create], ['The result. Make this transfer ends on this page too', saved]]);

export default sheet({
  section: 'transfers',
  title: '16.1 Transfers between warehouses, version A and version B',
  note: 'Sample records: no backend yet. From: Stock, Transfers. / A: Make this transfer saves a draft; Receive goods opens the count; Send it and Cancel ask first; See all opens the table. / B: a row shows that transfer; New transfer opens its window; Receive goods opens the same count as A.',
  variants: [
    { name: 'A. A good idea first', css, html: screenA },
    { name: 'A. What it opens: receive', css, html: openA },
    { name: 'B. List beside one transfer', css, html: screenB },
    { name: 'B. What it opens: new transfer', css, html: openB },
  ],
});
