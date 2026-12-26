// Round 3 of the logo: the ticked "Softer curve" (two halves, S between them) as trucks, containers and roads.
import { accent, fonts } from './app-kit.mjs';
import { SOFT, half } from './app-logo-halves-variants.mjs';
const INK = '#222222', W = '#ffffff';
const ln = (d, c, w, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const rect = (x1, y1, x2, y2, r) => `M${x1 + r} ${y1}H${x2 - r}A${r} ${r} 0 0 1 ${x2} ${y1 + r}V${y2 - r}A${r} ${r} 0 0 1 ${x2 - r} ${y2}H${x1 + r}A${r} ${r} 0 0 1 ${x1} ${y2 - r}V${y1 + r}A${r} ${r} 0 0 1 ${x1 + r} ${y1}z`;
const fill = (d, c) => `<path d="${d}" fill="${c}"/>`;
const wheel = (x, y, r, c, bg) => `<circle cx="${x}" cy="${y}" r="${r + 4}" fill="${bg}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r * 0.34}" fill="${bg}"/>`;
const soft = half({});
const TURN = 'M75-5V30A20 20 0 0 1 55 50H45A20 20 0 0 0 25 70V105';

const marks = {
  boxtruck: (a, b, bg) => `<g transform="translate(-2 12) scale(.68)">${soft(a, b, bg)}</g>` + fill('M67 38H79A9 9 0 0 1 86.500 42L94.500 53A10 10 0 0 1 96.500 59V69.600A7 7 0 0 1 89.500 76.600H67z', b) + fill('M73 45H79L86.500 55.500H73z', bg) + wheel(22, 80, 9.5, b, bg) + wheel(80, 80, 9.5, b, bg),
  cab: half({ shape: 'M13 16H57A9 9 0 0 1 66 25V34H79A11 11 0 0 1 88 38.700L95 49A11 11 0 0 1 97 55.500V71A8 8 0 0 1 89 79H13A9 9 0 0 1 4 70V25A9 9 0 0 1 13 16z', cut: 'M67-5V38C67 50 59 54 51 54S35 58 35 68V105', gap: 7, over: (a, b, bg) => fill('M77 41.500H80.500L88 52.500H77z', bg) + wheel(21, 81, 9.5, b, bg) + wheel(78, 81, 9.5, b, bg) }),
  doors: half({ shape: rect(6, 5, 94, 95, 9), over: (a, b, bg) => ln('M17 17V83M37 17V38M83 17V83M63 62V83', bg, 4) + ln('M37 28H47M63 72H53', bg, 4) }),
  long: half({ shape: rect(1, 23, 99, 77, 8), cut: 'M68-5V34C68 45 59 50 50 50S32 55 32 66V105', gap: 8, over: (a, b, bg) => ln('M13 35V65M25 35V58M38 35V44M87 35V65M75 42V65M62 56V65', bg, 4) }),
  stack: half({ shape: rect(5, 5, 95, 95, 7), extra: '<path d="M-5 35H105M-5 65H105" stroke="#000" stroke-width="5"/>' }),
  crane: (a, b, bg) => `<g transform="translate(15.500 30) scale(.69)">${soft(a, b, bg)}</g>` + ln('M37 3V16M63 3V16', b, 5) + fill(rect(17, 17, 83, 26, 4), b),
  behind: half({ shape: rect(8, 3, 92, 77, 12), cut: 'M70-5V18C70 34 62 40 50 40S30 46 30 62V105', gap: 8, over: (a, b, bg) => fill(rect(12, 82, 88, 89, 3), b) + fill(rect(16, 82, 33, 98, 4), b) + fill(rect(67, 82, 84, 98, 4), b) + fill(rect(14, 65, 21, 71, 2), bg) + fill(rect(79, 65, 86, 71, 2), bg) }),
  road: half({ cut: TURN, gap: 27, over: (a, b) => ln('M75 9V30A20 20 0 0 1 55 50H45A20 20 0 0 0 25 70V91', b, 4, 'stroke-dasharray="7 9.500"') }),
  drive: half({ cut: TURN, gap: 28, over: (a, b) => fill(rect(33, 43.500, 55, 56.500, 3), a) + fill(rect(57.500, 44.500, 67, 55.500, 4), b) }),
  cube: (a, b, bg) => `<g transform="translate(2 3) scale(.96)">${fill('M36 46L4 30 66-1 98 15z', a)}${fill('M4 30L36 46V96L4 80z', b)}<g transform="matrix(.62 -.31 0 .5 36 46)">${half({ shape: rect(0, 0, 100, 100, 0.1), gap: 11 })(a, b, bg)}</g>${ln('M4 30L36 46 98 15M36 46V96', bg, 4.5)}${ln('M13 45V74M24 50V80', bg, 3.5)}</g>`,
};
const svg = (k, s, a, b, bg) => `<svg width="${s}" height="${s}" viewBox="0 0 100 100" style="display:block;flex:none;overflow:visible">${marks[k](a, b, bg)}</svg>`;
const van = (k) => `<div class="van"><div class="tr">${svg(k, 50, accent, INK, W)}<b>StockFlow</b></div><svg class="cb" width="74" height="96" viewBox="0 0 74 96"><path d="M4 12H40a14 14 0 0 1 12 7l16 26a14 14 0 0 1 2 7.500V84a8 8 0 0 1-8 8H4z" fill="${accent}"/><path d="M16 24H38l13 22H16z" fill="#f2f2f2"/></svg>${[34, 78, 262].map((x) => `<i style="left:${x}px"></i>`).join('')}</div>`;
const sheet = (k) => `<main>${svg(k, 184, accent, INK, W)}<b class="wd">StockFlow</b></main><aside><div class="t" style="background:${accent}">${svg(k, 108, W, INK, accent)}</div><div class="t" style="background:${INK}">${svg(k, 108, accent, W, INK)}</div><div class="use">${van(k)}<div class="tb"><span>${svg(k, 20, accent, INK, W)}StockFlow</span></div></div></aside>`;

export default {
  section: 'app-logo-truck',
  title: 'StockFlow logo with trucks and containers: ten variations',
  note: 'All start from "Softer curve", the one you ticked: two halves with an S between them. Each is shown large, on pink, on black, painted on a truck and in a browser tab.',
  frame: { width: 1200, height: 560 }, cols: 2, accent, fonts, wait: 5000,
  base: `body{font-family:Figtree,sans-serif;background:#fff;color:${INK};display:flex}main{flex:1;display:flex;align-items:center;justify-content:center;gap:36px}.wd{font-size:86px;font-weight:700;letter-spacing:-.035em;line-height:1}
aside{width:380px;display:grid;grid-template:210px 1fr/1fr 1fr}.t{display:grid;place-items:center}.use{grid-column:1/3;background:#f2f2f2;padding:44px 24px 0;position:relative}
.van{position:relative;height:176px;border-bottom:3px solid #c1c1c1}.tr{position:absolute;left:0;top:0;width:250px;height:142px;background:#fff;border-radius:10px;display:flex;align-items:center;justify-content:center;gap:14px;font-size:31px;letter-spacing:-.03em}.cb{position:absolute;left:254px;top:50px}.van i{position:absolute;bottom:0;width:38px;height:38px;border-radius:99px;background:${INK};border:9px solid ${INK};background:#f2f2f2;outline:5px solid #f2f2f2}
.tb{position:absolute;left:24px;bottom:0}.tb span{display:inline-flex;align-items:center;gap:10px;background:#fff;border-radius:12px 12px 0 0;padding:13px 70px 15px 18px;font-size:14px}`,
  variants: [
    { name: 'Box truck: your logo is the cargo', html: sheet('boxtruck') },
    { name: 'Trailer and cab: the S joins the two', html: sheet('cab') },
    { name: 'Container doors: with locking bars', html: sheet('doors') },
    { name: 'Long container: side view with ribs', html: sheet('long') },
    { name: 'Stacked containers: three high', html: sheet('stack') },
    { name: 'On the crane: a container being lifted', html: sheet('crane') },
    { name: 'Truck from behind: doors, lights and wheels', html: sheet('behind') },
    { name: 'The road: the S is a road with lane marks', html: sheet('road') },
    { name: 'On the road: a truck drives along the S', html: sheet('drive') },
    { name: 'Container in 3D: the S on its long side', html: sheet('cube') },
  ],
};
