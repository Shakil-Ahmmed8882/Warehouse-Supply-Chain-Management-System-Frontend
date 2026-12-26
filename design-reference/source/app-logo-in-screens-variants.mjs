// Every truck logo placed in three real screens: website navbar, dashboard, login (locked login 10).
import { accent, base, dashCss, flow, fonts, form, head, icon, loginCss, logo, sidebar, space, stat, stats } from './app-kit.mjs';
import { kits, short } from './app-logo-painted-truck-variants.mjs';

// One logo at one size. The long trucks carry the name; "beside" sets it next to the short truck.
const mark = (id, ground, bg, w, truckW, text) => { const k = kits[id]; const col = k[ground];
  return k.draw ? k.draw(w, bg, col) : `<span class="lk2" style="gap:${text * 0.34}px">${short(truckW, bg, col)}<b style="font-size:${text}px;color:${col.t}">StockFlow</b></span>`; };
const down = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';

const site = (id) => `<section class="scr site"><div class="tp"><b>Features</b><span class="now"><i></i>Inventory</span><span>Purchasing</span><span>Receiving</span><span>Sales</span><span>Delivery</span><span>All features</span><span style="margin-left:auto">${icon('search', 16)}Search</span><span>English ${down}</span><span>Talk to sales</span></div>
<div class="nv">${mark(id, 'white', '#fff', 172, 66, 27)}<span class="tag">Inventory</span><nav><span>Features ${down}</span><span>Solutions ${down}</span><span>Pricing</span><span>Demo login</span><span>Resources ${down}</span></nav><span class="si">Sign in</span><span class="tr2">Start free trial<i>${icon('arrow', 16)}</i></span></div>
<div class="he"><h1>From supplier to doorstep,<br>every case in sight<em>.</em></h1><img src="../assets/hero-scene.png"></div></section>`;
const dash = (id) => `<section class="scr half"><div class="app zoom">${sidebar().replace(logo(), `<div class="sl">${mark(id, 'white', '#fff', 182, 58, 23)}</div>`)}<main class="main">${head()}<div class="grid" style="grid-template-columns:repeat(4,1fr)">${stats.map((s) => stat(s, 20)).join('')}</div><div class="grid" style="grid-template-columns:1.6fr 1fr;flex:1">${flow(425)}<div class="card pn"><span class="pt">Warehouse space used</span>${space()}</div></div></main></div></section>`;
const login = (id) => `<section class="scr half"><div class="zoom lg"><div class="lm">${mark(id, 'pink', accent, 480, 170, 70)}</div><div class="lh"><h1>Every order and every shelf, one login.</h1><p>Pick up where you left off, on any computer or phone.</p></div><div class="lp">${form()}</div></div></section>`;
const view = (id) => `${site(id)}<p class="cp" style="left:40px;top:520px">Website navbar</p>${dash(id)}${login(id)}<p class="cp" style="left:40px;top:1162px">Dashboard</p><p class="cp" style="left:936px;top:1162px">Login page</p>`;

export default {
  section: 'app-logo-in-screens',
  title: 'StockFlow truck logo in real screens',
  note: 'The same logo in the website navbar, the dashboard and the login page you picked. Menu names, words and figures are the ones in the app.',
  frame: { width: 1840, height: 1210 }, cols: 1, accent, fonts, wait: 6000, sheetBg: '#0b0b0d',
  base: `${base}${dashCss}${loginCss}body{background:#dcdce0}.scr{position:absolute;overflow:hidden;border-radius:16px;background:#fff}.cp{position:absolute;font-size:17px;font-weight:600;color:#3f3f3f}
.site{left:40px;top:40px;width:1760px;height:466px}.tp{height:44px;background:#f7f7f7;border-bottom:1px solid #ebebeb;display:flex;align-items:center;gap:22px;padding:0 60px;font-size:13px;color:#3f3f3f}.tp span{display:inline-flex;align-items:center;gap:7px}.tp b{color:#6a6a6a}.now{background:#fff;border-radius:99px;padding:6px 12px;font-weight:600;color:#222;box-shadow:0 1px 4px rgb(0 0 0/12%)}.now i{width:6px;height:6px;border-radius:9px;background:#e00}
.nv{height:88px;display:flex;align-items:center;gap:14px;padding:0 60px;border-bottom:1px solid #ebebeb;font-size:16px;font-weight:600}.nv nav{display:flex;gap:34px;margin:0 auto}.nv nav span{display:inline-flex;align-items:center;gap:7px}.tag{font-size:12px;border:1px solid #f7caca;background:#f7f7f7;color:#c50000;border-radius:99px;padding:3px 11px}.si{margin-right:14px}.tr2{display:inline-flex;align-items:center;gap:14px;background:#222;color:#fff;border-radius:99px;padding:6px 8px 6px 22px;font-size:15px}.tr2 i{width:34px;height:34px;border-radius:99px;background:#e00;display:grid;place-items:center}
.he{position:relative;height:334px;padding:92px 60px}.he h1{font-size:66px;line-height:1.06;letter-spacing:-.035em}.he em{font-style:normal;color:#e00}.he img{position:absolute;right:70px;top:14px;width:620px}
.half{top:562px;width:864px;height:586px}.half+.half{left:936px}.dash{left:40px}.site~.half{left:40px}.site~.half~.half{left:936px}.zoom{width:1152px!important;height:781px!important;transform:scale(.75);transform-origin:0 0;position:relative}
.side .sl{margin:0 4px 18px}.lk2{display:inline-flex;align-items:center}.lk2 b{font-weight:700;letter-spacing:-.035em;line-height:1}
.lg{background:${accent}}.lm{position:absolute;left:52px;top:64px}.lh{position:absolute;left:52px;bottom:52px;width:540px;color:#fff}.lh h1{font-size:58px;line-height:1;letter-spacing:-.035em}.lh p{font-size:22px;font-weight:500;margin-top:16px}.lp{position:absolute;right:0;top:0;bottom:0;width:510px;background:#fff;border-radius:44px 0 0 44px;padding:0 70px;display:flex;align-items:center}`,
  variants: [
    { name: 'Logo 1: white trailer with an outline', html: view('outline') },
    { name: 'Logo 2: black trailer, pink cab', html: view('black') },
    { name: 'Logo 3: pink trailer, black cab', html: view('pink') },
    { name: 'Logo 4: containers are the load, name beside', html: view('beside') },
    { name: 'Logo 5: flatbed, the name is the cargo', html: view('flat') },
  ],
};
