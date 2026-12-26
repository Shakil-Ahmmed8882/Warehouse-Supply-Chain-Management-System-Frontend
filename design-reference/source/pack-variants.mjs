// 15.4 "Pack an order", two arrangements. Controls follow PackOrderHomeLayout.tsx, PackBoard.tsx,
// PackSquares.tsx, ShopBox.tsx and PackedModal.tsx (signed in as staff: no "Give it to somebody").
import {
  P, rice, water, total, order, shop, icon, pack, mark, shared, css, staffPage, crumb, btn, field,
  carton, boxItems, scanIcon, keyIcon, shopFront, money, whiteTruck, modal,
} from './pick-pack-kit.mjs';

// The three moments drawn: half way, a wrong code with typing open, and everything in.
const half = { rice: 8, water: 12 };
const wrongAt = { rice: 8, water: 12, wrong: true };
const full = { rice: rice.n, water: water.n };
const inBox = (s) => s.rice + s.water;
const wrongText = '8941000010001 is not in this order';
const rule = 'The invoice is made now. The stock goes down when the goods leave.';
const title = `Pack for ${shop.name}`;
const line = crumb(`${order.soNumber}, ${total} pieces. Scan every piece as it goes into the box. A wrong product beeps.`);
const frame = (body, overlay = '') => staffPage({ title, line, body, overlay });
const packButton = (s) => btn(`${icon.tick(18)}Pack and make the invoice`, `p big${inBox(s) === total ? '' : ' off'}`);
const footButtons = (s) => `<div class="foot">${btn('Back to picking', 'big')}${packButton(s)}</div>`;
const scanRow = (s, style = '') => `<div class="rw" style="gap:10px;align-items:flex-end;${style}">${field('Barcode of the piece', '', { ph: rice.barcode, ico: scanIcon(18), style: 'flex:1', bad: s.wrong })}${btn('Check')}${btn('Scan with the camera')}</div>${s.wrong ? `<p class="red" style="margin-top:-6px">${wrongText}</p>` : ''}`;
const typeButton = `<span class="type">${keyIcon()}Type the number</span>`;

/* ---------- version A: one square for every piece ---------- */
const chips = `<div class="rw" style="gap:8px"><span class="chip on">All <b>${total}</b></span><span class="chip">${rice.name} <b>${rice.n}</b></span><span class="chip">${water.name} <b>${water.n}</b></span></div>`;
const squares = (l, done) => `<div class="col" style="gap:8px"><p class="rw sb"><b>${l.name}</b><span class="mu">${done} of ${l.n}</span></p><div class="grid">${Array.from({ length: l.n }, (_, i) => `<span style="background:${P[l.k].s}"><span style="opacity:${i < done ? 1 : 0.4}">${pack(l.k, 40)}</span>${i < done ? `<i>${icon.tick(10)}</i>` : ''}</span>`).join('')}</div></div>`;
const typed = (s) => `<div class="two">${field(rice.name, String(s.rice), { after: `of ${rice.n}` })}${field(water.name, String(s.water), { after: `of ${water.n}` })}</div>`;
const lastScans = (s) => {
  const rows = s.wrong ? [[wrongText, false], [water.name, true], [water.name, true], [water.name, true]] : [[water.name, true], [water.name, true], [water.name, true], [water.name, true]];
  return `<section class="card pad" style="gap:8px"><h3 class="t16">Last scans</h3>${rows.map(([t, ok]) => `<p class="rw sb scan ${ok ? '' : 'red'}"><span>${t}</span><span class="${ok ? 'good' : ''}">${ok ? icon.tick(16) : icon.warn(16)}</span></p>`).join('')}</section>`;
};
const counter = (s) => {
  const done = inBox(s) === total;
  return `<section class="card count${done ? ' done' : ''}"><b>${inBox(s)}</b><p class="t16">of ${total} in the box</p><p class="${done ? '' : 'mu'}">${s.wrong ? '1 wrong scan' : 'No wrong product'}</p></section>`;
};
const shopBox = `<section class="card rw" style="gap:16px;padding:16px 20px">${shopFront(96, { goods: ['rice', 'water'], awning: '#ff385c' })}<div style="min-width:0"><p class="t16">${shop.name}</p><p class="cs mu">${shop.contactPerson}, ${shop.phone}</p><p class="cs mu">${order.deliveryAddress}</p></div></section>`;

