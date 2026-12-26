// "Receive PO-7" from the dashboard: counting what came from the supplier, and the result.
// Words and behaviour follow src/modules/company/receiving. PO-7 figures come from assets/flow-data.json;
// the counted numbers (2 damaged flour) are an example of what a person would type.
import fs from 'node:fs';
import { P, pack, tile, truck } from './app-dash-kit.mjs';

const shot = `data:image/png;base64,${fs.readFileSync(new URL('../assets/dashboard-now.png', import.meta.url)).toString('base64')}`;
const who = 'Golden Grain Mills';
const sub = 'PO-7 from Golden Grain Mills';
const rice = P.rice.name;
const flour = P.flour.name;

const svg = (d, s = 18, w = 2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const X = (s) => svg('M6 6l12 12M18 6L6 18', s);
const tick = (s) => svg('M5 12.5l4.5 4.5L19 7.5', s, 2.6);
const phone = svg('M5 4h4l1.500 5-2.500 1.500a12 12 0 0 0 5.500 5.500L15 13.500l5 1.500v4a1.500 1.500 0 0 1-1.500 1.500A15 15 0 0 1 3.500 5.500 1.500 1.500 0 0 1 5 4z', 17, 1.8);
const print = svg('M7 8V3h10v5M7 17H4v-7h16v7h-3M7 14h10v7H7z', 17, 1.8);
const plus = svg('M12 5v14M5 12h14', 16);

const btn = (t, kind = '', extra = '') => `<span class="b ${kind}" style="${extra}">${t}</span>`;
const field = (label, value, { ph = false, w = '', suffix = '' } = {}) => `<label class="fd" style="${w}"><span>${label}</span><i class="${ph ? 'ph' : ''}">${value}${suffix ? `<em>${suffix}</em>` : ''}</i></label>`;
const step = (v, tone = '') => `<span class="st ${tone}"><i>&minus;</i><b>${v}</b><i>+</i></span>`;
const flow = (now) => `<ol class="fl">${['Count', 'Check', 'Saved'].map((t, i) => {
  const n = i + 1;
  const done = n < now || now === 3;
  return `<li class="${n === now ? 'now' : ''} ${done ? 'done' : ''}"><i>${done ? tick(13) : n}</i>${t}</li>`;
}).join('')}</ol>`;
const head = (title, desc = sub, right = '') => `<header class="mh"><div><h2>${title}</h2><p class="mu">${desc}</p></div><div class="rw" style="gap:12px">${right}<span class="cl">${X(18)}</span></div></header>`;
const modal = (w, h, body, style = '') => `<div class="bg"><div class="md" style="width:${w}px;${h ? `height:${h}px;` : ''}${style}">${body}</div></div>`;
const foot = (left, right) => `<footer class="ft">${left}<span class="sp"></span>${right}</footer>`;

/* 1: the app's own three steps, count page */
const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'Clear', '0', svg('M9 6h11v12H9l-6-6zM12 9.500l5 5M17 9.500l-5 5', 22, 1.8)];
const v1 = modal(960, 0, `${head('Count the delivery', `${sub}, 2 of 2`)}
<div class="bd" style="gap:18px">${flow(1)}
<div class="rw" style="gap:24px;align-items:stretch">
<div class="col" style="flex:1;gap:16px">
<div class="rw" style="gap:16px">${tile('flour', 72)}<div><p class="kf">${flour}</p><p class="mu">FLOUR-01, goes to shelf A-01</p></div></div>
<div class="col" style="align-items:center;gap:4px;padding:6px 0"><p class="mu" style="font-size:16px">How many pieces came?</p><p style="font-size:104px;font-weight:600;line-height:1.1;letter-spacing:-.02em">100</p><p class="ok rw" style="gap:8px">${tick(16)}Same as still expected</p></div>
<div class="rw" style="gap:12px">${field('Batch number on the carton', 'B-O-7-2', { w: 'flex:1' })}${field('Expiry date', '23 Aug 2027', { w: 'flex:1' })}</div>
<p class="mu">Nothing is saved yet. You check the quality next.</p></div>
<div style="width:336px;background:#f7f7f7;border-radius:14px;padding:12px;display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${keys.map((k) => `<span class="ky" style="${k === 'Clear' ? 'font-size:15px' : ''}">${k}</span>`).join('')}</div>
</div></div>
${foot(btn('Save for later'), btn('Next: check quality', 'p'))}`);

