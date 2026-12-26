// Shared parts of the transfers, stock counts and returns drawings. Records are the app's sample
// records in mock-data/api (no backend yet).
import fs from 'node:fs';
import { P, pack } from './app-dash-kit.mjs';
import { pageCss } from './page-kit.mjs';
import { btn, icon, shared, truck } from './receive-window-kit.mjs';
export { btn, icon, truck };

export const mock = (f) => JSON.parse(fs.readFileSync(new URL(`../../mock-data/api/${f}.json`, import.meta.url))).data;

const looks = [[/mango/i, 'box', '#e8640c', '#ffecdd'], [/orange/i, 'box', '#f59e0b', '#fff3dc'], [/hand wash|drink/i, 'bottle', '#2b8fc0', '#e6f5fc'], [/oil/i, 'bottle', '#c98a00', '#fdf3d8'], [/soap/i, 'bar', '#a8672b', '#f7ede3'], [/biscuit|cake/i, 'pouch', '#d6457a', '#fde9ef'], [/milk powder|laundry/i, 'pouch', '#2b8fc0', '#e6f5fc'], [/semolina|rice|flour/i, 'sack', '#2f8a53', '#e9f6ed'], [/./, 'tin', '#a8672b', '#f7ede3']];
const look = (name) => {
  if (!P[name]) { const [, kind, c, s] = looks.find(([r]) => r.test(name)); P[name] = { kind, c, s }; }
  return P[name];
};
export const pk = (name, size = 28) => { look(name); return pack(name, size); };
export const mark = (name, size = 44) => `<span class="mk" style="width:${size}px;height:${size}px;background:${look(name).s}">${pk(name, Math.round(size * 0.66))}</span>`;
export const day = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
export const sum = (a, f) => a.reduce((t, x) => t + f(x), 0);

const groups = [['Buying', ['Purchase orders', 'Arrivals', 'Put on a shelf', 'Suppliers']], ['Selling', ['Sales orders', 'Pick and pack', 'Dispatch', 'Invoices', 'Shops and dues']], ['Stock', ['Products', 'Transfers', 'Stock counts', 'Returns']], ['Company', ['Warehouses', 'Team']]];
const side = (active) => `<aside class="pk-side"><div class="pk-co">${truck(40, { a: '#ff385c', b: '#222', wheel: '#222' })}<div><strong>City Traders</strong><span>StockFlow</span></div></div>
<div class="pk-i top">Dashboard</div>${groups.map(([n, rows]) => `<div class="pk-g">${n}</div><div class="pk-sub">${rows.map((r) => `<div class="pk-i${r === active ? ' on' : ''}">${r}</div>`).join('')}</div>`).join('')}
<div class="pk-me"><i>KA</i><div><strong>Karim Ahmed</strong><span>Owner</span></div></div></aside>`;
export const page = ({ active, line, actions = '', body }) => `<div class="pk">${side(active)}<main class="pk-main"><header class="pk-bar"><div><h1>${active}</h1><p>${line}</p></div><div class="pk-act">${actions}</div></header><div class="pk-body">${body}</div></main></div>`;

export const banner = ({ label, big, of, art, h = 132 }) => `<div class="bn"><div class="bnr" style="height:${h}px"><div style="padding-bottom:16px"><p class="lb">${label}</p><p class="nr"><b>${big}</b><span>${of}</span></p></div><div class="art" style="gap:18px;padding-bottom:4px">${art}</div></div><div class="road"></div></div>`;
export const white = (w) => truck(w, { a: '#fff', b: '#222', wheel: '#222' });
export const box = (names, size = 24, per = 6) => `<div style="display:grid;grid-template-columns:repeat(${per},${size}px);gap:6px;background:#fff;border-radius:8px;padding:8px">${names.map((n) => pk(n, size)).join('')}</div>`;

// A window of the app (MultipageModal). done: a result page with a green tick.
export const win = ({ title, line, top = '', body, foot }) => `<div class="md"><header class="mh"><h2>${title}</h2><p class="bm mu">${line}</p><span class="cl">${icon.x(16)}</span></header>${top}<div class="bd">${body}</div><footer class="ft">${foot}</footer></div>`;
export const done = (head, text, rows) => `<div class="done"><span class="ok-dot">${icon.tick(40)}</span><h2>${head}</h2><p class="mu">${text}</p></div><div class="stack">${rows.map(([a, b]) => `<div class="kv"><span class="mu">${a}</span><b>${b}</b></div>`).join('')}</div>`;
// The windows a screen opens, side by side over the dimmed page.
export const opens = (items) => `<div class="ops">${items.map(([tag, html], i) => `<div class="opc"><p class="tag"><b>${i + 1}</b>${tag}</p>${html}</div>`).join('')}</div>`;

export const css = `${pageCss}
.t22{font-size:22px;font-weight:600;line-height:1.25;margin:0}.pn{background:#fff;border-radius:14px;box-shadow:0 1px 6px rgba(0,0,0,.06);min-width:0}
.pd{padding:18px 20px;display:flex;flex-direction:column;gap:12px}
.soft{box-shadow:0 1px 8px rgba(0,0,0,.07);border-radius:14px;background:#fff}
.b{height:44px;font-size:15px;padding:0 22px}.b.sm{height:36px;font-size:14px;padding:0 16px}
.chip{display:inline-flex;align-items:center;height:26px;padding:0 12px;border-radius:99px;background:#f2f2f2;font-size:12px;font-weight:600;white-space:nowrap}.chip.pink{background:#fdecf0;color:#c01240}.chip.green{background:#e7f6ee;color:#067647}.chip.amber{background:#fff3dc;color:#8a4b00}
.f1{font-weight:600;line-height:1.3}.k{font-size:20px;font-weight:600;line-height:1.3;font-variant-numeric:tabular-nums}
.acts{display:flex;justify-content:flex-end;gap:10px;align-items:center}
.bn .bnr{padding:0 28px}.on{background:#fdecf0}
.ops{display:flex;gap:24px;width:1440px;height:900px;background:#8b8b8b;padding:28px 24px;align-items:flex-start;text-align:left}
.opc{flex:1;min-width:0;display:flex;flex-direction:column;gap:12px}.tag{display:flex;align-items:center;gap:8px;color:#fff;font-weight:600;font-size:13px;min-height:24px}.tag b{width:24px;height:24px;border-radius:12px;background:#fff;color:#c01240;display:grid;place-items:center;flex:none}
.ops .md{position:static;zoom:1;width:100%;min-height:0}.ops .bd{padding:20px 28px}.ops .mh{padding-left:28px}.ops .ft{padding:16px 28px}.ops .bnr{padding:0 28px}
.done{display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;padding:8px 0}.ok-dot{width:72px;height:72px;border-radius:36px;background:#e7f6ee;color:#067647;display:grid;place-items:center}
.stack{box-shadow:0 1px 8px rgba(0,0,0,.07);border-radius:14px;padding:4px 16px}.kv{display:flex;justify-content:space-between;gap:16px;padding:10px 0}.kv+.kv{border-top:1px solid #ebebeb}.kv b{font-weight:600}
.ln{display:flex;align-items:center;gap:12px;box-shadow:0 1px 8px rgba(0,0,0,.07);border-radius:14px;padding:10px 14px;background:#fff;min-width:0}
`;
export const sheet = (o) => ({ ...shared, ...o });
