// Round 4 of the company dashboard. The owner picked 2 "Money along the road" of round 3 and asked for much
// bolder section titles and for banner text with real contrast. The layout, the figures and the panels stay;
// each variant pairs one way to make the banner readable with one bold title style.
import { accent, INK, truck } from './app-dash-kit.mjs';
import { app, css as kit, d, figs, g21, g3, NEED, orders, shops, stock, suppliers, tasks, tk } from './company-dashboard-final-variants.mjs';
const fonts = 'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800;900&display=swap';
const M = [['Stock you own', d.stockValue], ['You owe suppliers', d.supplierDue], ['Shops owe you', d.shopDue], ['Sold in 30 days', d.salesLast30Days]];
const DEEP = '#d3103f', PALE = '#fff0f3', W = 275.5;

/* the four places, in any colours: body, light part, what shows through the door */
const house = (w, { body = INK, light = '#fff', bg = accent } = {}) => `<svg width="${w}" height="${(w * 79) / 124}" viewBox="0 0 124 79"><path d="M0 79V26L62 0l62 26v53z" fill="${body}"/><path d="M24 79V42h76v37z" fill="${bg}"/><path d="M34 79V60h26v19zM64 79V60h26v19zM49 57V46h26v11z" fill="${light}"/></svg>`;
const shop = (w, { body = INK, light = '#fff', stripe = INK, pane = light } = {}) => `<svg width="${w}" height="${(w * 79) / 116}" viewBox="0 0 116 79"><path d="M6 28h104v51H6z" fill="${body}"/><path d="M18 44h44v24H18zM74 44h24v35H74z" fill="${pane}"/><path d="M10 0h96l10 24v6a11.600 8 0 0 1-23.200 0 11.600 8 0 0 1-23.200 0 11.600 8 0 0 1-23.200 0 11.600 8 0 0 1-23.200 0A11.600 8 0 0 1 0 30v-6z" fill="${light}"/><path d="M29.200 0h19.200l-2 24v6a11.600 8 0 0 1-23.200 0v-6zM67.600 0h19.200l6 24v6a11.600 8 0 0 1-23.200 0v-6z" fill="${stripe}"/></svg>`;
const at = (x, bottom, body) => `<span style="position:absolute;left:${x}px;bottom:${bottom}px;line-height:0">${body}</span>`;
const scene = (bottom, { w = 1, x = 20, h = {}, s = {}, t1 = { a: '#fff', b: INK }, t2 = { a: INK, b: '#fff', wheel: INK } } = {}) => [house(124 * w, h), truck(134 * w, t1), shop(116 * w, s), truck(134 * w, t2)].map((b, k) => at(x + k * W, bottom - (k % 2 ? 2.500 : 0), b)).join('');
const say = (cls, s = '') => `<div class="ry ${cls}" style="${s}">${M.map(([l, v]) => `<div><p>${l}</p><b>${tk(v)}</b></div>`).join('')}</div>`;
const road = (h = 30, s = '') => `<i class="qro" style="height:${h}px;${s}"></i>`;
const ban = (h, bg, body) => `<div class="qbn" style="height:${h}px;background:${bg}">${body}</div>`;
const page = (banner, cls, more = '') => app(`<section class="qp join" style="flex:none">${banner}${more}${figs(NEED)}</section>${g3(stock(), suppliers(), shops())}${g21(orders(), tasks(), 'flex:1;min-height:0')}`, cls);

/* 2: a white road sign beside every place */
const signs = () => M.map(([l, v], k) => `<div class="rs" style="left:${20 + k * W}px"><p>${l}</p><b>${tk(v)}</b></div><i style="position:absolute;left:${92 + k * W}px;bottom:30px;width:8px;height:44px;background:${INK}"></i>`).join('') + [house(78), truck(80, { a: '#fff', b: INK }), shop(74), truck(80, { a: INK, b: '#fff', wheel: INK })].map((b, k) => at(182 + k * W, k % 2 ? 28 : 30, b)).join('');