/* 2: right drawer, both products in one scroll */
const card = (k, name, shelf, exp, came, bad, batch, date, note) => `<section class="pn" style="padding:16px;display:flex;flex-direction:column;gap:14px">
<div class="rw" style="gap:12px">${tile(k, 52)}<div style="flex:1"><p class="kf" style="font-size:18px">${name}</p><p class="mu">${exp} still expected, goes to shelf ${shelf}</p></div>${note}</div>
<div class="rw" style="justify-content:space-between"><span>Pieces that came</span>${step(came)}</div>
<div class="rw" style="justify-content:space-between"><span>Damaged</span>${step(bad, bad ? 'bad' : '')}</div>
<div class="rw" style="gap:10px">${field('Batch number', batch, { w: 'flex:1' })}${field('Expiry date', date, { w: 'flex:1' })}</div></section>`;
const v2 = `<div class="bg" style="justify-content:flex-end"><aside class="dr">${head('Receive PO-7', `${who}, expected today`, btn(`${phone}Call`, 'sm'))}
<div class="bd" style="gap:14px;flex:1">
${card('rice', rice, 'A-04', 40, 40, 0, 'B-O-7-1', '20 Jan 2027', `<span class="tag g">All good</span>`)}
${card('flour', flour, 'A-01', 100, 100, 2, 'B-O-7-2', '23 Aug 2027', `<span class="tag r">2 damaged</span>`)}
${field('What is wrong? (optional)', 'Crushed cartons', { ph: true })}
</div>
<div style="padding:12px 24px 0;border-top:1px solid #ebebeb"><p><b class="kf" style="font-size:18px">138 good</b> and <b class="bad" style="font-size:18px">2 damaged</b></p></div>
<footer class="ft" style="border:0">${btn('Save for later')}<span class="sp"></span>${btn('Save the receipt', 'p')}</footer></aside></div>`;

/* 3: the truck is unloaded onto the bay */
const stack = (k, n, per, size = 34) => `<div style="display:grid;grid-template-columns:repeat(${per},${size}px);gap:2px">${Array.from({ length: n }, () => pack(k, size)).join('')}</div>`;
const bay = (k, name, got, exp, note, batch, date) => `<section class="pn" style="flex:1;padding:16px 18px;display:flex;flex-direction:column;gap:12px">
<div class="rw" style="gap:12px">${tile(k, 48)}<div style="flex:1"><p style="font-weight:600;font-size:16px">${name}</p><p class="mu">${exp} still expected</p></div>${step(got)}</div>
<div style="height:96px;display:flex;align-items:flex-end;border-bottom:8px solid #222;padding:0 8px">${stack(k, k === 'rice' ? 16 : 40, k === 'rice' ? 8 : 20, k === 'rice' ? 40 : 24)}</div>
<p class="rw ${note[1]}" style="gap:8px;font-weight:600">${note[0]}</p><div class="rw" style="gap:10px">${field('Batch number on the carton', batch, { w: 'flex:1' })}${field('Expiry date', date, { w: 'flex:1' })}</div></section>`;
const v3 = modal(1180, 0, `${head('Count the delivery', `${sub}, expected today`)}
<div style="background:#ff385c;height:232px;position:relative;overflow:hidden;color:#fff">
<div style="position:absolute;left:32px;top:24px"><p style="font-size:16px;font-weight:600">Off the truck</p><p style="font-size:64px;font-weight:600;line-height:1.1">140 <span style="font-size:22px">of 140 pieces</span></p></div>
<div style="position:absolute;right:330px;bottom:14px">${truck(300, { a: '#222', b: '#fff', wheel: '#fff' })}</div>
<div style="position:absolute;right:40px;bottom:30px;display:grid;grid-template-columns:repeat(5,44px);gap:4px;background:#fff;border-radius:14px;padding:12px">${['rice', 'rice', 'flour', 'flour', 'flour', 'rice', 'flour', 'flour', 'flour', 'flour'].map((k) => pack(k, 44)).join('')}</div>
<div style="position:absolute;left:0;right:0;bottom:0;height:30px;background:#222"><div style="margin:13px 0 0;height:4px;background:repeating-linear-gradient(90deg,#fff 0 28px,transparent 28px 56px)"></div></div></div>
<div class="bd" style="gap:14px"><div class="rw" style="gap:14px;align-items:stretch">
${bay('rice', rice, 40, 40, [`${tick(16)}Same as still expected`, 'ok'], 'B-O-7-1', '20 Jan 2027')}
${bay('flour', flour, 100, 100, [`${tick(16)}Same as still expected`, 'ok'], 'B-O-7-2', '23 Aug 2027')}</div></div>
${foot(btn('Save for later'), btn('Next: check quality', 'p'))}`);

