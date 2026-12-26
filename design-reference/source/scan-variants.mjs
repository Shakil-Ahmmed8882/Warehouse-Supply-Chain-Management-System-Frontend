// "Scan" (screen 15.1), two versions, each in four states: nothing scanned, found, not found, camera failed.
// Follows modules/company/scanner: GET /scans/lookup gives name, SKU, barcode and tracksBatch (no stock
// numbers), the camera closes after a read, and receiving and count scans wait on the phone until sent.
// Records: Miniket rice 5 kg and PO-7 from Golden Grain Mills. The unknown code is an example.
// The camera panel is the approved one of flow-waiting-shelf (reference/flow-waiting-shelf-4.png).
import { css as shelfCss, scanIcon, scanner } from './flow-waiting-shelf-variants.mjs';
import { icon, mark, pack, pallet, shared, truck } from './receive-window-kit.mjs';

const CODE = '8941000010003';
const UNKNOWN = '8941000010009';
const NAME = 'Miniket rice 5 kg';
const ORDER = 'PO-7 · Golden Grain Mills';

const line = (d, s = 18, w = 1.8) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const chevron = line('M6 9l6 6 6-6', 16);
const phone = (s) => line('M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2', s);

/* ---------- the frame, with the menu a staff member gets ---------- */
const groups = [
  ['Buying', [['Arrivals', 2], ['Put on a shelf']]],
  ['Selling', [['Sales orders'], ['Pick and pack'], ['Dispatch'], ['Invoices'], ['Shops and dues']]],
  ['Stock', [['Products'], ['Scan']]],
];
const sidebar = `<aside class="pk-side">
<div class="pk-co">${truck(40, { a: '#ff385c', b: '#222', wheel: '#222' })}<div><strong>City Traders</strong><span>StockFlow</span></div></div>
${groups.map(([group, rows]) => `<div class="pk-g">${group}</div><div class="pk-sub">${rows.map(([n, w]) => `<div class="pk-i${n === 'Scan' ? ' on' : ''}">${n}${w ? `<b>${w}</b>` : ''}</div>`).join('')}</div>`).join('')}
<div class="pk-me"><i>RH</i><div><strong>Rana Hossain</strong><span>Staff</span></div></div></aside>`;
const screen = (body) => `<div class="pk">${sidebar}<main class="pk-main"><header class="pk-bar"><div><h1>Scan</h1><p>Find a product by its barcode or product code</p></div></header><div class="pk-body">${body}</div></main></div>`;

/* ---------- drawn things ---------- */
const barcode = (code, w = 200, h = 64) => {
  let x = 0;
  const bars = [...`9${code}9`].flatMap((d) => [[2 + (Number(d) % 3), 2], [2, 1 + (Number(d) % 4)]]).map(([bar, space]) => {
    const rect = `<rect x="${x}" width="${bar}" height="${h}"/>`;
    x += bar + space;
    return rect;
  }).join('');
  return `<div style="display:flex;flex-direction:column;align-items:center;gap:6px"><svg width="${w}" height="${h}" viewBox="0 0 ${x} ${h}" preserveAspectRatio="none" fill="#222">${bars}</svg><span class="num" style="font-size:13px;letter-spacing:.18em;color:#222">${code}</span></div>`;
};
const corners = (color = '#ff385c', inset = 16) => ['left:IN;top:IN;border-width:1px 0 0 1px', 'right:IN;top:IN;border-width:1px 1px 0 0', 'left:IN;bottom:IN;border-width:0 0 1px 1px', 'right:IN;bottom:IN;border-width:0 1px 1px 0']
  .map((c) => `<i style="position:absolute;width:32px;height:32px;border:solid ${color};${c.replaceAll('IN', `${inset}px`)}"></i>`).join('');
