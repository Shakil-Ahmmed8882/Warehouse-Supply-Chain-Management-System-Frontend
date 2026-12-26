// Ten ways to replace the icon rail + second panel. Pages and groups come from
// src/modules/company/workspace-shell/workspace-nav.ts; counts are the demo company's waiting work.
import fs from 'node:fs';
import { truck } from './app-dash-kit.mjs';

const root = new URL('../../', import.meta.url);
const b64 = (p) => fs.readFileSync(new URL(p, root)).toString('base64');
const shot = `data:image/png;base64,${b64('design-reference/assets/company-dashboard-shot.png')}`;
const face = (name, weight) => `@font-face{font-family:PN;font-weight:${weight};src:url(data:font/woff2;base64,${b64(`src/app/fonts/ProximaNova-${name}.woff2`)})}`;
const names = ['layout-dashboard', 'shopping-cart', 'store', 'package', 'building-complex', 'clipboard-list', 'package-check', 'rows-3', 'truck', 'file-text', 'warehouse', 'users', 'chevron-down', 'chevron-right', 'chevron-left', 'chevrons-up-down'];
const icons = Object.fromEntries(await Promise.all(names.map(async (name) => {
  const mod = await import(new URL(`node_modules/lucide-react/dist/esm/icons/${name}.mjs`, root));
  return [name, mod.__iconData?.node ?? mod.__iconNode];
})));
const I = (name, size = 18) => {
  const node = icons[name];
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${node.map(([t, a]) => `<${t} ${Object.entries(a).filter(([k]) => k !== 'key').map(([k, v]) => `${k}="${v}"`).join(' ')}/>`).join('')}</svg>`;
};

const PINK = '#ff385c', INK = '#222';
const dash = ['Dashboard', 'layout-dashboard'];
const G = [
  { name: 'Buying', icon: 'shopping-cart', pages: [['Purchase orders', 'clipboard-list', 1], ['Arrivals', 'package-check', 2], ['Put on a shelf', 'rows-3'], ['Suppliers', 'truck']] },
  { name: 'Selling', icon: 'store', pages: [['Sales orders', 'clipboard-list', 1], ['Pick and pack', 'package-check'], ['Dispatch', 'truck'], ['Invoices', 'file-text'], ['Shops and dues', 'store']] },
  { name: 'Stock', icon: 'package', pages: [['Products', 'package']] },
  { name: 'Company', icon: 'building-complex', pages: [['Warehouses', 'warehouse'], ['Team', 'users']] },
];
const badge = (n, cls = '') => (n ? `<b class="bd ${cls}">${n}</b>` : '');
const sum = (g) => g.pages.reduce((s, p) => s + (p[2] || 0), 0);
const brand = (dark = false, on) => `<div class="br">${truck(46, dark ? { a: on === 'pink' ? '#222' : PINK, b: '#fff' } : { a: PINK, b: INK })}<span><strong>City Traders</strong><small>StockFlow</small></span>${I('chevrons-up-down', 15)}</div>`;
const me = `<div class="me"><i>KA</i><span><strong>Karim</strong><small>Owner</small></span></div>`;
const item = ([label, icon, n], on, withIcon = true) => `<a class="it ${on ? 'on' : ''}">${withIcon ? I(icon) : ''}<span>${label}</span>${badge(n)}</a>`;
const head = (g, open = true) => `<a class="gh">${I(g.icon)}<span>${g.name}</span>${I(open ? 'chevron-down' : 'chevron-right', 15)}</a>`;
const page = (left, top = 0) => `<div class="pg" style="left:${left}px;top:${top}px"></div>`;
const side = (cls, width, inner) => `<aside class="sd ${cls}" style="width:${width}px">${inner}</aside>${page(width)}`;

const tree = (cls, active = 'Dashboard') => `${item(dash, active === 'Dashboard')}${G.map((g) => `${head(g)}<div class="kids">${g.pages.map((p) => item(p, active === p[0], false)).join('')}</div>`).join('')}`;

const stops = (list) => list.map(([label, n, on]) => `<a class="st ${on ? 'on' : ''} ${n ? 'hot' : ''}"><i></i><span>${label}</span>${badge(n)}</a>`).join('');

const art = {
  Buying: truck(58, { a: PINK, b: INK }),
  Selling: `<svg width="50" height="34" viewBox="0 0 50 34"><rect x="5" y="12" width="40" height="22" fill="#fff" stroke="#222" stroke-width="2"/><rect x="28" y="18" width="11" height="16" fill="#222"/><rect x="10" y="18" width="13" height="9" fill="#ffd1da"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M${3 + i * 9} 2h9v9a4.500 4.500 0 0 1-9 0z" fill="${i % 2 ? '#fff' : PINK}" stroke="#222" stroke-width="1.5"/>`).join('')}</svg>`,
  Stock: `<svg width="50" height="34" viewBox="0 0 50 34"><g stroke="#222" stroke-width="2"><rect x="6" y="18" width="18" height="15" fill="#f59e0b"/><rect x="26" y="18" width="18" height="15" fill="#2a8fbd"/><rect x="16" y="3" width="18" height="15" fill="${PINK}"/></g></svg>`,
  Company: `<svg width="50" height="34" viewBox="0 0 50 34"><path d="M4 33V13L25 2l21 11v20z" fill="#222"/><rect x="12" y="17" width="26" height="16" fill="#fff"/><path d="M12 22h26M12 27h26" stroke="#c1c1c1" stroke-width="2"/></svg>`,
};

