// 15.9 Failed delivery and new attempt. A: one side panel. B: a window with drawn reasons, one question a page.
// Records: SO-3 (assets/so-flow-data.json). The failed try is an example: no record has one.
// Render A with --only 1,2,3,4,5,6,7 and B with --only 8,9,10,11,12,13,14.
import {
  atPage, b, banner, count, css, doorCard, driver, goodsShop, house, icon, mk, order, pack, radio,
  resultBody, shared, sheet, shop, shopFront, stepper, total, wall, whiteTruck, windowFoot, windowHead,
} from './delivery-kit.mjs';

const line = `${shop.name}, ${order.soNumber}, ${count(order.pieces)} pieces`;
const reasons = ['The shop is closed', 'The shop does not want it', 'The address is wrong', 'The shop cannot pay', 'Something else'];
const note = '<div><p class="lab">Note for the manager <span class="mu">(optional)</span></p><div class="in ph">Example: the shutter was down</div></div>';
const door = (who, overlay = '') => atPage({ who, body: doorCard({ foot: b(`${icon.print(20)}Print`) + b('Not delivered') + b('Hand over the goods', 'p') }), overlay });

/* ---------- a shop with its shutter down ---------- */
const closedShop = (w = 110, awning = '#fff', stripe = '#ffc2cd') => shopFront(w, { awning, stripe }).replace('</svg>', `<rect x="18" y="50" width="114" height="54" fill="#d9d9d9"/>${[58, 68, 78, 88, 98].map((y) => `<rect x="18" y="${y}" width="114" height="3" fill="#fff"/>`).join('')}</svg>`);

/* =============== the page a failed try leaves behind =============== */
const failedTop = banner({ label: `Not delivered. ${driver} still has the goods`, big: 'The shop is closed', of: 'try 1', art: `${whiteTruck(160)}${closedShop(120)}`, height: 176 });
const failedA = atPage({ who: 'owner', body: doorCard({ top: failedTop, foot: b('Bring it back to the warehouse') + b('Try again', 'p') }) });

/* =============== A: the side panel =============== */
const panel = (body, foot) => `<div class="dim" style="display:block"></div><div class="dw" style="z-index:6"><header class="mh"><h2>Not delivered</h2><p class="mu">${line}</p><span class="cl">${icon.x(16)}</span></header>${body}<footer class="ft">${foot}</footer></div>`;
const why = `<p class="q">Why?</p><div class="g2" style="margin-top:-4px">${reasons.map((r, i) => radio(r, i === 0).replace('class="choice', `style="${i === 4 ? 'grid-column:span 2' : ''}" class="choice`)).join('')}</div>${note}`;
const who = `<div><p class="lab">Who tries again?</p><div class="g2">${radio(driver, true, 'Keeps the goods')}${radio('Decide later', false, 'Waits in Dispatch')}</div></div>`;
const backBox = `<div class="box rw" style="gap:14px">${mk()}<div><p class="f6">${count(order.pieces)} pieces come back</p><p class="mu">They wait in quarantine at ${house}. ${order.soNumber} ends.</p></div></div>`;
const now = (again) => `<div><p class="q" style="margin-bottom:8px">What now?</p><div class="g2">${radio('Try again', again)}${radio('Bring it back', !again)}</div></div>${again ? who : backBox}`;
const bodyA = (inner) => `<div class="bd">${inner}</div>`;
const staffA = door('staff', panel(bodyA(why), b('Cancel') + b('Save the reason', 'p')));
const ownerA = (again) => door('owner', panel(bodyA(why + now(again)), b('Cancel') + b(again ? 'Save and try again' : 'Save and bring it back', 'p')));
const card = (art, title, sub) => `<div class="box rw" style="gap:16px">${art}<div style="flex:1;min-width:0"><p class="f6">${title}</p><p class="mu">${sub}</p></div></div>`;
const shutCard = card(closedShop(84, '#ff385c', '#fdecf0'), shop.name, `${order.soNumber}, the shop is closed`);
const goodsCard = card(mk(56), `${count(order.pieces)} pieces`, `To quarantine at ${house}`);
const results = {
  saved: { title: 'Reason saved', line: 'A manager decides what happens next.', content: shutCard },
  again: { title: `${driver} tries again`, line: `Try 2 of ${order.soNumber}. The goods stay in the van.`, content: card(whiteTruckPink(), shop.name, `${count(order.pieces)} pieces, ${total} to collect`) },
  back: { title: 'The goods come back', line: `${order.soNumber} ends.`, content: goodsCard },
};
function whiteTruckPink() {
  return `<span style="background:#ff385c;border-radius:12px;padding:10px 12px;display:block">${whiteTruck(72)}</span>`;
}
const doneA = (key, whoIs) => door(whoIs, panel(`<div class="col" style="flex:1">${resultBody(results[key])}</div>`, b('Back to deliveries', 'p')));