const noCamera = (w = 120) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="#929292" stroke-width=".8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8a2 2 0 0 1 2-2h2l2-2h6l2 2h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="3.500"/><path d="M3 3l18 18" stroke="#c50000"/></svg>`;
// A carton nobody knows, with a question mark.
const unknownBox = (w = 130) => `<svg width="${w}" height="${w}" viewBox="0 0 100 100" fill="none"><path d="M14 32l36-16 36 16v40L50 90 14 72z" fill="#f0d3ac"/><path d="M14 32l36 16 36-16M50 48v42" stroke="#c99a63"/><circle cx="72" cy="26" r="19" fill="#fff" stroke="#ff385c"/><text x="72" y="35" text-anchor="middle" font-family="Roboto" font-size="26" font-weight="600" fill="#c01240">?</text></svg>`;
const ricePallet = (size = 34, rows = [3, 4, 5]) => `<div style="width:${5 * size + 20}px">${pallet(rows.map((n) => `<div style="display:flex;justify-content:center;margin-top:-3px">${Array.from({ length: n }, () => pack('rice', size)).join('')}</div>`).join(''))}</div>`;

const field = (value, error = false) => `<div class="fd"><span>Barcode or product code</span><div class="in" style="${error ? 'border-color:#c50000' : ''}">${scanIcon(18)}<em style="${value ? 'color:#222' : ''}">${value || 'Scan or type the code'}</em><u>Find</u></div></div>`;
const select = (label, value) => `<div class="fd"><span>${label}</span><div class="sel">${value}${chevron}</div></div>`;
const picking = 'Picking needs the internet, because a reservation may have changed. Scan while picking on the <b style="color:#c01240;font-weight:600">picking page</b>.';

const queueHead = (n) => `<div class="rw sb"><h3 class="rw" style="gap:8px">${phone(18)}Scans on this phone</h3><span class="tag${n ? ' on' : ''}">${n} waiting</span></div>`;
const queueRow = `<div class="rw" style="gap:12px;background:#fdecf0;border-radius:12px;padding:10px 12px">${mark('rice', 40)}<div style="flex:1;min-width:0"><p style="font-weight:600;white-space:nowrap">${NAME} × 40</p><p class="cs mu">Receiving · 27 Dec 2026</p></div></div>`;

/* ---------- A: the camera panel on the left, the product card beside it ---------- */
const camBox = (inner, height = 372) => `<div style="height:${height}px;flex:none;border-radius:14px;background:#fdecf0;position:relative;display:grid;place-items:center">${inner}${corners()}</div>`;
const camArt = `<div style="background:#fff;border-radius:12px;padding:20px 24px 12px">${scanner(250)}</div>`;

const leftA = ({ value = '', failed = false }) => `<section class="cd" style="width:436px;flex:none;padding:20px;gap:16px">
${camBox(failed ? `<div style="background:#fff;border-radius:12px;padding:20px 40px">${noCamera(130)}</div>` : camArt)}
<div class="col" style="gap:8px"><span class="b ${value || failed ? '' : 'p'}" style="width:100%">${scanIcon(18)}Scan with the camera</span>${failed ? '<p class="cs" style="color:#c50000">The camera did not start. Type the code instead.</p>' : ''}</div>
${field(value, false)}
<p class="cs mu" style="margin-top:auto;border-top:1px solid #ebebeb;padding-top:14px">${picking}</p></section>`;

const queueA = (n) => `<section class="cd" style="padding:18px 24px;gap:12px;flex:none;min-height:150px">${queueHead(n)}${n
  ? `<div class="rw" style="gap:16px"><div style="flex:1">${queueRow}</div><span class="b">Send now</span></div><p class="cs mu">1 scan is waiting to be sent. It goes out when the internet is back.</p>`
  : `<div class="rw" style="gap:10px;flex:1;color:#067647">${icon.tick(18)}<p>Everything is sent.</p></div>`}</section>`;

