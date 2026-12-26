// The signed-out family that follows locked login 10 "Pink field, open door".
// One idea carries it: the white line of the logo is the route, the square is the box. On each screen
// the line draws what is happening. All words are the ones in src/modules/public/auth.
import { accent, base, icon } from './app-kit.mjs';
const INK = '#222';

/* form parts, matching the app's FormField, PasswordField and Rules */
const field = (label, val, { i, on, end, hint, opt } = {}) => `<div class="fd"><span class="lb">${label}${opt ? '<em> (optional)</em>' : ''}</span><div class="in ${on ? 'on' : ''}">${i ? icon(i) : ''}<b>${val}</b>${end ? icon(end, end === 'lock' ? 17 : 20) : ''}</div>${hint ? `<span class="hn">${hint}</span>` : ''}</div>`;
const dots = '••••••••••••••';
const rules = (...r) => `<div class="ru">${r.map(([t, ok]) => `<span class="${ok ? 'ok' : ''}">${icon(ok ? 'check' : 'minus', 16)}${t}</span>`).join('')}</div>`;
const two = (...x) => `<div class="tw">${x.join('')}</div>`;
const go = (t) => `<span class="btn go">${t}</span>`;
const back = `<span class="bk">${icon('left', 18)}Back to log in</span>`;
const have = '<span class="ft">Already have an account? <span class="lk">Log in</span></span>';
const pass = (l, o = {}) => field(l, dots, { i: 'lock', end: 'eye', ...o });

/* the line and the box */
const box = (x, y, s = 92, fill = '#fff') => `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${s * 0.26}" fill="${fill}"/>`;
const ln = (...p) => p.map((d) => `<path d="${d}"/>`).join('');
const signs = {
  start: ln('M26 298H206a64 64 0 0 0 64-64V120a64 64 0 0 1 64-64H372') + box(372, 10),
  mail: ln('M70 72H376a44 44 0 0 1 44 44V260a44 44 0 0 1-44 44H70a44 44 0 0 1-44-44V116a44 44 0 0 1 44-44z', 'M44 92L223 210 402 92') + `<rect x="352" y="-6" width="128" height="128" rx="36" fill="${accent}"/>` + box(370, 12),
  house: ln('M26 304V138L226 28 426 138V304') + box(180, 212),
  merge: ln('M26 36H96C196 36 172 166 272 166H366', 'M26 296H96C196 296 172 166 272 166') + box(366, 120),
  pair: box(0, 14) + ln('M92 60H190a50 50 0 0 1 50 50V220a50 50 0 0 0 50 50H388') + box(388, 224),
  open: ln('M70 158H316a44 44 0 0 1 44 44V260a44 44 0 0 1-44 44H70a44 44 0 0 1-44-44V202a44 44 0 0 1 44-44z', 'M112 158V108a81 81 0 0 1 150-42') + box(168, 206, 50),
  shut: ln('M70 158H316a44 44 0 0 1 44 44V260a44 44 0 0 1-44 44H70a44 44 0 0 1-44-44V202a44 44 0 0 1 44-44z', 'M112 158V107a81 81 0 0 1 162 0V158') + box(168, 206, 50),
  cut: ln('M176 60H104a78 78 0 0 0 0 156H176', 'M304 60H376a78 78 0 0 1 0 156H304') + box(200, 244, 84),
};
const sign = (k, w = 440) => `<svg class="sg" width="${w}" height="${(w * 340) / 480}" viewBox="0 -6 480 340" fill="none" stroke="#fff" stroke-width="52" stroke-linecap="round" stroke-linejoin="round"><g>${signs[k].replaceAll('<rect', '<rect stroke="none"')}</g></svg>`;
const b = (x, y) => box(x - 36, y - 36, 72, INK);
const e = (x, y) => `<rect x="${x - 33}" y="${y - 33}" width="66" height="66" rx="18" fill="none" stroke="#c1c1c1" stroke-width="6"/>`;
const routes = {
  start: [ln('M-80 790H250a90 90 0 0 0 90-90V640a90 90 0 0 1 90-90H940'), b(110, 790)],
  mail: [ln('M-80 670H430', 'M700 670H940'), b(422, 670)],
  house: [ln('M-80 670H940'), b(150, 670) + e(400, 670) + e(650, 670)],
  merge: [ln('M-80 540H200C400 540 360 670 560 670H940', 'M-80 800H200C400 800 360 670 560 670'), b(120, 540) + b(120, 800)],
  pair: [ln('M940 540H230a125 125 0 0 0 0 250H940'), b(520, 540) + b(520, 790)],
  open: [ln('M-80 550H110a90 90 0 0 1 90 90V700a90 90 0 0 0 90 90H450a90 90 0 0 0 90-90V640a90 90 0 0 1 90-90H940'), b(370, 790)],
  shut: [ln('M-80 670H940'), b(690, 670)],
  cut: [ln('M-80 670H430'), b(422, 670)],
};
const route = (k) => `<svg class="rt" width="900" height="900" fill="none"><g stroke="#fff" stroke-width="118" stroke-linecap="round" stroke-linejoin="round">${routes[k][0]}</g>${routes[k][1]}</svg>`;

