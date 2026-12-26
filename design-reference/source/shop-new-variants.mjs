// Screen 9.2, New shop: a drawer from the right over the shop list, two insides. Fields and words follow
// NewShopDrawer.tsx and screens/09-shops.md. The only shop typed here is a real one, to show the 409 error.
import { page, icon, ic, front, signFront, shops, sheet } from './shop-kit.mjs';

const behind = page({
  active: 'Shops and dues', title: 'Shops and dues', line: 'City Traders, Sunday 27 December', actions: `<span class="btn p">${icon.plus(16)}New shop</span>`,
  body: `<section class="cardw pad" style="flex:1;display:grid;grid-template-columns:repeat(4,1fr);gap:14px;align-content:start">${shops.map((s) => `<div style="box-shadow:0 1px 8px rgba(0,0,0,.08);border-radius:14px;padding:14px;text-align:center">${front(s.name, 150)}<p class="f1">${s.name}</p></div>`).join('')}</section>`,
});

const field = (label, value, { opt = false, icon: i = '', unit = '', select = false, bad = '', ph = false } = {}) => `<div class="fl${bad ? ' bad' : ''}"><label>${label}${opt ? ' <em>optional</em>' : ''}</label><span>${i}${unit === 'BDT' ? '<b>BDT</b>' : ''}<u class="${ph ? 'ph' : ''}">${value}</u>${unit && unit !== 'BDT' ? `<b>${unit}</b>` : ''}${select ? ic.down() : ''}</span>${bad ? `<p>${bad}</p>` : ''}</div>`;
const two = (a, b, cols = '1fr 1fr') => `<div style="display:grid;grid-template-columns:${cols};gap:12px">${a}${b}</div>`;

const empty = { name: '', contact: '', phone: '', area: '', address: '' };
// The same phone as a shop that is already there: the server says no.
const taken = { name: 'Rupali Traders', contact: 'Shirin Sultana', phone: '01700002002', area: 'Banani', address: '5 Banani Road, Dhaka' };
const v = (value, example) => (value ? [value, {}] : [example, { ph: true }]);
const f = (label, value, example, o = {}) => { const [t, extra] = v(value, example); return field(label, t, { ...o, ...extra }); };
const nameField = (d) => f('Shop name', d.name, 'Name on the shop sign');
const personRow = (d) => two(f('Contact person', d.contact, 'Who you speak to', { opt: true, icon: ic.user() }), f('Phone', d.phone, '01XXXXXXXXX', { icon: ic.phone(), bad: d.phone ? 'A shop with this phone number already exists.' : '' }));
const placeRow = (d) => two(f('Area', d.area, 'Part of town', { opt: true }), f('Address', d.address, 'Road and number', { opt: true, icon: ic.pin() }), '1fr 1.6fr');
const email = field('Email', 'name@example.com', { opt: true, icon: ic.mail(), ph: true });
const warehouse = field('Home warehouse', 'Dhaka Main (DHK)', { select: true, icon: ic.home() });
const seller = field('Sold by', 'Nobody yet', { opt: true, select: true, icon: ic.user() });
const terms = two(field('Credit limit', '0', { opt: true, unit: 'BDT', ph: true }), field('Days to pay', '15', { opt: true, unit: 'days', ph: true }));

const head = `<div class="dh"><div><h2>New shop</h2><p>Fill in the sign</p></div><span class="x">${icon.x(16)}</span></div>`;
const foot = (buttons) => `<div class="df">${buttons}</div>`;
const drawer = (inner, width) => `<div class="dim">${behind}</div><aside class="dr" style="width:${width}px">${inner}</aside>`;
const sign = (d, w) => signFront({ name: d.name || 'Shop name', sub: d.address, w, goods: d.name ? undefined : ['rice', 'flour', 'water', 'mango', 'biscuit', 'soap'] });

/* ---------- A: one sheet, the shop on top and every field under it ---------- */
const viewA = (d) => drawer(`${head}<div class="db">
<div class="pic">${sign(d, 256)}</div>
${nameField(d)}${personRow(d)}${placeRow(d)}${two(email, warehouse)}
${seller}${terms}</div>${foot(`<span class="btn">Cancel</span><span class="btn p">Save shop</span>`)}`, 560);

