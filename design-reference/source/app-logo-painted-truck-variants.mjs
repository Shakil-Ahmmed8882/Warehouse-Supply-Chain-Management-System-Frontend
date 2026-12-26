// Round 4 of the logo: the owner circled the truck with "Stacked containers" and the name on its side.
// Here that truck is the logo itself. Colours are set per ground, so it holds on white, pink and black.
import { accent as P, fonts, icon } from './app-kit.mjs';
import { half } from './app-logo-halves-variants.mjs';
const K = '#222222', W = '#ffffff';
const r = (x, y, w, h, rx, c, x2 = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" ${x2}/>`;
const SQ = 'M12 5H88A7 7 0 0 1 95 12V88A7 7 0 0 1 88 95H12A7 7 0 0 1 5 88V12A7 7 0 0 1 12 5z';
const LONG = 'M12 0H146A12 12 0 0 1 158 12V88A12 12 0 0 1 146 100H12A12 12 0 0 1 0 88V12A12 12 0 0 1 12 0z';
const stack = half({ shape: SQ, extra: '<path d="M-5 35H105M-5 65H105" stroke="#000" stroke-width="5"/>' });
const load = half({ shape: LONG, cut: 'M112-5V24C112 43 98 50 79 50S46 57 46 76V105', gap: 9, extra: '<path d="M-5 33.500H165M-5 66.500H165" stroke="#000" stroke-width="5"/>' });
const at = (x, y, s, body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
const wheel = (x, y, rad, c, bg) => `<circle cx="${x}" cy="${y}" r="${rad * 1.24}" fill="${bg}"/><circle cx="${x}" cy="${y}" r="${rad}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${rad * 0.42}" fill="${bg}"/>`;
const name = (x, y, s, c) => `<text x="${x}" y="${y}" font-family="Figtree" font-weight="700" font-size="${s}" letter-spacing="${-s * 0.03}" fill="${c}">StockFlow</text>`;
const cab = (c, bg) => `<path d="M484 60H546A26 26 0 0 1 567.500 71.500L605 127A28 28 0 0 1 610 143V182A14 14 0 0 1 596 196H484z" fill="${c}"/><path d="M508 83H544L575 129H508z" fill="${bg}"/>`;
const wheels = (c, bg) => wheel(82, 200, 27, c, bg) + wheel(152, 200, 27, c, bg) + wheel(548, 200, 27, c, bg);
const wrap = (w, vb, body) => `<svg width="${w}" viewBox="${vb}" style="display:block;flex:none;overflow:visible">${body}</svg>`;

/* the big truck: box colour, outline, two mark colours, name, cab, wheels */
const truck = (w, bg, { box, line, a, b, t, c, o }) => wrap(w, '0 0 612 232', r(line ? 3 : 0, line ? 13 : 10, line ? 466 : 472, line ? 164 : 170, 18, box, line ? `stroke="${line}" stroke-width="6"` : '') + at(24, 45, 1, stack(a, b, box)) + name(137, 117.500, 66, t) + cab(c, bg) + wheels(o, bg));
const flat = (w, bg, { a, b, t, c, o }) => wrap(w, '0 0 612 232', at(4, 47, 1.24, stack(a, b, bg)) + name(134, 163, 71, t) + r(0, 172, 480, 14, 7, o) + cab(c, bg) + wheels(o, bg));
/* the short truck: the stacked containers are the load. Also the app icon of every version */
export const short = (w, bg, { a, b, c, o }) => wrap(w, '0 0 232 150', at(0, 10, 1, load(a, b, bg)) + `<path d="M166 38H193A14 14 0 0 1 204.500 44L223 71A15 15 0 0 1 226 80V103A8 8 0 0 1 218 111H166z" fill="${c}"/><path d="M178 50H191.500L206 72H178z" fill="${bg}"/>` + wheel(40, 118, 15.5, o, bg) + wheel(194, 118, 15.5, o, bg));

export const kits = {
  outline: { draw: truck, white: { box: W, line: K, a: P, b: K, t: K, c: P, o: K }, pink: { box: W, a: P, b: K, t: K, c: K, o: K }, black: { box: W, a: P, b: K, t: K, c: P, o: W } },
  black: { draw: truck, white: { box: K, a: P, b: W, t: W, c: P, o: K }, pink: { box: K, a: P, b: W, t: W, c: W, o: K }, black: { box: P, a: W, b: K, t: W, c: W, o: W } },
  pink: { draw: truck, white: { box: P, a: W, b: K, t: W, c: K, o: K }, pink: { box: W, a: P, b: K, t: P, c: K, o: K }, black: { box: P, a: W, b: K, t: W, c: W, o: W } },
  beside: { white: { a: P, b: K, t: K, c: P, o: K }, pink: { a: W, b: K, t: W, c: W, o: K }, black: { a: P, b: W, t: W, c: P, o: W } },
  flat: { draw: flat, white: { a: P, b: K, t: K, c: P, o: K }, pink: { a: W, b: K, t: W, c: W, o: K }, black: { a: P, b: W, t: W, c: P, o: W } },
};
const beside = (s) => (w, bg, k) => `<div style="display:flex;align-items:center;gap:${26 * s}px">${short(w, bg, k)}<b style="font-size:${84 * s}px;font-weight:700;letter-spacing:-.035em;line-height:1;color:${k.t}">StockFlow</b></div>`;
const small = { white: { a: P, b: K, c: P, o: K } }.white;
const sheet = (id) => { const k = kits[id]; const d = k.draw; const big = d ? d(590, W, k.white) : beside(1)(246, W, k.white); const tile = (bg, c) => (d ? d(290, bg, c) : beside(0.5)(122, bg, c));
  return `<main>${big}</main><aside><div style="background:${P}">${tile(P, k.pink)}</div><div style="background:${K}">${tile(K, k.black)}</div><div class="use"><span class="mn">${short(46, W, small)}<b>StockFlow</b></span><span class="tb">${short(26, W, small)}StockFlow</span></div></aside>`; };

export default {
  section: 'app-logo-painted-truck',
  title: 'StockFlow truck logo: five variations',
  note: 'The truck you circled is now the logo. Each is shown large, on pink, on black, and as the small version for the app menu and a browser tab, where the name on the truck would be too small to read.',
  frame: { width: 1200, height: 600 }, cols: 2, accent: P, fonts, wait: 5000,
  base: `body{font-family:Figtree,sans-serif;background:#fff;color:${K};display:flex}main{flex:1;display:grid;place-items:center}aside{width:410px;display:grid;grid-template-rows:215px 215px 1fr}aside>div{display:grid;place-items:center}
.use{background:#f2f2f2;display:flex!important;justify-content:center;gap:16px}.mn,.tb{display:inline-flex;align-items:center;gap:12px;background:#fff;border-radius:14px;height:66px;padding:0 20px;font-size:21px;letter-spacing:-.02em}.tb{font-size:14px;letter-spacing:0;gap:9px;height:44px;border-radius:10px;padding:0 18px}`,
  variants: [
    { name: 'As you circled it, with an outline so it shows on white', html: sheet('outline') },
    { name: 'Black trailer, pink cab', html: sheet('black') },
    { name: 'Pink trailer, black cab', html: sheet('pink') },
    { name: 'Containers are the load, name beside the truck', html: sheet('beside') },
    { name: 'Flatbed: the name itself is the cargo', html: sheet('flat') },
  ],
};
