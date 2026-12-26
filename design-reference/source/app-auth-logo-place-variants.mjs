// Where the full logo stands on the signed-out pages, shown on the register page. The logo leaves the pink
// side (the big truck is already there) and opens the white column, on the same left edge as the title.
// The rule list under the password is gone: every empty field shows an example of what to type.
import { accent as P, fonts, icon } from './app-kit.mjs';
import { eyeOff, google, lock } from './app-icons.mjs';
import login, { brand, truck as mark, withGoogle } from './app-login-truck-variants.mjs';
import { landing, road, truck } from './app-auth-truck-variants.mjs';
const K = '#222222', W = '#ffffff', SOFT = '#ffe3e9';

const logo = (w, t) => brand('white', W, w, t);
const fd = (label, hint, i = '', { on, end = '' } = {}) => `<label class="fd"><b>${label}</b><span class="in ${on ? 'on' : ''}">${i}<i class="ph">${on ? '<em class="ca"></em>' : ''}${hint}</i>${end}</span></label>`;
const eye = `<u>${eyeOff(21)}</u>`;
const fields = (icons = true) => fd('Your name', 'Rahim Uddin', icons ? icon('user') : '', { on: 1 }) + fd('Email', 'you@company.com', icons ? icon('mail') : '') + fd('Password', '12 characters or more', icons ? lock(20) : '', { end: eye });
const inside = [['Your name', 'Rahim Uddin', 1], ['Email', 'you@company.com'], ['Password', '12 characters or more', 0, eye]].map(([l, h, on, end = '']) => `<span class="bx ${on ? 'on' : ''}"><span><b>${l}</b><i>${on ? '<em class="ca"></em>' : ''}${h}</i></span>${end}</span>`).join('');
const hd = '<div class="hd"><h2>Know your stock from day one</h2><p>Your trial is free for 30 days.</p></div>';
const go = '<span class="go">Create my account</span>';
const ft = '<p class="ft">Already have an account? <a>Log in</a></p>';
const words = (style = '') => `<div class="wd" style="left:64px;top:64px;width:700px"><h1 style="${style}">Order, receive, sell and collect.</h1><p>One record of every piece.</p></div>`;
const left = (load = landing(), x = 44, w = 540) => `${words()}<svg class="ab" style="left:0;top:0" width="860" height="900">${truck(x, w, load)}${road}</svg>`;
const page = (panel, side = left()) => `${side}<div class="pn">${panel}</div>`;
const fm = (x) => `<div class="fm">${x}</div>`;

const css = `body{background:${P}}.pn{right:0;top:0;bottom:0;width:620px;border-radius:48px 0 0 48px;padding:0 92px}
.hd h2{text-wrap:balance}.in .ph{color:#6a6a6a;font-weight:400;display:flex;align-items:center;white-space:nowrap}.in{color:#565656}.ca{width:2px;height:22px;background:${K};margin-right:1px}.in u,.bx u{color:#565656!important;text-decoration:none}
.lg{display:block}.top{position:absolute;left:92px;right:92px;top:52px;display:flex;align-items:center;justify-content:space-between}.low{padding-top:84px}`;

export default {
  section: 'app-auth-logo-place',
  title: 'StockFlow register: where the full logo stands in the white column',
  note: 'The logo leaves the pink side. No rule list and no dashes: each empty field shows an example. The pick goes on all signed-out screens.',
  frame: { width: 1440, height: 900 }, cols: 2, accent: P, fonts, wait: 9000, base: login.base,
  variants: [
    { name: 'Right above the title', css: `${css}.lg{margin-bottom:22px}`, html: page(fm(`<span class="lg">${logo(80, 32)}</span>${hd}${fields()}${go}${withGoogle}${ft}`)) },
    { name: 'At the top of the column, form below', css, html: page(`<div class="top">${logo(80, 32)}</div>${fm(hd + fields() + go + withGoogle + ft).replace('"fm"', '"fm low"')}`) },
    { name: 'Large logo opens the page', css: `${css}.lg{margin-bottom:14px}.hd h2{font-size:26px;letter-spacing:-.015em;text-wrap:nowrap}`, html: page(fm(`<span class="lg">${logo(142, 56)}</span>${hd}${fields()}${go}${withGoogle}${ft}`)) },
    { name: 'The logo stands on its own road', css: `${css}.rl{height:3px;margin:-13px 0 20px;background:repeating-linear-gradient(90deg,${K} 0 26px,transparent 26px 52px)}.lg{height:66px}`, html: page(fm(`<span class="lg">${logo(96, 36)}</span><i class="rl"></i>${hd}${fields()}${go}${withGoogle}${ft}`)) },
    { name: 'Logo left, log in right', css: `${css}.out{height:46px;padding:0 24px;border:1px solid #c1c1c1;border-radius:99px;font-size:16px;font-weight:600;display:grid;place-items:center}`, html: page(`<div class="top">${logo(74, 30)}<span class="out">Log in</span></div>${fm(hd + fields() + go + withGoogle).replace('"fm"', '"fm low"')}`) },
    { name: 'Truck above the name', css: `${css}.sk{display:flex;flex-direction:column;gap:10px;align-items:flex-start;margin-bottom:16px}.sk b{font-size:30px;letter-spacing:-.035em;line-height:1}.hd h2{font-size:32px}.fm{gap:15px}`, html: page(fm(`<span class="sk">${mark(118, W, 'white')}<b>StockFlow</b></span>${hd}${fields()}${go}${withGoogle}${ft}`)) },
    { name: 'Labels inside the fields', css: `${css}.lg{margin-bottom:22px}.bx{height:72px;border:1px solid #c1c1c1;border-radius:20px;padding:0 22px;display:flex;align-items:center;justify-content:space-between}.bx.on{border:2px solid ${K};padding:0 21px}.bx b{display:block;font-size:14px;font-weight:600;margin-bottom:2px}.bx i{font-style:normal;font-size:17px;color:#6a6a6a;display:flex;align-items:center}.fm{gap:14px}`, html: page(fm(`<span class="lg">${logo(80, 32)}</span>${hd}${inside}${go}${withGoogle}${ft}`)) },
    { name: 'Google first, then the fields', css: `${css}.lg{margin-bottom:22px}`, html: page(fm(`<span class="lg">${logo(80, 32)}</span>${hd}<span class="gg">${google(22)}Continue with Google</span><p class="or">or</p>${fields()}${go}${ft}`)) },
    { name: 'Logo on a pink strip', css: `${css}.pn{overflow:hidden}.st{position:absolute;left:0;right:0;top:0;height:118px;background:${SOFT};padding:0 92px;display:flex;align-items:center}.fm{padding-top:104px;gap:15px}.hd h2{font-size:32px}`, html: page(`<div class="st">${brand('white', SOFT, 88, 36)}</div>${fm(hd + fields() + go + withGoogle + ft)}`) },
    { name: 'Clean fields, bigger words on pink', css: `${css}.lg{margin-bottom:22px}.wd h1{font-size:84px!important}`, html: page(fm(`<span class="lg">${logo(80, 32)}</span>${hd}${fields(false)}${go}${withGoogle}${ft}`)) },
  ],
};