/* ---------- B: the shop stays on top, two steps under it ---------- */
const steps = (at) => `<div class="tabs">${['The shop', 'Selling and credit'].map((t, i) => `<span class="${i === at ? 'on' : ''}"><b>${i + 1}</b>${t}</span>`).join('')}</div>`;
const street = (d) => `<div class="stage"><div class="pic2">${sign(d, 260)}</div><div class="road2"></div></div>`;
const viewB = (at, d, staff = false) => drawer(`${head}${street(d)}${steps(at)}<div class="db">${at === 0
  ? `${nameField(d)}${personRow(d)}${placeRow(d)}${email}`
  : `${warehouse}${staff ? '<p class="say">This shop will be yours. Your manager sets its credit limit.</p>' : `${seller}${terms}<p class="say">A field left empty keeps the usual value: no credit, 15 days.</p>`}`}</div>
${foot(at === 0 ? '<span class="btn">Cancel</span><span class="btn p">Next</span>' : '<span class="btn">Back</span><span class="btn p">Save shop</span>')}`, 520);

const extra = `.dim{position:absolute;inset:0}.dim:after{content:'';position:absolute;inset:0;background:rgba(0,0,0,.4)}
.dr{position:absolute;top:0;right:0;height:900px;background:#fff;display:flex;flex-direction:column;box-shadow:-8px 0 24px rgba(0,0,0,.12)}
.dr{left:auto}.dh{display:flex;justify-content:space-between;align-items:center;padding:12px 24px;border-bottom:1px solid #ebebeb;flex:none}.dh h2{font-size:20px;font-weight:600;letter-spacing:0;margin:0}.dh p{color:#6a6a6a;font-size:13px}
.x{width:32px;height:32px;border-radius:16px;border:1px solid #ddd;display:grid;place-items:center}
.db{padding:12px 24px;display:flex;flex-direction:column;gap:9px;flex:1;min-height:0}
.df{display:flex;justify-content:flex-end;gap:12px;padding:12px 24px;border-top:1px solid #ebebeb;flex:none}
.pic{background:#e6f5fc;border-radius:14px;display:flex;justify-content:center;padding:6px 0 2px;flex:none}
.fl{display:flex;flex-direction:column;gap:3px;min-width:0}.fl label{font-size:13px;font-weight:500}.fl em{font-weight:400;color:#6a6a6a;font-style:normal}
.fl>span{height:38px;border:1px solid #c1c1c1;border-radius:99px;display:flex;align-items:center;gap:8px;padding:0 14px}.fl u{text-decoration:none;flex:1;white-space:nowrap;overflow:hidden}.fl u.ph{color:#929292}.fl b{font-weight:500;color:#6a6a6a;font-size:13px}
.fl.bad>span{border-color:#c50000}.fl>p{font-size:12px;line-height:1.25;color:#c50000}
.stage{background:#e6f5fc;flex:none}.pic2{display:flex;justify-content:center;padding-top:10px}
.road2{height:14px;background:repeating-linear-gradient(90deg,transparent 0 14px,#fff 14px 42px,transparent 42px 56px) 0 50%/56px 3px repeat-x #222}
.tabs{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:12px 24px 0;flex:none}.tabs span{height:40px;border-radius:99px;display:flex;align-items:center;justify-content:center;gap:8px;font-weight:500;color:#6a6a6a;background:#f7f7f7}.tabs span.on{background:#fdecf0;color:#c01240}.tabs b{width:20px;height:20px;border-radius:10px;background:#fff;font-size:11px;display:grid;place-items:center}
.say{background:#f7f7f7;border-radius:12px;padding:12px 16px;font-size:13px}`;

const noteA = 'A: from New shop on the shop list (owner). One drawer, the sign takes the typed name. Cancel or the cross closes it and asks first if something was typed. Save shop opens the new shop (9.3).';
const noteB = 'B: same entry. The drawing and the two steps never move. Next goes to step 2, Back returns with the typing kept, Save shop opens the new shop (9.3). Staff see one line in place of seller and credit.';

export default sheet('shop-new', '9.2 New shop: version A and version B', 'A: one drawer with every field. B: the shop stays on top, two short steps under it.', [
  ['A. Empty, as it opens', noteA, viewA(empty), extra],
  ['A. A phone another shop already has', 'A: the server says the number is taken. The words sit under the phone.', viewA(taken), extra],
  ['B. Step 1, the shop', noteB, viewB(0, empty), extra],
  ['B. Step 2, selling and credit', 'B: step 2 for the owner and a manager.', viewB(1, empty), extra],
  ['B. Phone taken, back on step 1', 'B: Save shop answered that the number is taken, so step 1 shows again with the words under the phone.', viewB(0, taken), extra],
  ['B. Step 2 for staff', 'B: staff cannot set credit or a seller.', viewB(1, empty, true), extra],
]);