/* 4: tap the damaged sacks */
const marked = new Set([37, 38]);
const grid = `<div style="display:grid;grid-template-columns:repeat(10,1fr);gap:6px">${Array.from({ length: 100 }, (_, i) => `<span class="sq" style="${marked.has(i) ? 'background:#c50000;color:#fff' : `background:${P.flour.s}`}">${marked.has(i) ? X(22) : pack('flour', 32)}</span>`).join('')}</div>`;
const v4 = modal(1080, 0, `${head('Check the quality', `${sub}, 2 of 2`)}
<div class="bd" style="gap:16px">${flow(2)}
<div class="rw" style="gap:28px;align-items:flex-start">
<div style="width:590px"><p class="mu" style="margin-bottom:10px">Every square is one piece. Tap the damaged ones.</p>${grid}</div>
<div class="col" style="flex:1;gap:14px">
<div class="rw" style="gap:12px">${tile('flour', 48)}<div><p style="font-weight:600;font-size:16px">${flour}</p><p class="mu">Batch B-O-7-2</p></div></div>
<div class="rw" style="gap:12px"><div class="nb" style="background:#f2f2f2"><b>98</b><span>good</span></div><div class="nb" style="background:#fde8e8;color:#b00000"><b>2</b><span>damaged</span></div></div>
<div class="rw" style="gap:10px">${btn('All are good', '', 'flex:1')}${btn('Clear', '', 'flex:1')}</div>
${field('What is wrong? (optional)', 'Crushed cartons', { ph: true })}
<p class="lk rw" style="gap:6px">${plus}Another batch of this product</p></div></div></div>
${foot(btn('Back to count'), btn('Save the receipt', 'p'))}`);

/* 5: one delivery sheet, everything on one page */
const row = (k, name, sku, shelf, exp, came, bad, good, batch, date) => `<tr><td><div class="rw" style="gap:12px">${tile(k, 52)}<div><b style="font-weight:600;font-size:16px">${name}</b><p class="mu">${sku}, shelf ${shelf}</p></div></div></td><td class="num">${exp}</td><td><span class="in">${came}</span></td><td><span class="in ${bad ? 'r' : ''}">${bad}</span></td><td class="num" style="font-size:20px">${good}</td><td><span class="in w">${batch}</span></td><td><span class="in w">${date}</span></td></tr>`;
const v5 = modal(1240, 0, `${head('Count the delivery', `${sub}, Dhaka Main`, btn(`${print}Print a count sheet`, 'sm') + btn(`${phone}Call`, 'sm'))}
<div class="bd" style="gap:18px">
<table><thead><tr><th>Product</th><th class="num">Expected</th><th>Came</th><th>Damaged</th><th class="num">Good</th><th>Batch number</th><th>Expiry date</th></tr></thead>
<tbody>${row('rice', rice, 'RICE-01', 'A-04', 40, 40, 0, 40, 'B-O-7-1', '20 Jan 2027')}${row('flour', flour, 'FLOUR-01', 'A-01', 100, 100, 2, 98, 'B-O-7-2', '23 Aug 2027')}
<tr class="tot"><td>Total</td><td class="num">140</td><td style="padding-left:28px">140</td><td class="bad" style="padding-left:28px">2</td><td class="num" style="font-size:22px">138</td><td></td><td></td></tr></tbody></table>
<div class="rw" style="gap:16px;align-items:flex-end">${field('What is wrong? (optional)', 'Crushed cartons', { ph: true, w: 'width:460px' })}<span class="sp"></span><p class="mu">BDT 22,616 will be owed to ${who} for the good pieces.</p></div></div>
${foot(btn('Save for later'), btn('Save the receipt', 'p'))}`);