const variants = [
  {
    name: 'Open tree',
    html: side('tree', 252, `${brand()}<nav>${tree('tree')}</nav>${me}`),
  },
  {
    name: 'One section open',
    html: side('acc', 264, `${brand()}<nav>${item(dash)}${G.map((g) => {
      const open = g.name === 'Selling';
      const hint = g.name === 'Buying' ? '1 to approve, 2 to receive' : `${g.pages.map((p) => p[0]).join(', ')}`;
      return `<section class="${open ? 'open' : ''}">${head(g, open)}${open ? `<div class="kids">${g.pages.map((p, i) => item(p, i === 0, false)).join('')}</div>` : `<small>${hint}</small>`}</section>`;
    }).join('')}</nav>${me}`),
    css: `.acc section{border-top:1px solid #ebebeb;padding:6px 0}.acc section>small{display:block;padding:0 12px 6px 40px;font-size:13px;color:#6a6a6a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.acc section.open .gh{color:${PINK}}.acc .kids{border:0;margin-left:28px}`,
  },
  {
    name: 'The goods road',
    html: side('road', 262, `${brand()}<nav>${item(dash, true)}
      <p>Buying</p><div class="ln">${stops([['Purchase orders', 1], ['Arrivals', 2], ['Put on a shelf'], ['Suppliers']])}</div>
      <p>Selling</p><div class="ln">${stops([['Sales orders', 1], ['Pick and pack'], ['Dispatch'], ['Invoices'], ['Shops and dues']])}</div>
      <div class="rest">${item(['Products', 'package'])}${item(['Warehouses', 'warehouse'])}${item(['Team', 'users'])}</div></nav>${me}`),
    css: `.road p{font-weight:700;font-size:13px;color:#6a6a6a;margin:12px 12px 4px}.road .ln{position:relative;margin-left:12px}.road .ln:before{content:'';position:absolute;left:0;top:6px;bottom:6px;width:14px;border-radius:9px;background:${INK}}.road .ln:after{content:'';position:absolute;left:6px;top:14px;bottom:14px;width:2px;background:repeating-linear-gradient(#fff 0 7px,transparent 7px 13px)}
      .st{display:flex;align-items:center;gap:14px;height:34px;padding-right:10px;border-radius:8px;position:relative}.st i{width:14px;height:14px;border-radius:9px;background:#fff;border:3px solid ${INK};z-index:1}.st.hot i{background:${PINK};border-color:${PINK};box-shadow:0 0 0 3px #ffd1da}.st span{flex:1}.road .rest{border-top:1px solid #ddd;margin-top:12px;padding-top:8px}.road .it{height:34px}`,
  },
  {
    name: 'Flyout beside a short list',
    html: `${side('fly', 226, `${brand()}<nav>${item(dash, true)}${G.map((g) => `<a class="it big ${g.name === 'Selling' ? 'hv' : ''}">${I(g.icon)}<span>${g.name}</span>${badge(sum(g))}${I('chevron-right', 15)}</a>`).join('')}</nav>${me}`)}<div class="pop" style="left:218px;top:150px"><h4>Selling</h4>${G[1].pages.map((p) => item(p)).join('')}</div>`,
    css: `.fly .br small{display:none}.fly .big{height:48px;font-weight:600}.fly .hv{background:#f2f2f2}.pop{position:absolute;width:250px;background:#fff;border:1px solid #ddd;border-radius:14px;padding:8px;box-shadow:0 12px 32px rgb(0 0 0/18%)}.pop h4{font-size:20px;padding:8px 12px}.pop .it{height:44px}`,
  },
  {
    name: 'Step inside a section',
    html: side('step', 268, `${brand()}<nav><a class="back">${I('chevron-left', 16)}All sections</a><h3>Selling</h3>
      ${[['Sales orders', 'clipboard-list', '1 waiting to be confirmed', 1], ['Pick and pack', 'package-check', 'Get orders ready'], ['Dispatch', 'truck', 'Send them out'], ['Invoices', 'file-text', 'What shops were billed'], ['Shops and dues', 'store', 'BDT 4,360 to collect']].map(([l, i, s, n], k) => `<a class="row2 ${k ? '' : 'on'}"><em>${I(i, 20)}</em><span><strong>${l}</strong><small>${s}</small></span>${badge(n)}</a>`).join('')}</nav>${me}`),
    css: `.back{display:flex;gap:6px;align-items:center;color:#6a6a6a;font-weight:600;padding:0 8px 10px}.step h3{font-size:26px;padding:0 8px 10px}.row2{display:flex;gap:12px;align-items:center;padding:9px 8px;border-radius:12px}.row2 em{width:42px;height:42px;border-radius:10px;background:#f2f2f2;display:grid;place-items:center}.row2 span{flex:1;display:flex;flex-direction:column}.row2 small{font-size:13px;color:#6a6a6a}.row2.on{background:#fdecf0}.row2.on em{background:${PINK};color:#fff}`,
  },
  {
    name: 'Dark tree',
    html: side('tree dark', 252, `${brand(true)}<nav>${tree('dark')}</nav>${me}`),
    css: `.dark{background:${INK};color:#d9d9d9;border-color:${INK}}.dark .br,.dark .gh,.dark .me strong{color:#fff}.dark .br small,.dark .me small{color:#a3a3a3}.dark .kids{border-color:#4a4a4a}.dark .it.on{background:${PINK};color:#fff}.dark .me{border-color:#3a3a3a}`,
  },
  {
    name: 'Drawn sections',
    html: side('draw', 264, `${brand()}<nav>${item(dash, true)}${G.map((g) => `<div class="sh">${art[g.name]}<span>${g.name}</span></div><div class="kids">${g.pages.map((p) => item(p, false, false)).join('')}</div>`).join('')}</nav>`),
    css: `.draw .sh{display:flex;align-items:flex-end;gap:10px;padding:10px 8px 4px;border-bottom:2px solid ${INK};margin-bottom:2px}.draw .sh>svg{width:52px}.draw .sh span{font-size:18px;font-weight:700}.draw .kids{border:0;margin-left:62px}.draw .kids .it{height:29px;padding:0 8px}.draw .br{margin-bottom:4px}`,
  },
  {
    name: 'A card per section',
    html: side('cards', 280, `${brand()}<nav>${item(dash, true)}${G.map((g) => `<section><h4>${I(g.icon, 16)}${g.name}</h4><div class="${g.pages.length > 1 ? 'two' : 'one'}">${g.pages.map(([l, i, n]) => `<a>${I(i, 18)}<span>${l}</span>${badge(n)}</a>`).join('')}</div></section>`).join('')}</nav>`),
    css: `.cards{background:#f7f7f7}.cards section{background:#fff;border:1px solid #ddd;border-radius:14px;padding:8px;margin-top:8px}.cards h4{display:flex;gap:8px;align-items:center;font-size:15px;padding:0 4px 6px}.two{display:grid;grid-template-columns:1fr 1fr;gap:4px}.one{display:grid}.two a,.one a{position:relative;display:flex;flex-direction:column;gap:3px;padding:7px 8px;border-radius:8px;background:#f7f7f7;font-size:13px;line-height:1.2}.one a{flex-direction:row;align-items:center;gap:8px}.cards .two .bd,.cards .one .bd{position:absolute;right:6px;top:6px}.cards .it.on{background:${INK}}`,
  },
  {
    name: 'The pink street',
    html: side('tree pink', 256, `${brand(true, 'pink')}<nav>${tree('pink')}</nav><div class="base">${truck(92, { a: '#222', b: '#fff' })}<div class="rd"></div></div>`),
    css: `.pink{background:${PINK};color:#fff;border-color:${PINK};padding-bottom:0}.pink .br small{color:#ffe1e7}.pink .gh{margin-top:2px}.pink .kids{border-color:rgb(255 255 255/45%)}.pink .kids .it{height:29px}.pink .it.on{background:#fff;color:${INK}}.pink .bd{background:#fff;color:#c01240}.pink .base{margin:auto -14px 0}.pink .base>svg{margin:0 0 -6px 24px;position:relative;z-index:1}.rd{height:22px;background:${INK} repeating-linear-gradient(90deg,transparent 0 10px,#fff 10px 30px,transparent 30px 40px) 0 10px/40px 3px repeat-x}`,
  },
  {
    name: 'No sidebar, menus on top',
    html: `<header class="top">${truck(48, { a: PINK, b: INK })}<strong>City Traders</strong><nav><a class="tb">Dashboard</a>${G.map((g) => `<a class="tb ${g.name === 'Buying' ? 'hv' : ''}">${g.name}${badge(sum(g))}${I('chevron-down', 14)}</a>`).join('')}</nav><i>KA</i></header>${page(0, 64)}<div class="pop mega" style="left:250px;top:58px">${[['Purchase orders', 'clipboard-list', '1 to approve', 1], ['Arrivals', 'package-check', '2 to receive', 2], ['Put on a shelf', 'rows-3', 'Place what arrived'], ['Suppliers', 'truck', 'Who you buy from']].map(([l, i, s, n]) => `<a><em>${I(i, 20)}</em><span><strong>${l}</strong><small class="${n ? 'hot' : ''}">${s}</small></span></a>`).join('')}</div>`,
    css: `.top{position:absolute;inset:0 0 auto 0;height:64px;background:#fff;border-bottom:1px solid #ddd;display:flex;align-items:center;gap:10px;padding:0 16px;z-index:2}.top strong{font-size:17px;white-space:nowrap}.top nav{display:flex;margin-left:4px;flex:1}.tb{display:flex;align-items:center;gap:5px;height:38px;padding:0 7px;border-radius:99px;font-weight:600}.tb.hv{background:${INK};color:#fff}.top>i{font-style:normal;width:36px;height:36px;border-radius:99px;background:#fdecf0;color:#c01240;display:grid;place-items:center;font-weight:700}.pop{position:absolute;background:#fff;border:1px solid #ddd;border-radius:14px;box-shadow:0 14px 36px rgb(0 0 0/18%);z-index:3}.mega{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:10px;width:430px}.mega a{display:flex;gap:10px;align-items:center;padding:10px;border-radius:10px}.mega em{width:42px;height:42px;border-radius:10px;background:#f2f2f2;display:grid;place-items:center}.mega span{display:flex;flex-direction:column}.mega small{font-size:13px;color:#6a6a6a}.mega .hot{color:#c01240;font-weight:700}`,
  },
];