const emptyCard = `<section class="cd" style="flex:1;align-items:center;justify-content:center;text-align:center;gap:20px">
<div class="rw" style="gap:40px;align-items:flex-end">${['rice', 'flour'].map((k) => `<div style="width:170px">${pallet([3, 4].map((c) => `<div style="display:flex;justify-content:center;margin-top:-3px">${Array.from({ length: c }, () => pack(k, 36)).join('')}</div>`).join(''))}</div>`).join('')}</div>
<div><p style="font-size:20px;font-weight:600">Nothing scanned yet</p><p class="mu" style="margin-top:4px">Scan a pack or type its code. The product shows here.</p></div></section>`;

const foundA = `<section class="cd" style="flex:1;padding:24px;gap:18px">
<div class="rw sb"><div class="rw" style="gap:18px">${mark('rice', 96)}<div><p class="cs" style="color:#067647;font-weight:600">Found</p><p style="font-size:26px;font-weight:600;line-height:1.2">${NAME}</p><p class="mu">RICE-01 · tracked by batch</p></div></div>${barcode(CODE, 190, 56)}</div>
<div class="rw" style="flex:1;justify-content:center;gap:48px;border-radius:14px;background:#f7f7f7;min-height:0">${ricePallet(38)}
<svg width="90" height="20" viewBox="0 0 90 20" fill="none" stroke="#929292"><path d="M0 10H86" stroke-dasharray="6 5"/><path d="M79 3l8 7-8 7"/></svg>
<div style="text-align:center">${truck(170, { a: '#ff385c', b: '#222', wheel: '#222' })}<p style="font-weight:600;margin-top:8px">${ORDER}</p></div></div>
<div style="display:grid;grid-template-columns:1fr 1.5fr .7fr;gap:12px">${select('Work', 'Receiving')}${select('Order', ORDER)}<div class="fd"><span>Pieces</span><div class="sel">40</div></div></div>
<div class="rw" style="justify-content:flex-end"><span class="b p">Save this scan</span></div></section>`;

const missingA = `<section class="cd" style="flex:1;align-items:center;justify-content:center;text-align:center;gap:18px">
${unknownBox(170)}
<div><p style="font-size:22px;font-weight:600">No product has this code</p><p class="num" style="font-size:20px;font-weight:600;color:#c01240;margin-top:6px">${UNKNOWN}</p>
<p class="mu" style="margin-top:10px">The code ${UNKNOWN} is not connected to any product.<br>Check the digits. A manager can connect the code to it.</p></div></section>`;

const A = (left, card, waiting = 0) => screen(`<div style="display:flex;gap:16px;flex:1;min-height:0">${leftA(left)}<div class="col" style="flex:1;gap:16px">${card}${queueA(waiting)}</div></div>`);

/* ---------- B: the banner is the camera and the answer, the work is three big choices ---------- */
const windowArt = (inner) => `<div style="width:420px;height:232px;position:relative;border-radius:14px;background:#fff;display:grid;place-items:center;color:#222">${inner}${corners('#ff385c', 14)}</div>`;
const bannerB = ({ label, big, sub, art, primary = false, size = 44 }) => `<section class="pbn"><div style="height:276px;display:flex;align-items:center;justify-content:space-between;gap:24px;padding:0 32px">
<div style="min-width:0"><p class="lb">${label}</p><p style="font-size:${size}px;font-weight:600;line-height:1.15;margin:4px 0;white-space:nowrap">${big}</p><p style="font-size:15px">${sub}</p>
<span class="b" style="margin-top:22px;border-color:#fff;color:${primary ? '#c01240' : '#222'}">${scanIcon(18)}Scan with the camera</span></div>${windowArt(art)}</div><div class="road"></div></section>`;

const codeB = (value) => `<section class="cd" style="flex-direction:row;align-items:flex-end;gap:28px;padding:14px 20px;flex:none"><div style="width:460px;flex:none">${field(value)}</div><p class="cs mu" style="flex:1;align-self:center">${picking}</p></section>`;