/* 7: the figure is painted on the place itself */
const painted = () => { const H = 122, txt = (k, x, y) => `<div class="rt" style="left:${20 + k * W + x}px;bottom:${30 + y}px"><p>${M[k][0]}</p><b>${tk(M[k][1])}</b></div>`;
  const wheel = (cx) => `<circle cx="${cx}" cy="${H - 14}" r="19" fill="${accent}"/><circle cx="${cx}" cy="${H - 14}" r="14" fill="${INK}"/><circle cx="${cx}" cy="${H - 14}" r="5" fill="#fff"/>`;
  const lorry = `<svg width="236" height="${H}"><rect y="12" width="174" height="90" rx="10" fill="#fff"/><path d="M12 102h170v6H12z" fill="${INK}"/><path d="M180 38h24a14 14 0 0 1 11.500 6L232 67a14 14 0 0 1 3 9v24a8 8 0 0 1-8 8h-47z" fill="${INK}"/><path d="M193 50h13l15 21h-28z" fill="${accent}"/>${[40, 206].map(wheel).join('')}</svg>`;
  const barn = `<svg width="236" height="${H + 14}" viewBox="0 0 236 136"><path d="M0 136V46L118 0l118 46v90z" fill="${INK}"/><rect x="14" y="54" width="208" height="82" fill="#fff"/></svg>`;
  const store = `<svg width="236" height="${H + 14}" viewBox="0 0 236 136"><path d="M10 34h216v102H10z" fill="${INK}"/><rect x="22" y="56" width="192" height="80" fill="#fff"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${i * 29.5} 0h29.500v36a14.750 10 0 0 1-29.500 0z" fill="${i % 2 ? INK : '#fff'}"/>`).join('')}</svg>`;
  return [barn, lorry, store, lorry].map((b, k) => at(20 + k * W, 30, b)).join('') + txt(0, 30, 14) + txt(1, 16, 38) + txt(2, 36, 12) + txt(3, 16, 38); };

const css = `${kit}.qa{height:1520px}.qt h2{font-size:24px;font-weight:800;letter-spacing:-.025em}.qs h1{font-size:18px;font-weight:800;letter-spacing:-.02em}.qa .qh{height:64px}.qa .qh h3{font-size:22px;font-weight:800;letter-spacing:-.025em;gap:10px}.qh>.qn{display:none}.qa .qk .qft{display:block;white-space:nowrap;margin-left:auto;font-size:15px;color:${INK}}.qk .qft b{font-weight:700}.qk .qft .cur{display:inline;font-size:12px}.qa h3 em{font-size:13px;height:24px;min-width:24px}
.ry{position:relative;display:grid;grid-template-columns:repeat(4,1fr);padding-top:26px}.ry>div{padding-left:20px}.ry p{font-size:19px;font-weight:700;line-height:1.3;white-space:nowrap}.ry b{display:block;font-size:36px;font-weight:800;letter-spacing:-.035em;line-height:1.2;white-space:nowrap}.ry .cur{font-size:.55em;font-weight:700;letter-spacing:0;color:inherit}.wt{color:#fff}
.rs{position:absolute;bottom:72px;width:152px;background:#fff;border-radius:10px;padding:12px 0 12px 14px;color:${INK}}.rs p,.rt p{font-size:14px;font-weight:600;color:#3f3f3f;white-space:nowrap}.rs b,.rt b{display:block;font-size:24px;font-weight:800;letter-spacing:-.03em;line-height:1.25;white-space:nowrap}.rs .cur,.rt .cur{font-size:13px;font-weight:700;letter-spacing:0;color:${INK}}.rt{position:absolute;color:${INK}}
.tile .qti,.icon .qti{display:grid;place-items:center;margin-right:0}.tile .qti{width:36px;height:36px;border-radius:10px;background:${INK};color:#fff}.icon .qti svg{width:24px;height:24px;stroke-width:2.250}.tile .qh h3,.icon .qh h3{letter-spacing:-.03em}
.band .qh{background:${INK};color:#fff;border:0;height:60px}.band .qh h3{font-size:21px}.band .qh .calm{background:#fff;border-color:#fff}
.huge .qh{height:72px;border:0}.huge .qh h3{font-size:26px;letter-spacing:-.035em}.huge .qtb th{border-top:1px solid #ebebeb}.huge .ql,.huge .qbs{padding-top:0}
.stack .qh{height:88px;flex-direction:column;align-items:flex-start;justify-content:center;gap:0;position:relative}.stack .qh .qn{display:block;font-size:20px;font-weight:700;letter-spacing:-.02em;color:#3f3f3f}.stack .qh .qa2{position:absolute;right:20px;top:32px}.stack .qk .qft{display:none}.stack .q21 .qh{height:64px}.stack .q21 .qh .qa2{top:21px}
.qro.top:after{top:9px;height:3px}.rule .qh{border-bottom:3px solid ${INK}}.black .qh h3{font-size:24px;font-weight:900}`;

export default {
  section: 'company-dashboard-road', title: 'Company dashboard, round 4: your number 2, bolder',
  note: 'Same page as the one you picked. Every variant has much bolder section titles and no black text on pink.',
  frame: { width: 1440, height: 1520 }, cols: 2, accent, fonts, wait: 9000, base: css,
  variants: [
    { name: 'Big white text, plain bold titles', html: page(ban(252, accent, `${say('wt')}${scene(30)}${road()}`), '') },
    { name: 'White road signs, titles with an icon', html: page(ban(196, accent, `${signs()}${road()}`), 'tile') },
    { name: 'Night road, black title bars', html: page(ban(252, INK, `${say('wt')}${scene(30, { h: { body: '#fff', light: INK, bg: accent }, s: { body: '#fff', light: '#fff', stripe: accent, pane: INK }, t1: { a: accent, b: '#fff', wheel: '#fff' }, t2: { a: '#fff', b: accent, wheel: '#fff' } })}${road(30, 'background:#4a4a4a')}`), 'band') },
    { name: 'Soft pink sky, extra large titles', html: page(ban(252, PALE, `${say('', `color:${INK}`)}${scene(30, { h: { bg: accent }, s: { light: accent, stripe: '#fff', pane: '#fff' }, t1: { a: accent, b: INK }, t2: { a: INK, b: accent, wheel: INK } })}${road()}`), 'huge') },
    { name: 'Deeper pink, title over the total', html: page(ban(252, DEEP, `${say('wt')}${scene(30, { h: { bg: DEEP } })}${road()}`), 'stack') },
    { name: 'Money written on the road', html: page(ban(236, accent, `${scene(118, { w: 0.92 })}${road(118).replace('qro', 'qro top')}<div style="position:absolute;left:0;right:0;bottom:15px">${say('wt', 'padding-top:0')}</div>`), 'rule') },
    { name: 'Money painted on the places', html: page(ban(200, accent, `${painted()}${road()}`), 'black') },
    { name: 'Picture on pink, money on white', html: page(ban(140, accent, `${scene(30, { w: 1.12 })}${road()}`), 'icon', `<div style="padding-bottom:22px;border-bottom:1px solid #ebebeb">${say('', `color:${INK};padding-top:20px`)}</div>`) },
  ],
};
