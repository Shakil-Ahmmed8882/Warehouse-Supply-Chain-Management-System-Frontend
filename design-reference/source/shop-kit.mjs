// Shared parts of the shop drawings (9.1 to 9.4). Records: assets/shops-money-data.json.
import fs from 'node:fs';
import { P } from './app-dash-kit.mjs';
import { page, pageCss } from './page-kit.mjs';
import { icon, pack, shared, truck, whiteTruck } from './receive-window-kit.mjs';

export { page, icon, pack, shared, truck, whiteTruck, P };

// The app's own colour for each product (lib/packArt toneOf).
const tint = (k, c, s) => Object.assign(P[k], { c, s });
tint('rice', '#f59e0b', '#fff3dc'); tint('flour', '#2b8fc0', '#e6f5fc'); tint('mango', '#d6457a', '#fde9ef');
tint('water', '#a32638', '#f9e8ea'); tint('biscuit', '#a8672b', '#f7ede3'); tint('soap', '#e8640c', '#ffecdd');

const data = JSON.parse(fs.readFileSync(new URL('../assets/shops-money-data.json', import.meta.url), 'utf8'));
export const shops = data['owner GET /shops?limit=50'];
export const shop = (name) => shops.find((s) => s.name === name);
export const ledger = (name) => data[`owner GET /shops/${shop(name).id}/payments`];
// What each shop has ordered, for the packs in its window (assets/so-flow-data.json).
export const goodsOf = {
  'Rupali Traders': ['rice', 'biscuit', 'flour', 'mango'],
  'Bhai Bhai Store': ['mango', 'water'],
  'Green Corner Shop': ['rice', 'biscuit', 'water'],
  'New Madina Store': ['mango', 'rice', 'water'],
};

export const num = (n) => Number(n).toLocaleString('en-US');
export const money = (v) => `BDT ${num(v)}`;
const tones = [['#f59e0b', '#fff3dc'], ['#e8640c', '#ffecdd'], ['#d6457a', '#fde9ef'], ['#2b8fc0', '#e6f5fc'], ['#2f8a53', '#e9f6ed'], ['#a8672b', '#f7ede3'], ['#a32638', '#f9e8ea'], ['#2d5fa8', '#e8eff8']];
export const toneOf = (name) => tones[[...name].reduce((sum, c) => (sum * 31 + c.charCodeAt(0)) % 100003, 0) % tones.length];

const s = (d, z = 16) => `<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
export const ic = {
  search: (z) => s('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4', z),
  phone: (z) => s('M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z', z),
  money: (z) => s('M2 6h20v12H2zM12 9.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM6 12h.01M18 12h.01', z),
  user: (z) => s('M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21a8 8 0 0 1 16 0', z),
  pin: (z) => s('M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4z', z),
  mail: (z) => s('M3 6h18v12H3zM3 7l9 7 9-7', z),
  chev: (z) => s('M9 6l6 6-6 6', z),
  down: (z) => s('M6 9l6 6 6-6', z),
  clock: (z) => s('M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2', z),
  truck: (z) => s('M2 6h12v10H2zM14 10h5l3 3v3h-8M6 19a2 2 0 1 0 0-.01M17 19a2 2 0 1 0 0-.01', z),
  home: (z) => s('M3 21V9l9-5 9 5v12M8 21v-7h8v7', z),
  cal: (z) => s('M4 6h16v15H4zM4 10h16M8 3v5M16 3v5', z),
};

/* ---------- drawn shops (dark walls as in the approved order list; no outlines) ---------- */
// The small shop of the order list: awning in the shop's colour, its goods in the window.
export const front = (name, w = 108, goods = goodsOf[name] ?? []) => {
  const awning = toneOf(name)[0];
  const shown = goods.slice(0, 3);
  return `<svg width="${w}" height="${(w * 104) / 150}" viewBox="0 0 150 104"><rect x="8" y="24" width="134" height="80" fill="#222"/><rect x="18" y="50" width="78" height="42" fill="#fff"/><rect x="104" y="50" width="28" height="54" fill="#fff"/>${shown.map((k, i) => `<svg x="${22 + i * 24 + [0, 24, 12, 0][shown.length]}" y="58" width="30" height="30" viewBox="0 0 30 30">${pack(k, 30)}</svg>`).join('')}${[0, 1, 2, 3, 4].map((i) => `<path d="M${i ? i * 30 : 6} 0H${i * 30 + (i === 4 ? 24 : 30)}L${i * 30 + 30} 26v8a15 10 0 0 1-30 0v-8z" fill="${i % 2 ? '#fff' : awning}" ${i % 2 ? 'stroke="#ebebeb"' : ''}/>`).join('')}</svg>`;
};

// The bigger shop with its name on the sign.
export const signFront = ({ name = 'Shop name', sub = '', w = 300, goods = goodsOf[name] ?? [], color }) => {
  const awning = color ?? (goodsOf[name] ? toneOf(name)[0] : '#ff385c');
  const stripes = Array.from({ length: 8 }, (_, i) => `<path d="M${10 + i * 35} 70h35v18a17.500 13 0 0 1-35 0z" fill="${i % 2 ? '#fff' : awning}" ${i % 2 ? 'stroke="#ebebeb"' : ''}/>`).join('');
  const window = [0, 1, 2, 3, 4, 5].map((i) => {
    const x = 46 + (i % 3) * 52;
    const y = i < 3 ? 116 : 158;
    const k = goods.length ? goods[i % goods.length] : null;
    return k
      ? `<rect x="${x}" y="${y}" width="42" height="36" rx="7" fill="${P[k].s}"/><svg x="${x + 6}" y="${y + 3}" width="30" height="30" viewBox="0 0 30 30">${pack(k, 30)}</svg>`
      : `<rect x="${x}" y="${y}" width="42" height="36" rx="7" fill="#f7f7f7"/>`;
  }).join('');
  return `<svg width="${w}" height="${(w * 232) / 300}" viewBox="0 0 300 232" font-family="Roboto">