export default {
  section: 'company-sidebar',
  title: 'Sidebar: ten ways without the two-column menu',
  note: 'Same pages in every option, in Proxima Nova. A pink number means work is waiting for you there.',
  frame: { width: 720, height: 820 },
  cols: 3,
  accent: PINK,
  base: `${face('Regular', 400)}${face('Semibold', 600)}${face('Bold', 700)}
    body{font-family:PN,sans-serif;color:${INK};background:#f7f7f7;font-size:15px;line-height:1.3;position:relative}svg{display:block;flex:none}a{cursor:pointer}
    .pg{position:absolute;width:999px;height:900px;background:url(${shot}) -423px 0 no-repeat}
    .sd{position:absolute;inset:0 auto 0 0;z-index:1;background:#fff;border-right:1px solid #ddd;display:flex;flex-direction:column;padding:12px 14px}
    .br{display:flex;align-items:center;gap:10px;padding:2px 4px 12px}.br span{flex:1;display:flex;flex-direction:column}.br strong{font-size:17px;white-space:nowrap}small{font-size:12px;color:#6a6a6a}
    .it{display:flex;align-items:center;gap:10px;height:36px;padding:0 10px;border-radius:8px}.it span{flex:1;white-space:nowrap}.it.on{background:${INK};color:#fff;font-weight:600}
    .gh{display:flex;align-items:center;gap:10px;height:34px;padding:0 10px;font-weight:700;margin-top:6px}.gh span{flex:1}
    .kids{margin-left:19px;padding-left:10px;border-left:2px solid #e4e4e4}.kids .it{height:31px}
    .bd{min-width:20px;height:20px;padding:0 6px;border-radius:99px;background:${PINK};color:#fff;font-size:12px;font-weight:700;display:inline-flex;align-items:center;justify-content:center}
    .me{margin-top:auto;display:flex;gap:10px;align-items:center;border-top:1px solid #ebebeb;padding-top:10px}.me i{font-style:normal;width:34px;height:34px;border-radius:99px;background:#fdecf0;color:#c01240;display:grid;place-items:center;font-weight:700;font-size:13px}.me span{display:flex;flex-direction:column}`,
  variants,
};
