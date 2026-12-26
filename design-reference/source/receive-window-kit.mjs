// The one window of "receive a delivery": the shell of the approved count step
// (assets/receive-delivery.png), shared by receive-quality-variants and receive-saved-variants.
// The window is written in the app's own pixels and zoomed to .9, which is how the approved picture was taken.
import fs from 'node:fs';
import { P, pack, truck } from './app-dash-kit.mjs';
export { pack, truck };

// The app gives each name its own colour (lib/packArt toneOf): rice is amber, flour is sky.
Object.assign(P.rice, { c: '#f59e0b', s: '#fff3dc' });
Object.assign(P.flour, { c: '#2b8fc0', s: '#e6f5fc' });

export const who = 'Golden Grain Mills';
export const order = `PO-7 from ${who}`;
export const goods = {
  rice: { k: 'rice', name: P.rice.name, batch: 'B-O-7-1', n: 40 },
  flour: { k: 'flour', name: P.flour.name, batch: 'B-O-7-2', n: 100 },
};
export const expiry = '28 Jan 2027';
export const reason = 'Torn packs';
// The two damaged flour packs of the example.
export const torn = [37, 38];

const shot = `data:image/png;base64,${fs.readFileSync(new URL('../assets/dashboard-now.png', import.meta.url)).toString('base64')}`;