export const css = `${base}body{background:${accent}}.nm{position:absolute;left:64px;top:52px;color:#fff;font-size:24px;font-weight:700;letter-spacing:-.01em}
.hd{position:absolute;left:64px;color:#fff}.hd h1{text-wrap:balance}.hd p{font-size:24px;font-weight:500;line-height:1.35;text-wrap:pretty}
.pn{position:absolute;background:#fff}.fm{display:flex;flex-direction:column;gap:18px;width:100%}.fm h2,.tt h2{font-size:34px;line-height:1.12;text-wrap:balance;overflow-wrap:anywhere}.sub{font-size:16px;line-height:1.5;color:#565656;margin-top:8px;text-wrap:pretty}
.tt{margin-bottom:8px}.fd{display:flex;flex-direction:column;gap:8px;min-width:0}.tw .fd{flex:1}.lb{font-weight:600}.lb em{font-style:normal;font-weight:400;color:#6a6a6a}.hn{color:#6a6a6a}
.in{height:52px;border:1px solid #c1c1c1;border-radius:99px;display:flex;align-items:center;gap:12px;padding:0 20px;color:#6a6a6a;font-size:16px}.in b{font-weight:500;color:#222;flex:1;white-space:nowrap}.in.on{border:2px solid #222;padding:0 19px}
.ru{display:flex;gap:22px;color:#6a6a6a}.ru span{display:flex;align-items:center;gap:7px}.ru .ok{color:#067647;font-weight:500}.tw{display:flex;gap:14px}
.btn.go{height:56px;width:100%;font-size:17px;background:var(--go);border-color:var(--go);color:#fff;margin-top:6px}.btn.qt{height:56px;width:100%;font-size:16px;color:#6a6a6a;border-color:#ddd}
.lk{font-weight:600;color:#222;text-decoration:underline;text-underline-offset:3px}.ft{color:#565656;font-size:15px;text-align:center}.bk{display:inline-flex;align-items:center;gap:8px;font-weight:600;font-size:15px;align-self:center}
.sg,.rt{position:absolute;overflow:visible}`;

/* the screens: h/s on pink, t/l and f in the panel; k is what the line draws */
export const screens = {
  register: { top: 400, k: 'start', h: 'Order, receive, sell and collect.', s: 'One record of every piece.', t: 'Know your stock from day one', l: 'Your trial is free for 30 days.',
    f: field('Your name', 'Shakil', { i: 'user' }) + field('Email', 'owner@example.com', { i: 'mail' }) + pass('Password', { on: 1 }) + rules(['12 characters or more', 1], ['Not your name or email', 1]),
    wide: two(field('Your name', 'Shakil', { i: 'user' }), field('Email', 'owner@example.com', { i: 'mail' })) + pass('Password', { on: 1 }) + rules(['12 characters or more', 1], ['Not your name or email', 1]), go: go('Create my account'), ft: have },
  confirm: { top: 560, k: 'mail', h: 'Confirm it is you', t: 'Open the link we sent to owner@example.com', go: go('Open my email'), f: '', ft: '<span class="ft">Nothing yet? Send again in <span class="tn">0:42</span></span><span class="ft">Wrong address? <span class="lk">Change</span></span>' },
  company: { top: 430, k: 'house', h: '30 days to try everything', s: 'After 30 days your records stay readable.', t: 'Name your company', l: 'Step 1 of 3. The trial begins when you press the button.',
    f: field('Company name', 'City Traders', { on: 1 }) + field('Address', '', { i: 'pin', opt: 1 }) + two(field('City', 'Dhaka', { opt: 1 }), field('Phone', '', { i: 'phone', opt: 1 })), wide: two(field('Company name', 'City Traders', { on: 1 }), field('City', 'Dhaka', { opt: 1 })) + two(field('Address', '', { i: 'pin', opt: 1 }), field('Phone', '', { i: 'phone', opt: 1 })), go: go('Create company and start trial'), ft: '<span class="ft"><span class="lk">Log out</span></span>' },
  staff: { top: 370, k: 'merge', h: 'City Traders is waiting for you', t: 'Welcome to City Traders', l: 'Not for you? Close this page. Nothing happens until you accept.',
    f: field('Email', 'staff@example.com', { i: 'mail', end: 'lock', hint: 'The invitation is for this address only' }) + field('Your name', 'Jamal', { i: 'user' }) + pass('Password', { on: 1 }) + rules(['12 characters or more', 1], ['Not your name or email', 1]),
    wide: two(field('Email', 'staff@example.com', { i: 'mail', end: 'lock' }), field('Your name', 'Jamal', { i: 'user' })) + '<span class="hn" style="margin-top:-10px">The invitation is for this address only</span>' + pass('Password', { on: 1 }) + rules(['12 characters or more', 1], ['Not your name or email', 1]), go: go('Create my account'), ft: '<span class="ft"><span class="lk">I already have a login</span></span>' },
  supplier: { top: 430, k: 'pair', h: 'Their orders, your answer.', s: 'See what City Traders wants, promise a day, and follow what they owe you.', t: 'Log in to say yes', l: 'City Traders wants to send you orders here.',
    f: field('Email', 'supplier@example.com', { i: 'mail', end: 'lock', hint: 'The invitation is for this address only' }) + pass('Password', { on: 1 }), go: go('Log in and accept'), ft: '<span class="ft">No login yet? <span class="lk">Create one</span></span>' },
  forgot: { top: 530, k: 'open', h: 'Back to work in a minute.', s: 'Your tasks, orders and stock stay exactly as you left them.', t: 'Forgot your password?', l: 'Type your email. We send a link to choose a new one.', f: field('Email', 'owner@example.com', { i: 'mail', on: 1 }), go: go('Send the link'), ft: back },
  sent: { top: 560, k: 'mail', h: 'Back to work in a minute.', s: 'Your tasks, orders and stock stay exactly as you left them.', t: 'Check your email', l: 'If owner@example.com has an account, the link is on its way. It works once, for one hour.', f: '', go: '<span class="btn qt">Send again in <span class="tn">42 s</span></span>', ft: back },
  reset: { top: 430, k: 'shut', h: 'Shared computer?', s: 'Do not let the browser remember your password. Turn off “Keep me logged in” too.', t: 'Choose a new password', f: pass('New password') + rules(['12 characters or more', 1], ['Typed the same twice', 1]) + pass('Type it again', { on: 1 }), wide: two(pass('New password'), pass('Type it again', { on: 1 })) + rules(['12 characters or more', 1], ['Typed the same twice', 1]), go: go('Save and log in'), ft: '' },
  expired: { top: 560, k: 'cut', h: 'Ask for a new one. It takes a minute.', t: 'This link was used or is too old', f: '', go: go('Get a new link'), ft: back },
};
const title = (s) => `<div class="tt"><h2>${s.t}</h2>${s.l ? `<p class="sub">${s.l}</p>` : ''}</div>`;
const words = (s) => `<div class="hd"><h1>${s.h}</h1>${s.s ? `<p>${s.s}</p>` : ''}</div>`;