/* 6: three places the goods can end up */
const item = (k, name, n, note) => `<div class="rw" style="gap:12px;background:#fff;border:1px solid #ddd;border-radius:14px;padding:12px">${tile(k, 48)}<div style="flex:1"><b style="font-weight:600">${name}</b><p class="mu">${note}</p></div><b class="kf">${n}</b></div>`;
const col = (title, total, color, bg, text, body) => `<section style="flex:1;border-radius:14px;background:${bg};padding:16px;display:flex;flex-direction:column;gap:12px;border-top:6px solid ${color}">
<div class="rw" style="justify-content:space-between"><p class="kf">${title}</p><p style="font-size:44px;font-weight:600;line-height:1;color:${color}">${total}</p></div><p class="mu" style="min-height:40px">${text}</p>${body}</section>`;
const v6 = modal(1180, 0, `${head('Sort what arrived', `${sub}, 140 pieces expected`)}
<div class="bd" style="gap:16px">
<div class="rw" style="gap:32px"><div class="rw" style="gap:12px">${tile('rice', 40)}<span>Rice that came</span>${step(40)}</div><div class="rw" style="gap:12px">${tile('flour', 40)}<span>Flour that came</span>${step(100)}</div></div>
<div class="rw" style="gap:14px;align-items:stretch">
${col('Good', 138, '#222', '#f7f7f7', 'Waits in the receiving area until it is on a shelf.', item('rice', rice, 40, 'Batch B-O-7-1, expires 20 Jan 2027') + item('flour', flour, 98, 'Batch B-O-7-2, expires 23 Aug 2027'))}
${col('Damaged', 2, '#c50000', '#fdf1f1', 'Goes to quarantine. The owner or a manager decides.', item('flour', flour, 2, 'Batch B-O-7-2') + `<div class="rw" style="justify-content:space-between;padding:0 4px"><span>Damaged flour</span>${step(2, 'bad')}</div>` + field('What is wrong? (optional)', 'Crushed cartons', { ph: true }))}
${col('Still to come', 2, '#c01240', '#fdecf0', `${who} still owes these. The order stays open.`, item('flour', flour, 2, 'Damaged ones do not count') + `<p class="mu" style="padding:0 4px">Rice: everything expected has come.</p>`)}
</div></div>
${foot(btn('Save for later'), btn('Save the receipt', 'p'))}`);

/* 7: result as the goods receipt paper */
const fact = (k, v) => `<div><p class="mu" style="font-size:12px">${k}</p><p style="font-weight:600">${v}</p></div>`;
const paperRow = (k, name, batch, e, a, g, d) => `<tr><td><div class="rw" style="gap:10px">${tile(k, 40)}<div>${name}<p class="mu" style="font-size:12px">${batch}</p></div></div></td><td class="num">${e}</td><td class="num">${a}</td><td class="num">${g}</td><td class="num ${d ? 'bad' : ''}">${d}</td></tr>`;
const v7 = modal(1080, 0, `${head('GRN-4', 'Saved')}
<div class="bd" style="gap:16px">${flow(3)}
<div class="rw" style="gap:20px;align-items:stretch">
<div style="flex:1;border:1px solid #ddd;border-radius:8px;padding:22px;display:flex;flex-direction:column;gap:16px;box-shadow:0 8px 24px rgba(0,0,0,.08)">
<div class="rw" style="justify-content:space-between;border-bottom:2px solid #222;padding-bottom:12px"><div><p class="kf" style="font-size:22px">Goods receipt</p><p class="mu">City Traders, Dhaka Main</p></div><p class="kf" style="font-size:22px">GRN-4</p></div>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px">${fact('From', who)}${fact('Order', 'PO-7')}${fact('Received', '27 Dec')}${fact('Counted by', 'Karim Ahmed')}</div>
<table class="tight"><thead><tr><th>Product</th><th class="num">Expected</th><th class="num">Arrived</th><th class="num">Good</th><th class="num">Damaged</th></tr></thead><tbody>${paperRow('rice', rice, 'Batch B-O-7-1, until 20 Jan 2027', 40, 40, 40, 0)}${paperRow('flour', flour, 'Batch B-O-7-2, until 23 Aug 2027', 100, 100, 98, 2)}</tbody></table>
<p><b>Note:</b> Crushed cartons</p></div>
<div class="col" style="width:330px;gap:14px">
<section class="pn" style="padding:18px;display:flex;flex-direction:column;gap:12px"><p class="kf" style="font-size:18px">Next</p><p class="mu">138 pieces wait in the receiving area. Nobody can sell them until they are on a shelf.</p>${btn('Put 138 on a shelf', 'p')}</section>
<section class="pn" style="padding:18px;display:flex;flex-direction:column;gap:6px"><p style="font-weight:600;font-size:16px">${who} owes 2 pieces</p><p class="mu">The order stays open.</p><p class="mu">2 damaged pieces went to quarantine. The owner or a manager decides what happens with them.</p><p class="mu">BDT 22,616 is now owed to ${who} for the good pieces.</p></section></div></div></div>
${foot(btn(`${print}Print`), btn('Next delivery'))}`);