const choice = (title, sub, art, on = false) => `<div class="ch${on ? ' on' : ''}"><span class="ci">${art}</span><div><p style="font-weight:600">${title}</p><p class="cs mu">${sub}</p></div></div>`;
const workB = `<section class="cd" style="padding:18px 20px;gap:14px"><h3>This scan is for</h3>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${choice('Look only', 'Nothing is saved', scanIcon(20))}${choice('Receiving', 'Count at the dock', truck(34, { a: '#ff385c', b: '#222', wheel: '#222' }), true)}${choice('Stock count', 'Count a shelf', line('M4 3v18M20 3v18M4 9h16M4 17h16M7 9V6h4v3M13 17v-4h4v4', 22))}</div>
<div style="display:grid;grid-template-columns:2fr 1fr;gap:12px">${select('Order', ORDER)}<div class="fd"><span>Pieces</span><div class="sel">40</div></div></div>
<div class="rw" style="justify-content:flex-end;margin-top:auto"><span class="b p">Save this scan</span></div></section>`;

const emptyB = `<section class="cd" style="padding:18px 20px;align-items:center;justify-content:center;text-align:center;gap:18px">
<div class="rw" style="gap:36px;align-items:flex-end">${['rice', 'flour'].map((k) => `<div style="width:150px">${pallet([3, 4].map((c) => `<div style="display:flex;justify-content:center;margin-top:-3px">${Array.from({ length: c }, () => pack(k, 32)).join('')}</div>`).join(''))}</div>`).join('')}</div>
<div><p style="font-size:20px;font-weight:600">Nothing scanned yet</p><p class="mu" style="margin-top:4px">Scan a pack or type its code. Then choose what the scan is for.</p></div></section>`;

const missingB = `<section class="cd" style="padding:24px;align-items:center;justify-content:center;text-align:center;gap:22px">${barcode(UNKNOWN, 250, 76)}
<div><h3 style="font-size:20px;font-weight:600;color:#c01240">The code is not connected to any product</h3>
<p class="mu" style="margin-top:6px">Check the digits. A manager can connect the code to the product.</p></div></section>`;

const queueB = (n) => `<section class="cd" style="padding:18px 20px;gap:14px">${queueHead(n)}${n
  ? `${queueRow}<p class="cs mu">1 scan is waiting to be sent. It goes out when the internet is back.</p><div class="rw" style="justify-content:flex-end;margin-top:auto"><span class="b">Send now</span></div>`
  : `<div class="col" style="flex:1;align-items:center;justify-content:center;gap:12px"><div style="width:84px;height:128px;border-radius:16px;background:#f7f7f7;display:grid;place-items:center;color:#067647"><span style="width:44px;height:44px;border-radius:99px;background:#e7f6ee;display:grid;place-items:center">${icon.tick(24)}</span></div><p>Everything is sent.</p></div>`}</section>`;

const B = ({ banner, value = '', card, waiting = 0 }) => screen(`${bannerB(banner)}${codeB(value)}<div style="display:grid;grid-template-columns:1.65fr 1fr;gap:16px;flex:1;min-height:0">${card}${queueB(waiting)}</div>`);

const emptyBanner = { label: 'Scan a product', big: 'Point at a barcode', sub: 'Or type the code below.', art: scanner(270), primary: true };
const foundBanner = { label: 'Found', big: NAME, sub: 'RICE-01 · tracked by batch', art: `<div class="rw" style="gap:28px;align-items:center">${pack('rice', 132)}${barcode(CODE, 180, 72)}</div>` };
const missingBanner = { label: 'Not found', big: UNKNOWN, sub: 'No product has this code.', art: unknownBox(170) };
const failedBanner = { label: 'The camera did not start', big: 'Type the code instead', sub: 'Or allow the camera and try again.', art: noCamera(150), size: 36 };