export const directions = {
  A: { name: 'the line draws it', css: `:root{--go:${accent}}.sg{left:64px;top:138px}.hd{bottom:60px;width:660px}.hd h1{font-size:72px;line-height:1;letter-spacing:-.035em}.hd p{margin-top:20px;max-width:560px}.pn{right:0;top:0;bottom:0;width:640px;border-radius:48px 0 0 48px;padding:0 96px;display:flex;align-items:center}`,
    html: (s) => `<span class="nm">StockFlow</span>${sign(s.k)}${words(s)}<div class="pn"><div class="fm">${title(s)}${s.f}${s.go}${s.ft}</div></div>` },
  B: { name: 'the road to your door', css: `:root{--go:${INK}}.rt{left:0;top:0}.hd{top:124px;width:660px}.hd h1{font-size:72px;line-height:1;letter-spacing:-.035em}.hd p{margin-top:18px;max-width:560px}.pn{right:0;top:0;bottom:0;width:640px;border-radius:48px 0 0 48px;padding:0 96px;display:flex;align-items:center}`,
    html: (s) => `<span class="nm">StockFlow</span>${route(s.k)}${words(s)}<div class="pn"><div class="fm">${title(s)}${s.f}${s.go}${s.ft}</div></div>` },
  C: { name: 'the door opens upward', css: `:root{--go:${accent}}.sg{right:72px;top:64px}.hd{bottom:calc(900px - var(--top) + 52px);width:880px}.hd h1{font-size:72px;line-height:1;letter-spacing:-.035em}.hd p{margin-top:16px;max-width:760px}.pn{left:0;right:0;bottom:0;top:var(--top);border-radius:48px 48px 0 0;padding:64px 64px 0;display:grid;grid-template-columns:1fr 680px;gap:72px}.tt h2{font-size:40px}.tt .sub{font-size:18px;max-width:400px}.aside{display:flex;flex-direction:column;align-items:flex-start;gap:16px}.aside .ft{text-align:left}.aside .bk{align-self:flex-start}`,
    html: (s) => `<style>:root{--top:${s.top}px}</style><span class="nm">StockFlow</span>${sign(s.k, Math.min(440, Math.round((s.top - 124) * 1.41)))}${words(s)}<div class="pn"><div class="aside">${title(s)}${s.f ? s.ft : ''}</div><div class="fm">${s.wide ?? s.f}${s.go}${s.f ? '' : s.ft}</div></div>` },
};
export const build = (list) => list.flatMap(([key, label]) => Object.entries(directions).map(([d, v]) => ({ name: `${label} · ${d}, ${v.name}`, css: v.css, html: v.html(screens[key]) })));