/* =============== B: the window =============== */
const art = [
  closedShop(92, '#ff385c', '#fdecf0'),
  `<span style="position:relative;display:block">${pack('mango', 60)}<span style="position:absolute;right:-10px;top:-4px;width:26px;height:26px;border-radius:13px;background:#c50000;color:#fff;display:grid;place-items:center">${icon.x(16)}</span></span>`,
  '<svg width="96" height="64" viewBox="0 0 96 64"><rect y="44" width="96" height="18" rx="4" fill="#222"/><path d="M8 53h12M32 53h12M56 53h12M80 53h8" stroke="#fff" stroke-width="3"/><path d="M48 2c-10 0-17 7-17 16 0 11 17 24 17 24s17-13 17-24c0-9-7-16-17-16z" fill="#ff385c"/><circle cx="48" cy="18" r="6" fill="#fff"/></svg>',
  '<svg width="96" height="64" viewBox="0 0 96 64"><rect x="6" y="10" width="84" height="44" rx="8" fill="#cdebd8"/><circle cx="48" cy="32" r="13" fill="#2f8a53"/><rect x="40" y="30" width="16" height="4" rx="2" fill="#fff"/></svg>',
  '<svg width="96" height="64" viewBox="0 0 96 64"><path d="M20 6h56a10 10 0 0 1 10 10v24a10 10 0 0 1-10 10H44L28 62V50h-8a10 10 0 0 1-10-10V16A10 10 0 0 1 20 6z" fill="#ffc2cd"/><g fill="#c01240"><circle cx="34" cy="28" r="5"/><circle cx="48" cy="28" r="5"/><circle cx="62" cy="28" r="5"/></g></svg>',
];
const tiles = (on) => `<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px">${reasons.map((r, i) => `<div class="tile${i === on ? ' on' : ''}"><span>${art[i]}</span><b>${r}</b></div>`).join('')}</div>`;
const winB = (whoIs, { at, content, foot }) => door(whoIs, sheet(`${windowHead('Not delivered', line)}
${whoIs === 'owner' ? stepper(['Why', 'What now'], at) : ''}<div class="bd" style="height:${whoIs === 'owner' ? 328 : 340}px;flex:none;gap:18px">${content}</div>${windowFoot(foot)}`, { width: 880 }));
const whyB = `<p class="q">Why did it not go through?</p>${tiles(0)}${note}`;
const big = (art2, title, sub, on) => `<div class="tile big${on ? ' on' : ''}"><span>${art2}</span><div><b>${title}</b><p class="cs mu">${sub}</p></div></div>`;
const truckArt = `<span style="background:#ff385c;border-radius:10px;padding:8px 10px">${whiteTruck(76)}</span>`;
const houseArt = `<span style="width:96px;height:62px;background:#222;clip-path:polygon(0 32%,50% 0,100% 32%,100% 100%,0 100%);display:flex;align-items:flex-end;justify-content:center;gap:4px;padding-bottom:6px">${pack('mango', 22).repeat(3)}</span>`;
const nowB = (again) => `<p class="q">What happens with the ${count(order.pieces)} pieces?</p><div class="g2">${big(truckArt, 'Try again', 'The goods stay in the van', again)}${big(houseArt, 'Bring it back', `To ${house}, the order ends`, !again)}</div>
${again ? `<div><p class="lab">Who tries again?</p><div class="g2">${radio(driver, true, 'Keeps the goods')}${radio('Decide later', false, 'Waits in Dispatch')}</div></div>` : `<div class="box" style="gap:10px">${wall(72, 24, 22)}<p class="cs mu" style="text-align:center">All ${count(order.pieces)} wait in quarantine until somebody checks them.</p></div>`}`;
const resB = (whoIs, key) => door(whoIs, sheet(`${resultBody(results[key])}${windowFoot(b('Back to deliveries', 'p'))}`, { width: 560 }));