/* 8: result as a picture of where it all went */
const shelfArt = (code, k, n) => `<svg width="196" height="150" viewBox="0 0 196 150"><g stroke="#222" stroke-width="7" stroke-linecap="round"><path d="M10 6V144M186 6V144M10 70H186M10 132H186"/></g>${[0, 1, 2, 3].map((i) => [22, 84].map((y) => pack(k, 42).replace('<svg ', `<svg x="${14 + i * 43}" y="${y + 2}" `)).join('')).join('')}</svg><p class="kf" style="margin-top:8px">${n} for shelf ${code}</p>`;
const v8 = modal(1040, 0, `<div style="background:#ff385c;color:#fff;padding:26px 28px 0;position:relative;height:232px;overflow:hidden">
<span class="cl" style="position:absolute;right:20px;top:18px;background:#fff;color:#222">${X(18)}</span>
<div class="rw" style="gap:14px"><span style="width:48px;height:48px;border-radius:99px;background:#fff;color:#222;display:grid;place-items:center">${tick(26)}</span><div><p style="font-size:22px;font-weight:600">Goods receipt GRN-4 is saved</p><p>PO-7 is partly received, 2 pieces to come</p></div></div>
<p style="font-size:60px;font-weight:600;margin-top:14px;line-height:1.1">138 <span style="font-size:22px">good pieces came in</span></p>
<div style="position:absolute;right:60px;bottom:16px">${truck(250, { a: '#222', b: '#fff', wheel: '#fff' })}</div>
<div style="position:absolute;left:0;right:0;bottom:0;height:26px;background:#222"><div style="margin-top:11px;height:4px;background:repeating-linear-gradient(90deg,#fff 0 28px,transparent 28px 56px)"></div></div></div>
<div class="bd" style="gap:16px"><div class="rw" style="gap:14px;align-items:stretch">
<section class="pn" style="padding:16px;display:flex;flex-direction:column;align-items:center">${shelfArt('A-04', 'rice', 40)}<p class="mu">${rice}</p></section>
<section class="pn" style="padding:16px;display:flex;flex-direction:column;align-items:center">${shelfArt('A-01', 'flour', 98)}<p class="mu">${flour}</p></section>
<section style="flex:1;border-radius:14px;background:#fdecf0;padding:20px;display:flex;flex-direction:column;justify-content:center;gap:8px">
<div class="rw" style="gap:10px">${tile('flour', 48)}<p class="kf">2 damaged</p></div><p>In quarantine. You decide what happens with them.</p><p class="kf" style="font-size:18px;margin-top:8px">${who} owes 2 pieces</p><p class="mu">The order stays open. BDT 22,616 is now owed for the good pieces.</p></section></div>
<p class="mu">Nobody can sell the 138 pieces until they are on a shelf.</p></div>
${foot(btn(`${print}Print`) + btn('Next delivery'), btn('Put 138 on a shelf', 'p'))}`);