/* ---------- joined: A's page, B's words when the camera does not start ---------- */
const leftJ = `<section class="cd" style="width:436px;flex:none;padding:20px;gap:16px">
${camBox(`<div style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:0 24px"><div style="background:#fff;border-radius:12px;padding:12px 36px;margin-bottom:12px">${noCamera(110)}</div><p class="lb" style="color:#c01240;font-weight:600">The camera did not start</p><p style="font-size:28px;font-weight:600;line-height:1.15">Type the code instead</p><p>Or allow the camera and try again.</p></div>`)}
<span class="b" style="width:100%">${scanIcon(18)}Scan with the camera</span>
${field('', false)}
<p class="cs mu" style="margin-top:auto;border-top:1px solid #ebebeb;padding-top:14px">${picking}</p></section>`;
const joinedFailed = screen(`<div style="display:flex;gap:16px;flex:1;min-height:0">${leftJ}<div class="col" style="flex:1;gap:16px">${emptyCard}${queueA(1)}</div></div>`);

/* ---------- sheet ---------- */
const css = `.pk-i.on{font-weight:600}.sel{height:44px;border:1px solid #c1c1c1;border-radius:99px;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 16px;background:#fff;white-space:nowrap}
.pk .cd{border:0;box-shadow:0 1px 6px rgba(0,0,0,.06)}
.tag{height:24px;padding:0 10px;border-radius:99px;background:#f2f2f2;display:inline-flex;align-items:center;font-size:12px;font-weight:600}.tag.on{background:#fdecf0;color:#c01240}
.ch{display:flex;align-items:center;gap:10px;border-radius:12px;background:#f7f7f7;padding:12px;min-height:68px}.ch.on{background:#fdecf0}
.ci{width:40px;height:40px;flex:none;border-radius:10px;background:#fff;display:grid;place-items:center}`;

const noteA = 'A: from Scan in the menu (on a phone, the address of the page). Scan with the camera reads a code and closes the camera; Find does the same for a typed code or a hand scanner. Work chooses Look only, Receiving (then Order) or Stock count (then Count); Save this scan stores it and sends it, staying on this page. Send now sends what waits. picking page opens Pick and pack. A browser that cannot read barcodes shows that line in place of the camera button.';
const noteB = 'B: same entry and same actions. The pink top is both the camera (the picture turns into the live view, the button into Stop the camera) and the answer. The three work choices replace the Work list; Stock count shows Count in place of Order. On a phone the parts stack in this order.';
const v = (name, html, note) => ({ name, note, css, html });

export default {
  ...shared,
  section: 'scan',
  base: shelfCss,
  title: 'Scan (15.1)',
  note: 'From Scan in the menu. Camera or Find looks up a code; Save this scan keeps it for Receiving or Stock count and stays here; Send now sends what waits; picking page opens Pick and pack. A is a camera beside the card, B puts the camera and the answer on top.',
  variants: [
    v('A. Camera beside the card: nothing scanned yet', A({}, emptyCard), noteA),
    v('B. The answer on top: nothing scanned yet', B({ banner: emptyBanner, card: emptyB }), noteB),
    v('A. Found, ready to save for receiving', A({ value: CODE }, foundA), noteA),
    v('B. Found, ready to save for receiving', B({ banner: foundBanner, value: CODE, card: workB }), noteB),
    v('A. Code not found', A({ value: UNKNOWN }, missingA), noteA),
    v('B. Code not found', B({ banner: missingBanner, value: UNKNOWN, card: missingB }), noteB),
    v('A. Camera did not start, one scan still waiting', A({ failed: true }, emptyCard, 1), noteA),
    v('B. Camera did not start, one scan still waiting', B({ banner: failedBanner, card: emptyB, waiting: 1 }), noteB),
    v('Joined: camera did not start, A page with B words', joinedFailed, 'The A page. When the camera does not start, the camera box says so with the words from B; type the code in the box under it, or press Scan with the camera to try again.'),
  ],
};