<rect x="22" y="70" width="256" height="152" fill="#222"/><rect x="36" y="106" width="176" height="98" rx="4" fill="#fff"/>${window}
<rect x="224" y="112" width="42" height="110" rx="3" fill="#fff"/><rect x="231" y="120" width="28" height="44" rx="3" fill="#fdecf0"/><circle cx="255" cy="178" r="3.500" fill="#ff385c"/>
${stripes}<rect x="26" y="2" width="248" height="62" rx="12" fill="#fff" stroke="#e6e6e6"/>
<text x="150" y="${sub ? 31 : 40}" text-anchor="middle" font-size="${name.length > 18 ? 20 : 24}" font-weight="600" fill="${name === 'Shop name' ? '#929292' : '#222'}">${name}</text>${sub ? `<text x="150" y="51" text-anchor="middle" font-size="13" fill="#6a6a6a">${sub}</text>` : ''}
<rect x="6" y="220" width="288" height="9" rx="4.500" fill="#e6e6e6"/></svg>`;
};

export const css = `${pageCss}
h2,h3,p{margin:0}h3{font-size:16px;font-weight:600;letter-spacing:0}
.cardw{background:#fff;border-radius:14px;box-shadow:0 1px 6px rgba(0,0,0,.06);min-width:0;overflow:hidden}
.pad{padding:18px 20px}
.cs{font-size:13px;line-height:1.35}.f1{font-weight:600;line-height:1.3}.clip{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.r{text-align:right}.amb{color:#8a4b00;font-weight:600}.grn{color:#067647}
.big{font-size:20px;font-weight:600;line-height:1.3;font-variant-numeric:tabular-nums}
.btn{height:40px;padding:0 18px;border-radius:99px;border:1px solid #c1c1c1;background:#fff;color:#222;display:inline-flex;align-items:center;justify-content:center;gap:8px;font-size:14px;font-weight:500;white-space:nowrap}
.btn.p{background:#ff385c;border-color:#ff385c;color:#fff}.btn.wt{border-color:#fff}
.lnk{font-size:13px;font-weight:600;color:#c01240;white-space:nowrap}
.lb{font-size:16px;font-weight:500}.nr b{font-size:44px;line-height:1.15}
.av{border-radius:99px;display:grid;place-items:center;font:600 12px Roboto;font-style:normal;flex:none}
.tool{padding:12px 20px;flex:none;gap:12px}.chips{display:flex;gap:4px;flex-wrap:nowrap}.chips span{height:36px;padding:0 14px;border-radius:99px;display:flex;align-items:center;font-weight:500;color:#6a6a6a;white-space:nowrap}.chips span.on{background:#fdecf0;color:#c01240}
.search{width:272px;flex:none;height:40px;border:1px solid #c1c1c1;border-radius:99px;display:flex;align-items:center;gap:8px;padding:0 16px;color:#6a6a6a}
.mbar{height:8px;border-radius:4px;background:#f0f0f0;overflow:hidden}.mbar i{display:block;height:100%;border-radius:4px;background:#ff385c}
.pill{display:inline-flex;align-items:center;height:22px;padding:0 10px;border-radius:99px;font-size:12px;font-weight:600;white-space:nowrap}.pill.w{background:#fff3dc;color:#8a4b00}.pill.d{background:#e9f6ed;color:#067647}.pill.n{background:#f2f2f2;color:#6a6a6a}
.hr{border-top:1px solid #ebebeb}
.dot{width:40px;height:40px;border-radius:20px;display:grid;place-items:center;flex:none;background:#f2f2f2;color:#222}
.dot.w{background:#fff3dc;color:#8a4b00}.dot.g{background:#e9f6ed;color:#067647}.dot.i{background:#e6f5fc;color:#2b8fc0}
.fact{display:flex;align-items:center;gap:12px}.fact p:first-child{font-size:13px;color:#6a6a6a}.fact p+p{font-weight:600}
`;

export const sheet = (section, title, note, variants) => ({
  ...shared,
  section,
  title,
  note,
  variants: variants.map(([name, vnote, html, extra = '']) => ({ name, note: vnote, css: css + extra, html })),
});