const bodyA = (s, typing = false) => `<div class="pa"><section class="card pad" style="gap:14px">${chips}${scanRow(s)}${typeButton}${typing ? typed(s) : ''}
${squares(rice, s.rice)}${squares(water, s.water)}</section><div class="col" style="gap:16px">${counter(s)}${lastScans(s)}${shopBox}</div></div>
<section class="card rw sb" style="padding:14px 20px"><p class="mu">${rule}</p>${footButtons(s)}</section>`;

const resultA = modal({
  title: 'Packed',
  line: `${order.soNumber} for ${shop.name}`,
  top: `<div class="bn"><div class="bnr" style="height:150px"><div style="padding-bottom:20px"><p class="lb">In the box</p><p class="nr"><b>${total}</b><span>pieces</span></p></div><div class="art">${carton(boxItems(), { w: 200 })}</div></div><div class="road"></div></div>`,
  body: `<div class="rw" style="gap:14px"><span class="ok-dot">${icon.tick(24)}</span><div><p class="t22">The invoice is made</p><p class="mu" style="font-size:16px">${shop.name}, ${money(order.totalAmount)}</p></div></div>`,
  foot: btn('Back to orders to pick') + btn(`${icon.print(18)}Print the invoice`, 'p'),
});

/* ---------- version B: the box and one card for each product ---------- */
const boxBanner = (s) => `<div class="bn"><div class="bnr" style="height:150px;padding:0 28px"><div style="padding-bottom:14px"><p class="lb">In the box</p><p class="nr"><b style="font-size:56px">${inBox(s)}</b><span>of ${total} pieces</span></p><p style="font-weight:500">${s.wrong ? '1 wrong scan' : 'No wrong product'}</p></div>
<div class="art" style="gap:34px">${carton(boxItems(s.rice, s.water), { w: 210 })}<div class="rw" style="gap:14px;align-items:flex-end">${whiteTruck(150)}${shopFront(112, { goods: ['rice', 'water'] })}</div></div></div><div class="road"></div></div>`;
const shopStrip = `<div class="rw sb" style="padding:12px 28px"><p class="t16">${shop.name}</p><p class="mu">${shop.contactPerson}, ${shop.phone}, ${order.deliveryAddress}</p></div>`;
const productB = (l, done, typing) => {
  const left = l.n - done;
  return `<section class="card pad" style="gap:12px"><div class="rw sb"><div class="rw" style="gap:12px">${mark(l.k, 52)}<div><h3 class="t16">${l.name}</h3><p class="cs mu">${l.barcode}</p></div></div><p class="huge">${done}<span>of ${l.n}</span></p></div>
<div class="shelf" style="grid-template-columns:repeat(12,1fr)">${Array.from({ length: l.n }, (_, i) => `<span style="opacity:${i < done ? 1 : 0.22}">${pack(l.k, 32)}</span>`).join('')}</div>
${typing ? field('Pieces in the box', String(done), { after: `of ${l.n}` }) : ''}
<p class="st ${left ? 'wn' : 'ok'}">${left ? icon.warn(16) : icon.tick(16)}${left ? `${left} still to go in` : `All ${l.n} in the box`}</p></section>`;
};
const bodyB = (s, typing = false) => `<section class="card" style="overflow:hidden;flex:none">${boxBanner(s)}${shopStrip}</section>
<section class="card pad" style="gap:8px;padding:14px 24px">${scanRow(s)}<div class="rw sb">${typeButton}<p class="cs ${s.wrong ? 'mu' : 'good'}">${s.wrong ? `Before that: ${water.name}` : `Last scan: ${water.name}`}</p></div></section>
<div class="two" style="align-items:start">${productB(rice, s.rice, typing)}${productB(water, s.water, typing)}</div>
<section class="card rw sb" style="padding:14px 20px;margin-top:auto"><p class="mu">${rule}</p>${footButtons(s)}</section>`;

const resultB = modal({
  width: 560,
  title: 'The box is packed',
  line: `${order.soNumber}, ${total} pieces for ${shop.name}`,
  body: `<div class="soft col" style="align-items:center;gap:0;padding:26px 16px 0"><div class="rw" style="gap:36px;align-items:flex-end">${carton(boxItems(), { w: 190 })}${shopFront(150, { goods: ['rice', 'water'], awning: '#ff385c' })}</div></div>
<p class="st ok" style="font-size:16px">${icon.tick(20)}The invoice is made</p>
<div class="two"><div class="soft"><p class="cs mu">To pay</p><p class="t22">${money(order.totalAmount)}</p></div><div class="soft"><p class="cs mu">Goes to</p><p class="t16">${shop.name}</p><p class="cs mu">${order.deliveryAddress}</p></div></div>`,
  foot: btn('Back to orders to pick') + btn(`${icon.print(18)}Print the invoice`, 'p'),
});

