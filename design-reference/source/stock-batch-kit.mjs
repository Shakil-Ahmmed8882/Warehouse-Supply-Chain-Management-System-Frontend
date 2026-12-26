// Shared parts of the sheets 12.4, 12.5 and 12.6: the sample records' packs, the app's menu, windows.
// Records: mock-data/api/ (no backend yet). Pack shapes and colours follow lib/packArt.ts.
import fs from 'node:fs';
import { P, pack, truck } from './app-dash-kit.mjs';
import { base, icon, shared } from './receive-window-kit.mjs';
import { page, pageCss } from './page-kit.mjs';
export { pack, truck, icon, shared };

export const data = (n) => JSON.parse(fs.readFileSync(new URL(`../../mock-data/api/${n}.json`, import.meta.url))).data;

const tones = [['#f59e0b', '#fff3dc'], ['#e8640c', '#ffecdd'], ['#d6457a', '#fde9ef'], ['#2b8fc0', '#e6f5fc'], ['#2f8a53', '#e9f6ed'], ['#a8672b', '#f7ede3'], ['#a32638', '#f9e8ea'], ['#2d5fa8', '#e8eff8']];
const kinds = [[/water|oil|sauce|shampoo|liquid|cleaner|vinegar/, 'bottle'], [/juice|drink|milk(?! powder)|dairy|lassi|beverage/, 'box'], [/rice|flour|atta|sugar|salt|dal\b|pulse|grain|lentil/, 'sack'], [/powder|\btea\b|coffee|\btin\b|\bcan\b|ghee/, 'tin'], [/soap|\bbar\b/, 'bar'], [/notebook|book|\bpen\b|paper|stationery/, 'book'], [/biscuit|chips|snack|noodle|spice|candy|chocolate|crisp/, 'pouch']];
// the key of a product's pack, registered on first use
export const key = (name) => {
  if (!P[name]) {
    let sum = 0;
    for (const c of name) sum = (sum * 31 + c.charCodeAt(0)) % 100003;
    const [c, s] = tones[sum % tones.length];
    P[name] = { name, c, s, kind: (kinds.find(([re]) => re.test(name.toLowerCase())) || [0, 'box'])[1] };
  }
  return name;
};
export const soft = (name) => P[key(name)].s;
export const mk = (name, size = 44) => `<span class="mk" style="width:${size}px;height:${size}px;background:${soft(name)}">${pack(key(name), Math.round(size * 0.68))}</span>`;
export const row = (name, n, size = 22) => Array.from({ length: n }, () => pack(key(name), size)).join('');

export const n = (v) => v.toLocaleString('en-US');
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const date = (iso) => `${Number(iso.slice(8, 10))} ${MONTHS[Number(iso.slice(5, 7)) - 1]}`;
export const fullDate = (iso) => `${date(iso)} ${iso.slice(0, 4)}`;
export const daysFrom = (iso) => Math.round((Date.parse(iso.slice(0, 10)) - Date.parse('2026-12-27')) / 864e5);

// The signed-in frame, with the pages of this group added to the menu and the sample user.
export const screen = ({ active, ...rest }) => {
  let html = page({ active, ...rest })
    .replace(/<div class="pk-i([^"]*)">Suppliers/, `<div class="pk-i${active === 'Reorder planner' ? ' on' : ''}">Reorder planner</div><div class="pk-i$1">Suppliers`)
    .replace(/(<div class="pk-i[^"]*">Products<\/div>)/, `$1<div class="pk-i${active === 'Batches' ? ' on' : ''}">Batches</div>`);
  return html;
};

export const btn = (t, kind = '') => `<span class="b ${kind}">${t}</span>`;
export const pill = (t, tone = 'soft') => `<span class="tg ${tone}">${t}</span>`;

