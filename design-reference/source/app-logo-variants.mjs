// Ten original marks for StockFlow. Each mark takes (a, b, bg): main colour, second colour, ground.
import { accent, fonts, icon } from './app-kit.mjs';
const INK = '#222222', W = '#ffffff';
const sq = (x, y, s, c, r = s * 0.24) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${r}" fill="${c}"/>`;
const bar = (x, y, w, h, c, r = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const line = (d, c, w, extra = 'stroke-linecap="round" stroke-linejoin="round"') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${extra}/>`;
const poly = (p, c) => `<polygon points="${p}" fill="${c}" stroke="${c}" stroke-width="4" stroke-linejoin="round"/>`;
let uid = 0;

export const marks = {
  route: (a, b) => line('M13 85H57a17.500 17.500 0 0 0 0-35H43a17.500 17.500 0 0 1 0-35H56', a, 17) + sq(68, 2, 27, b),
  rack: (a, b) => line('M90 12H16V50H84V88H10', a, 13, 'stroke-linejoin="round"') + sq(62, 21, 20.5, b, 4) + sq(18, 59, 20.5, b, 4),
  door: (a, b, bg) => `<path d="M10 44L50 11 90 44V89H10z" fill="${a}" stroke="${a}" stroke-width="10" stroke-linejoin="round"/>` + bar(26, 46, 48, 49, bg, 3) + bar(26, 53, 48, 5, a, 0) + bar(26, 63, 48, 5, a, 0) + sq(38, 73, 22, b, 4),
  halves: (a, b, bg) => { const id = `h${++uid}`; return `<clipPath id="${id}"><rect x="5" y="5" width="90" height="90" rx="24"/></clipPath><g clip-path="url(#${id})"><rect width="100" height="100" fill="${b}"/><path d="M70 0V29a21 21 0 0 1-21 21 19 19 0 0 0-19 19V100H0V0z" fill="${a}"/><path d="M70-4V29a21 21 0 0 1-21 21 19 19 0 0 0-19 19V104" fill="none" stroke="${bg}" stroke-width="9"/></g>`; },
  pallet: (a, b) => sq(32, 2, 35, b, 7) + sq(12.5, 41, 35, a, 7) + sq(52, 41, 35, a, 7) + bar(6, 81, 88, 7, a, 3) + bar(6, 86, 13, 12, a, 3) + bar(43.500, 86, 13, 12, a, 3) + bar(81, 86, 13, 12, a, 3),
  barcode: (a, b) => { let x = 5; return [10, 5, 12, 6, 12, 5, 10].map((w, i) => { const y = 10 + Math.abs(x + w / 2 - 50) * 0.78; const r = bar(x, y, w, 92 - y, i === 4 ? b : a, 1.5); x += w + 5; return r; }).join(''); },
  aisle: (a, b) => [[8, 26, 34, 42], [38, 62, 46, 54], [74, 92, 58, 66]].map(([t, u, v, w]) => poly(`6,${t} 29,${v} 29,${w} 6,${u}`, a) + poly(`94,${t} 71,${v} 71,${w} 94,${u}`, a)).join('') + sq(38.5, 38.5, 23, b, 5),
  pin: (a, b, bg) => `<path d="M30 5H70a18 18 0 0 1 18 18V53a18 18 0 0 1-18 18H66L50 95 34 71H30a18 18 0 0 1-18-18V23A18 18 0 0 1 30 5z" fill="${a}" stroke="${a}" stroke-width="2" stroke-linejoin="round"/>` + sq(34, 22, 32, bg, 7) + sq(43, 31, 14, b, 3),
  lift: (a, b) => line('M18 8V86H94', b, 13) + sq(36, 21, 50, a, 11),
  boxes: (a, b, bg) => `<rect x="11" y="11" width="48" height="48" rx="13" fill="none" stroke="${a}" stroke-width="16"/>` + sq(43, 43, 56, bg, 17) + sq(50, 50, 46, b, 12),
};
const svg = (k, s, a, b, bg) => `<svg width="${s}" height="${s}" viewBox="0 0 100 100" style="display:block;flex:none">${marks[k](a, b, bg)}</svg>`;
const o = (fill) => `<i class="o ${fill ? 'f' : ''}"></i>`;
export const words = { route: 'StockFlow', rack: 'StockFlow', door: 'stockflow', halves: 'StockFlow', pallet: 'stockflow', barcode: 'StockFlow', aisle: 'stockflow', pin: 'StockFlow', lift: 'stockflow', boxes: `St${o(0)}ckFl${o(1)}w` };

export const sheet = (k, first = [accent, INK]) => {
  const [a, b] = first;
  const main = k === 'boxes' ? `<b class="wd">${words[k]}</b>` : `${svg(k, 176, a, b, W)}<b class="wd">${words[k]}</b>`;
  return `<main>${main}</main><aside><div class="t" style="background:${accent}">${svg(k, 104, W, INK, accent)}</div><div class="t" style="background:${INK}">${svg(k, 104, accent, W, INK)}</div>
  <div class="use"><div class="sd"><span class="ln">${svg(k, 32, a, b, W)}<b>${words[k]}</b></span><span class="ni">${icon('home', 18)}Home</span><span class="nn">${icon('cart', 18)}Buying</span></div><div class="tb"><span>${svg(k, 20, a, b, W)}StockFlow</span></div></div></aside>`;
};

export default {
  section: 'app-logo',
  title: 'StockFlow logo: ten variations',
  note: 'Ten original marks. Each one is shown large, on pink, on black, in the app menu and in a browser tab. The Google results were looked at for the subject only; nothing is copied from them.',
  frame: { width: 1200, height: 560 }, cols: 2, accent, fonts, wait: 5000,
  base: `body{font-family:Figtree,sans-serif;background:#fff;color:${INK};display:flex}main{flex:1;display:flex;align-items:center;justify-content:center;gap:34px}.wd{font-size:86px;font-weight:700;letter-spacing:-.035em;line-height:1;white-space:nowrap}
aside{width:380px;display:grid;grid-template:210px 1fr/1fr 1fr;border-left:1px solid #ebebeb}.t{display:grid;place-items:center}.use{grid-column:1/3;background:#f2f2f2;padding:26px 30px 0;display:flex;flex-direction:column;gap:22px}
.sd{background:#fff;border-radius:14px;padding:20px;display:flex;flex-direction:column;gap:6px;font-size:15px;font-weight:500}.ln{display:flex;align-items:center;gap:10px;margin-bottom:12px}.ln b{font-size:21px;font-weight:700;letter-spacing:-.02em}.ni,.nn{display:flex;gap:10px;align-items:center;height:38px;padding:0 14px;border-radius:99px}.ni{background:${INK};color:#fff}
.tb span{display:inline-flex;align-items:center;gap:10px;background:#fff;border-radius:12px 12px 0 0;padding:12px 60px 14px 16px;font-size:14px}
.o{display:inline-block;width:.54em;height:.54em;border:.135em solid ${accent};border-radius:.155em;margin:0 .035em;vertical-align:-.012em}.o.f{background:${INK};border-color:${INK}}`,
  variants: [
    { name: 'The route: the S you have now, bolder and without the arrow', html: sheet('route') },
    { name: 'Rack S: shelves form the letter, boxes sit on them', html: sheet('rack') },
    { name: 'Half-open door: the box is just inside', html: sheet('door') },
    { name: 'Two halves: stock in, stock out, an S between them', html: sheet('halves') },
    { name: 'On the pallet: stacked and ready to go', html: sheet('pallet') },
    { name: 'Barcode roof: the bars make a warehouse', html: sheet('barcode', [INK, accent]) },
    { name: 'Down the aisle: shelves on both sides, box ahead', html: sheet('aisle', [INK, accent]) },
    { name: 'Shelf pin: every product has a place', html: sheet('pin') },
    { name: 'The lift: a forklift holding a box', html: sheet('lift') },
    { name: 'Boxes in the name: one empty, one full', html: sheet('boxes') },
  ],
};