const base = `body{font-family:Roboto,sans-serif;font-size:14px;line-height:1.45;color:#222}svg{display:block;flex:none}
.bg{width:1440px;height:900px;background:linear-gradient(rgba(0,0,0,.5),rgba(0,0,0,.5)),url(${shot}) center top/cover;display:flex;align-items:center;justify-content:center}
.md{background:#fff;border-radius:18px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 24px 60px rgba(0,0,0,.3)}.dr{width:540px;height:900px;background:#fff;display:flex;flex-direction:column}
.mh{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:16px 24px;border-bottom:1px solid #ebebeb}h2{font-size:22px;font-weight:600;line-height:1.3}.kf{font-size:20px;font-weight:600;line-height:1.3}
.mu{color:#6a6a6a}.rw{display:flex;align-items:center}.col{display:flex;flex-direction:column}.sp{flex:1}.cl{width:36px;height:36px;border-radius:99px;background:#f2f2f2;display:grid;place-items:center}
.bd{padding:20px 24px;display:flex;flex-direction:column}.ft{display:flex;gap:10px;padding:14px 24px 18px;border-top:1px solid #ebebeb}
.b{height:44px;padding:0 22px;border-radius:99px;border:1px solid #c1c1c1;background:#fff;display:inline-flex;align-items:center;justify-content:center;gap:8px;font-weight:600;white-space:nowrap}.b.p{background:#ff385c;border-color:#ff385c;color:#fff}.b.sm{height:36px;padding:0 14px}
.fd{display:flex;flex-direction:column;gap:5px;min-width:0}.fd>span{font-size:13px;font-weight:500}.fd i{font-style:normal;height:44px;border:1px solid #c1c1c1;border-radius:99px;display:flex;align-items:center;padding:0 16px;font-size:15px;white-space:nowrap}.fd i.ph{color:#929292}
.st{display:inline-flex;align-items:center;gap:4px;border:1px solid #c1c1c1;border-radius:99px;padding:3px}.st i{font-style:normal;width:36px;height:36px;border-radius:99px;background:#f2f2f2;display:grid;place-items:center;font-size:20px}.st b{min-width:54px;text-align:center;font-size:20px;font-weight:600}.st.bad{border-color:#c50000}.st.bad b{color:#c50000}
.tl{border-radius:12px;display:grid;place-items:center;flex:none}.pn{border:1px solid #ddd;border-radius:14px;background:#fff}
.tag{font-size:13px;font-weight:600;padding:4px 11px;border-radius:99px;white-space:nowrap}.tag.g{background:#f2f2f2}.tag.r{background:#fde8e8;color:#b00000}.ok{color:#067647;font-weight:600}.bad{color:#c50000;font-weight:600}.lk{font-weight:600}
.fl{display:flex;list-style:none;gap:10px;font-weight:600;font-size:13px}.fl li{display:flex;align-items:center;gap:8px;color:#6a6a6a}.fl li+li{flex:1}.fl li+li:before{content:'';flex:1;height:1px;background:#ddd}.fl i{font-style:normal;width:26px;height:26px;border-radius:99px;background:#f2f2f2;display:grid;place-items:center}.fl .now{color:#222}.fl .now i{background:#222;color:#fff}.fl .done i{background:#067647;color:#fff}
.ky{height:62px;border-radius:99px;background:#fff;border:1px solid #ddd;display:grid;place-items:center;font-size:24px;font-weight:500}
.sq{aspect-ratio:1;border-radius:9px;display:grid;place-items:center}.nb{flex:1;border-radius:14px;padding:10px 16px}.nb b{display:block;font-size:40px;font-weight:600;line-height:1.15}
table{width:100%;border-collapse:collapse}th{text-align:left;font-size:13px;font-weight:500;color:#6a6a6a;padding:0 8px 10px}td{padding:14px 8px;border-top:1px solid #ebebeb}.num{text-align:right;font-weight:600;font-variant-numeric:tabular-nums}th.num{font-weight:500}
.in{display:flex;align-items:center;height:44px;width:84px;border:1px solid #c1c1c1;border-radius:99px;padding:0 18px;font-size:18px;font-weight:600}.in.w{width:142px;font-size:15px;font-weight:400}.in.r{border-color:#c50000;color:#c50000}.tot td{font-weight:600;font-size:18px;background:#f7f7f7}
.tight th{padding:0 4px 8px}.tight td{padding:10px 4px}`;

export default {
  section: 'receive-goods',
  title: 'Receive PO-7: eight ways to count and finish',
  note: '01 to 06 count the delivery, 07 and 08 are the saved result, so one of each can be picked. Golden Grain Mills, 40 rice and 100 flour still expected. The 2 damaged flour are an example of what you would type.',
  frame: { width: 1440, height: 900 },
  cols: 2,
  accent: '#ff385c',
  fonts: 'https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600&display=swap',
  base,
  variants: [
    { name: 'Count: step by step, one product per page, big number and pad', html: v1 },
    { name: 'Count: side drawer, both products with plus and minus', html: v2 },
    { name: 'Count: truck unloading onto the bay, picture first', html: v3 },
    { name: 'Check: every sack drawn, tap the damaged ones', html: v4 },
    { name: 'Count: one delivery sheet, everything on one page', html: v5 },
    { name: 'Count: sorted into Good, Damaged and Still to come', html: v6 },
    { name: 'Result: the goods receipt paper with the next step beside it', html: v7 },
    { name: 'Result: where it all went, onto the shelves', html: v8 },
  ],
};