const svg = (d, s = 16, w = 2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
export const icon = {
  x: (s) => svg('M6 6l12 12M18 6L6 18', s),
  tick: (s) => svg('M20 6L9 17l-5-5', s),
  warn: (s) => svg('M10.3 4L2.5 18a2 2 0 0 0 1.700 3h15.600a2 2 0 0 0 1.700-3L13.700 4a2 2 0 0 0-3.400 0zM12 9v4M12 17h.01', s),
  plus: (s) => svg('M5 12h14M12 5v14', s),
  print: (s) => svg('M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7H6z', s),
  arrow: (s) => svg('M5 12h14M13 6l6 6-6 6', s, 2.4),
};

/* ---------- small parts ---------- */
export const mark = (k, size = 44) => `<span class="mk" style="width:${size}px;height:${size}px;background:${P[k].s}">${pack(k, Math.round(size * 0.64))}</span>`;
export const name = (k, sub, size = 44) => `<div class="rw" style="gap:12px;min-width:0">${mark(k, size)}<div style="min-width:0"><h3>${goods[k].name}</h3><p class="cs mu">${sub}</p></div></div>`;
export const btn = (t, kind = '') => `<span class="b ${kind}">${t}</span>`;
export const pill = (t, kind = '') => `<span class="pl ${kind}">${t}</span>`;
export const allClear = `<div class="rw" style="gap:8px">${pill('All are good')}${pill('Clear')}</div>`;
export const another = `<p class="gh">${icon.plus(16)}Another batch of this product</p>`;
export const reasonField = (style = '') => `<label class="fd" style="${style}"><span>What is wrong? <em>(optional)</em></span><i>${reason}</i></label>`;
export const ok = (t) => `<p class="st ok">${icon.tick(16)}${t}</p>`;
export const warn = (t) => `<p class="st wn">${icon.warn(16)}${t}</p>`;
export const tap = 'Every square is one piece. Tap the damaged ones.';

// The tap grid of the app: one square per piece, a damaged one turns red with a cross.
export const squares = (k, count, marked = [], per = 20, gap = 5, from = 0) =>
  `<div class="sq" style="grid-template-columns:repeat(${per},1fr);gap:${gap}px">${Array.from({ length: count }, (_, i) => {
    const bad = marked.includes(i + from);
    return `<span style="background:${bad ? '#c50000' : P[k].s};${bad ? 'color:#fff' : ''}">${bad ? icon.x('62%') : pack(k, '76%')}</span>`;
  }).join('')}</div>`;

/* ---------- drawn pictures ---------- */
// The truck of the approved banner with the packs that came off it. Items: 'rice', 'flour' or 'bad'.
export const packsBox = (items, size = 24, per = 5) => `<div style="display:grid;grid-template-columns:repeat(${per},${size}px);gap:6px;background:#fff;border-radius:8px;padding:8px">${items.map((k) => (k === 'bad'
  ? `<span style="width:${size}px;height:${size}px;border-radius:6px;background:#c50000;color:#fff;display:grid;place-items:center">${icon.x(size * 0.7)}</span>`
  : pack(k, size))).join('')}</div>`;
export const whiteTruck = (w = 160) => truck(w, { a: '#fff', b: '#222', wheel: '#222' });
export const mixed = ['rice', 'rice', 'rice', 'rice', 'rice', 'flour', 'flour', 'flour', 'flour', 'flour'];
export const mixedTorn = ['rice', 'rice', 'rice', 'rice', 'rice', 'flour', 'flour', 'flour', 'bad', 'bad'];
export const truckBox = (items) => `<div class="rw" style="gap:16px;align-items:flex-end">${whiteTruck()}<div style="margin-bottom:4px">${packsBox(items)}</div></div>`;

// The warehouse of the dashboard banner, with two shelves.
export const house = (rows) => `<div style="width:176px;height:104px;background:#222;clip-path:polygon(0 30%,50% 0,100% 30%,100% 100%,0 100%);display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;padding-bottom:6px">
<p style="color:#fff;font-size:12px;font-weight:600;margin-bottom:2px">Dhaka Main</p>${rows.map((row) => `<div class="rw" style="gap:5px;background:#fff;padding:2px 6px;border-radius:3px;width:148px;justify-content:center">${row.map((k) => pack(k, 24)).join('')}</div>`).join('')}</div>`;

// Ink shelves; an empty place is drawn dashed, it still waits.
export const rack = (rows, size = 28, white = false) => `<div style="display:flex;flex-direction:column;gap:6px;border-left:3px solid #e6e6e6;border-right:3px solid #e6e6e6;padding:4px 8px 0;${white ? 'background:#fff' : ''}">${rows.map((row) => `<div style="display:flex;gap:5px;border-bottom:3px solid #e6e6e6;padding-bottom:1px;min-height:${size + 4}px;align-items:flex-end">${row.map((k) => (k
  ? pack(k, size)
  : `<span style="width:${size}px;height:${size - 2}px;border:1px dashed #929292;border-radius:5px"></span>`)).join('')}</div>`).join('')}</div>`;

// Sacks stacked on a wooden pallet.
export const pallet = (inner) => `<div style="width:100%">${inner}<div style="height:7px;background:#a8672b;border-radius:2px;margin-top:5px"></div><div style="display:flex;justify-content:space-between;padding:0 6px">${'<i style="width:34px;height:9px;background:#a8672b;border-radius:0 0 3px 3px"></i>'.repeat(3)}</div></div>`;

/* ---------- the window ---------- */
export const banner = ({ label, big, of, art, under = '' }) => `<div class="bn"><div class="bnr"><div style="padding-bottom:14px"><p class="lb">${label}</p><p class="nr"><b>${big}</b><span>${of}</span></p>${under}</div><div class="art">${art}</div></div><div class="road"></div></div>`;
export const win = ({ title, line, banner: top, body, foot, bodyStyle = '' }) => `<div class="bg"><div class="md">
<header class="mh"><h2>${title}</h2><p class="bm mu">${line}</p><span class="cl">${icon.x(16)}</span></header>${top}
<div class="bd" style="${bodyStyle}">${body}</div><footer class="ft">${foot}</footer></div></div>`;

export const quality = ({ count = '', label = 'Good pieces', big, of, art, under, body, next = 'Save the receipt', bodyStyle }) => win({
  title: 'Check the quality',
  line: `${order}${count ? `, ${count}` : ''}`,
  banner: banner({ label, big, of: `of ${of} pieces`, art, under }),
  body,
  bodyStyle,
  foot: btn('Back to count') + btn(next, 'p'),
});

export const base = `body{font-family:Roboto,sans-serif;color:#222;font-size:14px;line-height:1.43;-webkit-font-smoothing:antialiased}svg{display:block;flex:none}em,i{font-style:normal}
.bg{width:1440px;height:900px;position:relative;background:linear-gradient(rgba(0,0,0,.5),rgba(0,0,0,.5)),url(${shot}) -92px 0/1728px auto no-repeat}
.md{position:absolute;zoom:.9;left:288px;top:79px;width:1024px;min-height:709px;background:#fff;border-radius:20px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 0 0 1px rgba(0,0,0,.02),0 2px 6px rgba(0,0,0,.04),0 4px 8px rgba(0,0,0,.1)}
.mh{position:relative;padding:20px 64px 20px 32px;border-bottom:1px solid #ebebeb;flex:none}h2{font-size:22px;font-weight:500;line-height:1.18;letter-spacing:-.44px;margin-bottom:2px}h3{font-size:16px;font-weight:500;line-height:1.25}
.bm{font-size:16px;line-height:1.5}.mu{color:#6a6a6a}.cs{font-size:13px;line-height:1.3}.tm{font-size:16px;font-weight:600;line-height:1.25}.num{font-variant-numeric:tabular-nums}
.cl{position:absolute;right:20px;top:20px;width:32px;height:32px;border-radius:99px;border:2px solid #ff385c;color:#ff385c;display:grid;place-items:center}
.bn{background:#ff385c;color:#fff;flex:none}.bnr{height:124px;display:flex;align-items:flex-end;justify-content:space-between;gap:24px;padding:0 32px}.lb{font-size:16px;font-weight:500;line-height:1.25}.nr{display:flex;align-items:baseline;gap:8px}.nr b{font-size:48px;font-weight:600;line-height:1.2;font-variant-numeric:tabular-nums}.nr span{font-size:16px;font-weight:600}.art{display:flex;align-items:flex-end}
.road{height:16px;background:repeating-linear-gradient(90deg,transparent 0 14px,#fff 14px 42px,transparent 42px 56px) 0 50%/56px 3px repeat-x #222}
.bd{padding:24px 32px;display:flex;flex-direction:column;gap:16px;flex:1}
.ft{display:flex;justify-content:flex-end;gap:12px;padding:20px 32px;border-top:1px solid #ebebeb;flex:none}
.b{height:48px;padding:0 24px;border-radius:99px;border:1px solid #c1c1c1;background:#fff;display:inline-flex;align-items:center;justify-content:center;gap:8px;font-size:16px;font-weight:500;white-space:nowrap}.b.p{background:#ff385c;border-color:#ff385c;color:#fff}
.pl{height:36px;padding:0 16px;border-radius:99px;border:1px solid #c1c1c1;display:inline-flex;align-items:center;font-weight:500;white-space:nowrap}
.gh{display:flex;align-items:center;gap:8px;font-weight:500;height:24px;white-space:nowrap}
.rw{display:flex;align-items:center}.sb{justify-content:space-between;gap:16px}.col{display:flex;flex-direction:column;min-width:0}
.two{display:grid;grid-template-columns:1fr 1fr;gap:16px}.cd{border:1px solid #ddd;border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:12px;min-width:0}
.mk{border-radius:8px;display:grid;place-items:center;flex:none}
.sq{display:grid}.sq>span{aspect-ratio:1;border-radius:7px;display:grid;place-items:center;min-width:0;overflow:hidden}
.fd{display:flex;flex-direction:column;gap:6px;min-width:0}.fd>span{font-size:14px;font-weight:500}.fd em{font-weight:400;color:#6a6a6a}.fd i{height:44px;border:1px solid #c1c1c1;border-radius:99px;display:flex;align-items:center;padding:0 18px;font-size:16px;white-space:nowrap}
.st{display:flex;align-items:center;gap:8px;font-size:13px;white-space:nowrap}.st.ok{color:#067647}.st.wn{color:#8a4b00}.red{color:#c50000}`;

export const shared = {
  frame: { width: 1440, height: 900 },
  cols: 2,
  accent: '#ff385c',
  fonts: 'https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600;700&display=swap',
  base,
};
