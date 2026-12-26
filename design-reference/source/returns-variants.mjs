// 16.3 Returns and quarantine, versions A and B.
import { banner, box, btn, css, day, done, mark, mock, opens, page, pk, sheet, sum, win } from './stock-flow-kit.mjs';

const all = mock('returns');
const q = mock('quarantine');
const waiting = all.filter((r) => r.status === 'IN_QUARANTINE');
const total = sum(q, (x) => x.quantity);
const why = { DAMAGED: 'Damaged', NOT_ORDERED: 'Not wanted', NOT_WANTED: 'Not wanted', WRONG_PRODUCT: 'Wrong product', EXPIRED: 'Expired', OTHER: 'Another reason' };
const from = { SHOP_RETURN: 'Shop return', TRANSFER: 'Transfer', RECEIVING: 'Receiving' };
const mango = q.find((x) => x.sourceNumber === 'RET-34');
const taka = (n) => `BDT ${Number(n).toLocaleString('en-US')}`;
const small = (label) => btn(label).replace('class="b ', 'class="b sm ');
const packs = (name, n, size = 22) => `<div style="display:flex;flex-wrap:wrap;gap:4px">${Array.from({ length: n }, () => pk(name, size)).join('')}</div>`;
const choice = (title, text, on) => `<div class="soft${on ? ' on' : ''}" style="padding:14px 16px;display:flex;flex-direction:column;gap:4px"><p class="f1" style="font-size:16px">${title}</p><p class="cs mu">${text}</p></div>`;
const choices = (n, cost, style = '') => `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;${style}">${choice('Send back', 'The pieces go back to the supplier.', false)}${choice('Put on the shelf', `${n} pieces can be sold again.`, true)}${choice('Throw away', `${taka(cost)} of stock is lost.`, false)}</div>`;
const shelfField = `<div class="fd"><span>Which shelf</span><i>A-01-03</i></div>`;

/* ---------- A: one by one ---------- */
const name = mango.product.name;
const one = `<section class="pn" style="overflow:hidden;display:flex;flex-direction:column">
<div class="rw sb" style="padding:16px 28px"><div><h2 class="t22">What happens to these?</h2><p class="mu">1 of ${q.length}</p></div><div class="acts">${small('Previous')}${small('Next')}</div></div>
${banner({ label: name, big: mango.quantity, of: 'pieces in quarantine', h: 170, art: box(Array(mango.quantity).fill(name), 72, 2) })}
<div style="padding:18px 28px;display:flex;flex-direction:column;gap:16px;flex:1">
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">${[['Came from', 'RET-34, Karim Store'], ['Why', 'Damaged'], ['Batch', `${mango.batch.batchNumber}, expires 30 Jun 2027`]].map(([l, v]) => `<div class="ln"><div><p class="cs mu">${l}</p><p class="f1">${v}</p></div></div>`).join('')}</div>
${choices(mango.quantity, mango.quantity * mango.unitCost)}<div style="width:320px">${shelfField}</div>
<div class="rw sb" style="margin-top:auto"><p class="mu">${mango.quantity} ${name} go back on shelf A-01-03 in ${mango.warehouse.name}.</p>${btn('Put on the shelf', 'p')}</div></div></section>`;
const next = `<section class="pn pd" style="gap:8px"><h3>Then</h3>${q.filter((x) => x !== mango).map((x) => `<div class="ln" style="padding:9px 12px">${mark(x.product.name, 36)}<div style="flex:1;min-width:0"><p class="cs f1">${x.product.name}</p><p class="cs mu">${x.sourceNumber}, ${x.warehouse.name}</p></div><b class="k">${x.quantity}</b></div>`).join('')}<p class="cs mu" style="margin-top:auto">${total} pieces wait in all.</p></section>`;
const screenA = page({ active: 'Returns', line: 'Returned pieces wait here until you decide', actions: btn('Record a return'), body: `<div style="display:grid;grid-template-columns:1fr 320px;gap:16px;flex:1;min-height:0">${one}${next}</div>` });

/* ---------- A opens: decide ---------- */
const ask = win({ title: 'Put these back on the shelf?', line: `RET-34, Karim Store`,
  top: banner({ label: 'Back to sell', big: mango.quantity, of: 'pieces', h: 112, art: box(Array(2).fill(name), 44, 2) }),
  body: `<div class="ln">${mark(name)}<div><p class="f1">${name}</p><p class="cs mu">Batch ${mango.batch.batchNumber}, damaged</p></div></div>${shelfField}`, foot: btn('Back') + btn('Put on the shelf', 'p') });
const put = win({ title: 'Put these back on the shelf?', line: 'RET-34, Karim Store',
  body: done('Back on shelf A-01-03', 'The pieces can be sold again.', [['Product', name], ['Pieces', mango.quantity], ['Warehouse', mango.warehouse.name], ['Decided by', 'Karim Ahmed'], ['Still waiting', `${total - mango.quantity} pieces`]]), foot: btn('Next one', 'p') });
const openA = opens([['The button names the choice and asks first', ask], ['The result. Send back and Throw away work the same way', put]]);