/* windows: a pink banner window (A) and a two-column window (B) */
export const dim = (under, over) => `<div style="position:relative;width:1440px;height:900px;overflow:hidden">${under}<div class="veil"></div>${over}</div>`;
export const win = ({ width = 640, title, line, banner = '', body, foot }) => `<div class="wrap"><div class="md" style="width:${width}px"><header class="mh"><h2>${title}</h2><p class="mu">${line}</p><span class="cl">${icon.x(16)}</span></header>${banner}<div class="bd">${body}</div><footer class="ft">${foot}</footer></div></div>`;
export const split = ({ left, title, line, body, foot, width = 900, height = 540 }) => `<div class="wrap"><div class="md" style="width:${width}px;min-height:${height}px;flex-direction:row"><div class="lf">${left}</div><div style="flex:1;display:flex;flex-direction:column;min-width:0"><header class="mh" style="border:0;padding-bottom:4px"><h2>${title}</h2><p class="mu">${line}</p><span class="cl">${icon.x(16)}</span></header><div class="bd">${body}</div><footer class="ft">${foot}</footer></div></div></div>`;
export const banner = (label, big, of, art) => `<div class="bn"><div class="bnr"><div style="padding-bottom:14px"><p class="lb">${label}</p><p class="nr"><b>${big}</b><span>${of}</span></p></div><div style="display:flex;align-items:flex-end;gap:14px">${art}</div></div><div class="road"></div></div>`;
export const done = (title, line) => `<div class="okk"><span>${icon.tick(30)}</span><h3 style="font-size:20px">${title}</h3><p class="mu">${line}</p></div>`;
export const drawer = ({ width = 440, title, line, body, foot }) => `<aside class="dr" style="width:${width}px"><header class="mh"><h2>${title}</h2><p class="mu">${line}</p><span class="cl">${icon.x(16)}</span></header><div class="bd" style="flex:1">${body}</div><footer class="ft">${foot}</footer></aside>`;

export const css = `${base}${pageCss}
h1,h2,h3{font-weight:600}h2{font-size:22px}h3{font-size:16px}
.card{background:#fff;border-radius:14px;box-shadow:0 1px 6px rgba(0,0,0,.06);padding:20px;display:flex;flex-direction:column;gap:14px;min-width:0;min-height:0}
.b{height:40px;font-size:14px;padding:0 20px}.ft .b{height:44px}
.inp{height:40px;border:1px solid #c1c1c1;border-radius:99px;display:flex;align-items:center;padding:0 16px;color:#6a6a6a;background:#fff;gap:8px;white-space:nowrap}
.tg{display:inline-flex;align-items:center;height:24px;padding:0 10px;border-radius:99px;font-size:12px;font-weight:600;white-space:nowrap}.tg.soft{background:#fdecf0;color:#c01240}.tg.grey{background:#f2f2f2;color:#444}.tg.green{background:#e7f6ee;color:#067647}.tg.amber{background:#fff3dc;color:#8a4b00}
.sep{border-top:1px solid #ebebeb}
.veil{position:absolute;inset:0;background:rgba(0,0,0,.45)}
.wrap{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.md{position:relative;zoom:1;left:auto;top:auto;min-height:0;background:#fff;border-radius:20px;overflow:hidden;display:flex;flex-direction:column}
.dr{position:absolute;right:0;top:0;bottom:0;background:#fff;border-radius:20px 0 0 20px;display:flex;flex-direction:column;overflow:hidden}
.mh{position:relative;padding:20px 64px 16px 28px}.bd{padding:20px 28px;gap:14px}.ft{padding:16px 28px}
.lf{width:340px;flex:none;background:#ff385c;color:#fff;padding:28px;display:flex;flex-direction:column;justify-content:space-between;gap:20px}
.bnr{padding:0 28px;height:128px}
.tile{background:#fff;border-radius:10px;padding:10px;color:#222}
.okk{display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px;padding:12px 0}.okk>span{width:56px;height:56px;border-radius:99px;background:#067647;color:#fff;display:grid;place-items:center}
.ch{display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:14px;background:#fff;box-shadow:0 1px 6px rgba(0,0,0,.08)}.ch.on{background:#fdecf0;box-shadow:none}
.dot{width:18px;height:18px;border-radius:99px;border:1px solid #c1c1c1;flex:none;background:#fff}.ch.on .dot{border:6px solid #ff385c}
.area{border:1px solid #c1c1c1;border-radius:14px;padding:12px 16px;min-height:72px;color:#6a6a6a;font-size:14px}.area.f{color:#222}
`;