// B's failed page: the road shows where it stopped.
const stop = (art3, title, sub) => `<div class="col" style="align-items:center;gap:10px;width:230px;text-align:center">${art3}<div><p class="f6">${title}</p><p class="cs mu">${sub}</p></div></div>`;
const road = '<div style="flex:1;height:16px;border-radius:4px;margin-bottom:56px;background:repeating-linear-gradient(90deg,transparent 0 14px,#fff 14px 42px,transparent 42px 56px) 0 50%/56px 3px repeat-x #222"></div>';
const failedB = atPage({ who: 'owner', body: `<section class="po-card" style="flex:1">${banner({ label: `${shop.name} did not get the goods`, big: 'The shop is closed', of: 'try 1', art: closedShop(130), height: 168 })}
<div style="flex:1;padding:24px;display:flex;flex-direction:column;gap:16px"><div class="box" style="flex:1;justify-content:center"><div class="rw" style="gap:12px;align-items:flex-end">${stop(houseArt, house, 'Sent it out')}${road}${stop(truckArt, driver, `Has ${count(order.pieces)} pieces`)}${road}${stop(closedShop(100, '#ff385c', '#fdecf0'), shop.name, 'Closed')}</div></div>
<div class="g2"><div class="box rw" style="gap:14px">${mk()}<div style="flex:1"><p class="f6">Mango juice 250 ml</p><p class="mu">${count(order.pieces)} pieces, ${total}</p></div></div><div class="box rw" style="gap:14px"><i class="who">JA</i><div style="flex:1"><p class="f6">${shop.contactPerson}</p><p class="mu">${shop.phone}, ${order.deliveryAddress}</p></div></div></div></div>
<div class="cfoot">${b('Bring it back to the warehouse')}${b('Try again', 'p')}</div></section>` });

const extra = `${css}
.tile{border-radius:14px;box-shadow:0 1px 8px rgba(0,0,0,.09);background:#fff;display:flex;flex-direction:column;align-items:center;gap:10px;padding:16px 8px;text-align:center}.tile>span{height:68px;display:flex;align-items:center;justify-content:center}.tile b{font-weight:600;font-size:14px;line-height:1.3}
.tile.on{background:#fdecf0;color:#c01240}.tile.big{flex-direction:row;text-align:left;padding:14px 18px;gap:16px}.tile.big b{font-size:16px}.tile.big>span{width:100px;flex:none}`;
const from = `Comes from: "Not delivered" on the delivery page (15.8). ${driver} is at the shop.`;
const f = (name, n, html) => ({ name, note: n, css: extra, html });
export default {
  ...shared,
  section: 'failed-delivery',
  title: `15.9 Failed delivery and new attempt. A: one side panel. B: a window with drawn reasons (${order.soNumber}, example try)`,
  note: `${from} Staff save the reason; a manager or owner also picks what happens next. A is frames 01 to 07, B is frames 08 to 14. "Bring it back" waits for the backend (API-15-5).`,
  variants: [
    f('A: staff, the side panel', `${from} "Cancel" and X close, nothing is saved. "Save the reason" goes to the result.`, staffA),
    f('A: staff, result', '"Back to deliveries" goes to Dispatch.', doneA('saved', 'staff')),
    f('A: manager, try again', 'Same panel with "What now?". "Save and try again" saves the reason and starts try 2.', ownerA(true)),
    f('A: manager, bring it back', 'Reasons and choices stay in place.', ownerA(false)),
    f('A: result, try again', '"Back to deliveries" goes to Dispatch.', doneA('again', 'owner')),
    f('A: result, goods come back', '"Back to deliveries" goes to Dispatch.', doneA('back', 'owner')),
    f('A: the manager later, from Dispatch', '"Try again" and "Bring it back" open the panel at "What now?".', failedA),
    f('B: staff, pick a picture', `${from} "Save the reason" goes to the result.`, winB('staff', { content: whyB, foot: b('Cancel') + b('Save the reason', 'p') })),
    f('B: staff, result', '"Back to deliveries" goes to Dispatch.', resB('staff', 'saved')),
    f('B: manager, page 2, try again', 'Page 1 is the same pictures with "Next". "Back" returns to it.', winB('owner', { at: 1, content: nowB(true), foot: b('Back') + b('Save and try again', 'p') })),
    f('B: manager, page 2, bring it back', 'Top and the two choices stay in place.', winB('owner', { at: 1, content: nowB(false), foot: b('Back') + b('Save and bring it back', 'p') })),
    f('B: result, try again', '"Back to deliveries" goes to Dispatch.', resB('owner', 'again')),
    f('B: result, goods come back', '"Back to deliveries" goes to Dispatch.', resB('owner', 'back')),
    f('B: the manager later, from Dispatch', '"Try again" and "Bring it back" open the window at page 2.', failedB),
  ],
};