/* ---------- B: the quarantine shelf ---------- */
const places = [...q.reduce((m, x) => m.set(x.sourceNumber, [...(m.get(x.sourceNumber) ?? []), x]), new Map())];
const shop = (n) => all.find((r) => r.returnNumber === n)?.shop.name ?? (n === 'RET-34' ? 'Karim Store' : '');
const top = `<section class="pn" style="overflow:hidden;flex:none">${banner({ label: 'In quarantine', big: total, of: 'pieces wait for a decision', h: 138, art: `<div style="background:#fff;border-radius:10px;padding:10px 14px;display:flex;flex-direction:column;gap:6px">${['Dhaka', 'Chattogram'].map((w) => `<div style="display:flex;gap:4px;align-items:flex-end;border-bottom:3px solid #e6e6e6;padding-bottom:2px">${q.filter((x) => x.warehouse.name === w).flatMap((x) => Array(x.quantity).fill(x.product.name)).map((n) => pk(n, 26)).join('')}<span style="margin-left:auto;padding-left:14px;font-size:12px;font-weight:600;color:#222">${w}</span></div>`).join('')}</div>` })}</section>`;
const card = ([no, rows], k) => `<div class="soft pd" style="gap:10px;padding:14px 16px"><div class="rw sb"><div><h3>${no}${shop(no) ? `, ${shop(no)}` : ''}</h3><p class="cs mu">${from[rows[0].sourceType]}, ${rows[0].warehouse.name}</p></div></div>${rows.map((x) => `<div class="rw" style="gap:10px">${mark(x.product.name, 34)}<div style="flex:1;min-width:0"><p class="cs f1">${x.product.name}</p>${packs(x.product.name, x.quantity, 14)}</div><b>${x.quantity}</b></div>`).join('')}<div class="acts" style="margin-top:auto">${btn('Decide', k ? '' : 'p').replace('class="b ', 'class="b sm ')}</div></div>`;
const done_ = all.filter((r) => r.status === 'DECIDED').slice(0, 7);
const how = { PUT_BACK: ['Put back', 'green'], DISPOSE: ['Thrown away', ''], RETURN_TO_SUPPLIER: ['Sent back', 'amber'] };
const past = `<section class="pn pd" style="gap:8px"><h3>Decided</h3>${done_.map((r) => `<div class="ln" style="padding:8px 12px"><div style="flex:1;min-width:0"><p class="cs f1">${r.returnNumber}, ${r.shop.name}</p><p class="cs mu">${day(r.createdAt)}, credit ${taka(r.creditAmount)}</p></div><span class="chip ${how[r.items[0].decision.disposition][1]}">${how[r.items[0].decision.disposition][0]}</span></div>`).join('')}<div class="acts" style="margin-top:auto">${small(`See all ${all.length} returns`)}</div></section>`;
const screenB = page({ active: 'Returns', line: 'Returned pieces wait here until you decide', actions: btn('Record a return'), body: `${top}<div style="display:grid;grid-template-columns:1fr 340px;gap:16px;flex:1;min-height:0"><section class="pn pd" style="min-height:0"><h3>Waiting for your decision</h3><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;grid-auto-rows:1fr;flex:1">${places.map(card).join('')}</div></section>${past}</div>` });

/* ---------- B opens: record a return ---------- */
const r = waiting.find((x) => x.returnNumber === 'RET-44');
const item = r.items[0];
const field = (l, v) => `<div class="fd"><span>${l}</span><i>${v}</i></div>`;
const record = win({ title: 'Record a return', line: 'The pieces go to quarantine',
  body: `${field('Order number', r.salesOrder.soNumber)}${field('Product and batch', `${item.product.name}, batch ${item.batch.batchNumber}`)}${field('Pieces returned', item.quantity)}<div class="fd"><span>Reason</span><div style="display:flex;gap:8px;flex-wrap:wrap">${['Damaged', 'Not wanted', 'Wrong product', 'Expired', 'Another reason'].map((t) => `<span class="chip ${t === why[item.reason] ? 'pink' : ''}" style="height:36px">${t}</span>`).join('')}</div></div>`,
  foot: btn('Cancel') + btn('Record return', 'p') });
const recorded = win({ title: 'Record a return', line: `${r.salesOrder.soNumber}, ${r.shop.name}`,
  body: done(`${r.returnNumber} is in quarantine`, 'A manager decides what happens to it.', [['Product', item.product.name], ['Pieces', item.quantity], ['Credit to the shop', taka(r.creditAmount)], ['Warehouse', r.warehouse.name]]), foot: btn('Done', 'p') });
const openB = opens([['Record a return', record], ['The result', recorded]]);

export default sheet({
  section: 'returns',
  title: '16.3 Returns and quarantine, version A and version B',
  note: 'Sample records: no backend yet. From: Stock, Returns. / A: pick a choice, the pink button asks first, then shows the result and the next one; Previous and Next move through the queue. / B: Decide opens the same choices as A for that return; Record a return opens its window; See all opens every return.',
  variants: [
    { name: 'A. One by one', css, html: screenA },
    { name: 'A. What it opens: the decision', css, html: openA },
    { name: 'B. The quarantine shelf', css, html: screenB },
    { name: 'B. What it opens: record a return', css, html: openB },
  ],
});