/* ---------- joined result window: A's banner, B's two tiles ---------- */
const resultJ = modal({
  width: 560,
  title: 'Packed',
  line: `${order.soNumber} for ${shop.name}`,
  top: `<div class="bn"><div class="bnr" style="height:150px"><div style="padding-bottom:20px"><p class="lb">In the box</p><p class="nr"><b>${total}</b><span>pieces</span></p></div><div class="art">${carton(boxItems(), { w: 200 })}</div></div><div class="road"></div></div>`,
  body: `<div class="rw" style="gap:14px"><span class="ok-dot">${icon.tick(24)}</span><p class="t22">The invoice is made</p></div>
<div class="two"><div class="soft"><p class="cs mu">To pay</p><p class="t22">${money(order.totalAmount)}</p></div><div class="soft"><p class="cs mu">Goes to</p><p class="t16">${shop.name}</p><p class="cs mu">${order.deliveryAddress}</p></div></div>`,
  foot: btn('Back to orders to pick') + btn(`${icon.print(18)}Print the invoice`, 'p'),
});

const own = `${css}
.pa{display:grid;grid-template-columns:1fr 420px;gap:16px;flex:1;min-height:0;align-items:start}.pa>.card{height:100%}
.chip{display:inline-flex;gap:8px;align-items:center;height:36px;padding:0 14px;border-radius:99px;background:#f7f7f7;font-weight:500;white-space:nowrap}.chip.on{background:#fdecf0;color:#c01240}.chip b{font-weight:600}
.type{display:inline-flex;align-items:center;gap:8px;font-weight:500;height:24px;align-self:flex-start}
.grid{display:grid;grid-template-columns:repeat(8,1fr);gap:10px}.grid>span{position:relative;height:60px;border-radius:10px;display:grid;place-items:center}.grid i{position:absolute;top:3px;right:3px;width:16px;height:16px;border-radius:8px;background:#067647;color:#fff;display:grid;place-items:center}
.count{display:flex;flex-direction:column;align-items:center;padding:18px}.count>b{font-size:64px;font-weight:600;line-height:1.1}.count.done{background:#067647;color:#fff}
.scan{font-size:13px;min-height:22px}.good{color:#067647}
.shelf{display:grid;gap:4px;justify-items:center;border-bottom:1px solid #ebebeb;padding-bottom:6px;min-height:78px;align-content:center}
.ok-dot{width:48px;height:48px;border-radius:24px;background:#e7f6ee;color:#067647;display:grid;place-items:center;flex:none}
`;

const noteA = 'A: from Pick and pack in the sidebar, then Pack the order after the last shelf. A chip shows one product. A scan or Check ticks one square; a wrong code beeps and is listed in Last scans. Type the number opens one box for each product. Back to picking opens the pick page. Pack and make the invoice turns on when all 32 are in and opens the result window: Print the invoice opens the invoice, Back to orders to pick opens the list.';
const noteB = 'B: same entry. Each product has its own card and every pack lights up as it goes in, so no chips are needed. The code box, camera, Type the number and the footer buttons lead to the same places as in A, and so does the result window.';

export default {
  ...shared,
  section: 'pack',
  title: '15.4 Pack an order: version A and version B',
  note: 'A: one square for every piece. B: the box and a card for each product. Four frames each. Staff: Rana Hossain, order SO-6.',
  variants: [
    { name: 'A. One square for every piece: doing', note: noteA, css: own, html: frame(bodyA(half)) },
    { name: 'A. A wrong code, and Type the number open', note: noteA, css: own, html: frame(bodyA(wrongAt, true)) },
    { name: 'A. Finished: all in the box', note: noteA, css: own, html: frame(bodyA(full)) },
    { name: 'A. After packing: the result window', note: noteA, css: own, html: frame(bodyA(full), resultA) },
    { name: 'B. The box and a card for each product: doing', note: noteB, css: own, html: frame(bodyB(half)) },
    { name: 'B. A wrong code, and Type the number open', note: noteB, css: own, html: frame(bodyB(wrongAt, true)) },
    { name: 'B. Finished: all in the box', note: noteB, css: own, html: frame(bodyB(full)) },
    { name: 'B. After packing: the result window', note: noteB, css: own, html: frame(bodyB(full), resultB) },
    { name: 'Joined: the result window', note: 'The pink banner from A with To pay and Goes to from B.', css: own, html: frame(bodyA(full), resultJ) },
  ],
};
