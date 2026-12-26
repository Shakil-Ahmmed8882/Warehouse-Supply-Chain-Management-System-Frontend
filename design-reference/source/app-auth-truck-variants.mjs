// Every signed-out screen in the picked login 1 "Arriving at the door". The panel, road and name stay put;
// only the truck's situation changes, and it always says what the screen is about.
// Words come from src/modules/public/auth. Names are the sample data (City Traders, Fresh Foods).
import { accent as P, fonts, icon } from './app-kit.mjs';
import { eyeOff, lock } from './app-icons.mjs';
import login, { withGoogle } from './app-login-truck-variants.mjs';
const K = '#222222', W = '#ffffff', SOFT = '#ffe3e9', ROAD = 824;

/* form */
const fd = (label, val, { i = '', on, end = '', opt, hint } = {}) => `<label class="fd"><b>${label}${opt ? ' <s>(optional)</s>' : ''}</b><span class="in ${on ? 'on' : ''}">${i}<i>${val}</i>${end}</span>${hint ? `<small>${hint}</small>` : ''}</label>`;
const mail = (v, o) => fd('Email', v, { i: icon('mail'), ...o });
const me = (v) => fd('Your name', v, { i: icon('user') });
const pw = (l, o) => fd(l, '<span class="dt">••••••••••••</span>', { i: lock(20), end: `<u>${eyeOff(21)}</u>`, ...o });
const rules = (...r) => `<p class="ru">${r.map((t) => `<span>${icon('check', 16)}${t}</span>`).join('')}</p>`;
const two = (...x) => `<div class="tw">${x.join('')}</div>`;
const go = (t) => `<span class="go">${t}</span>`;
const ft = (t) => `<p class="ft">${t}</p>`;
const back = `<p class="ft"><a class="bk">${icon('left', 18)}Back to log in</a></p>`;
const only = { end: lock(18), hint: 'The invitation is for this address only' };

/* truck: x = left edge, w = width; its tyres always stand on the road */
let id = 0;
const CURVE = 'M112-5V24C112 43 98 50 79 50S46 57 46 76V105';
// The gaps are cut out with a mask, so no edge of the other colour shows along the curve.
const halves = () => { const n = ++id; return `<defs><clipPath id="a${n}"><path d="${CURVE}H-5V-5z"/></clipPath><mask id="m${n}" maskUnits="userSpaceOnUse" x="-5" y="-5" width="170" height="110"><rect width="158" height="100" rx="12" fill="#fff"/><path d="${CURVE}" fill="none" stroke="#000" stroke-width="9"/><path d="M-5 33.500H165M-5 66.500H165" stroke="#000" stroke-width="5"/></mask></defs><g mask="url(#m${n})"><rect width="158" height="100" fill="${K}"/><rect width="158" height="100" fill="${W}" clip-path="url(#a${n})"/></g>`; };
// The whole load above an empty flat bed.
export const landing = () => `<g transform="translate(0 -46)">${halves()}</g><rect y="86" width="158" height="14" rx="6" fill="${K}"/>`;
const padlock = (open) => `<rect width="158" height="100" rx="12" fill="${K}"/><g transform="translate(79 56)"><path d="M-14-6V-19A14 14 0 0 1 ${open ? '13-24' : '14-19V-6'}" fill="none" stroke="${W}" stroke-width="7" stroke-linecap="round"/><rect x="-24" y="-8" width="48" height="36" rx="9" fill="${W}"/><path d="M0 5V14" stroke="${K}" stroke-width="7" stroke-linecap="round"/></g>`;
const letter = `<rect width="158" height="100" rx="12" fill="${W}"/><path d="M14 16L70 57A15 15 0 0 0 88 57L144 16" fill="none" stroke="${P}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
const tyre = (x) => `<circle cx="${x}" cy="118" r="19.500" fill="${P}"/><circle cx="${x}" cy="118" r="15.500" fill="${K}"/><circle cx="${x}" cy="118" r="6.500" fill="${P}"/>`;
export const truck = (x, w, load = halves()) => { const s = w / 232; return `<g transform="translate(${x} ${ROAD - 133.5 * s}) scale(${s})"><g transform="translate(0 10)">${load}</g><path d="M166 38H193A14 14 0 0 1 204.500 44L223 71A15 15 0 0 1 226 80V103A8 8 0 0 1 218 111H166z" fill="${W}"/><path d="M178 50H191.500L206 72H178z" fill="${P}"/>${tyre(40)}${tyre(194)}</g>`; };

/* places on the road */
const t = (x, y, size, s, c = K) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Figtree" font-weight="700" font-size="${size}" letter-spacing="${-size * 0.025}" fill="${c}">${s}</text>`;
const house = (x, w, h, name, { open, size = 30, door = 0.62 } = {}) => { const y = ROAD - h, dw = w * door, dx = x + (w - dw) / 2, dy = y + 92, dh = h - 92;
  const inside = open ? `<rect x="${dx}" y="${dy}" width="${dw}" height="${dh}" fill="${SOFT}"/><rect x="${dx}" y="${dy}" width="${dw}" height="20" fill="${K}"/>${[[0.08, 1], [0.38, 1], [0.68, 1], [0.08, 2], [0.38, 2]].map(([a, r], i) => `<rect x="${dx + dw * a}" y="${ROAD - r * (dw * 0.28 + 4)}" width="${dw * 0.26}" height="${dw * 0.28}" rx="6" fill="${i % 2 ? K : P}"/>`).join('')}` : `<rect x="${dx}" y="${dy}" width="${dw}" height="${dh}" fill="${K}"/><path d="${[1, 2, 3, 4].map((i) => `M${dx} ${dy + (dh / 5) * i}h${dw}`).join('')}" stroke="${W}" stroke-width="4"/>`;
  return `<path d="M${x} ${ROAD}V${y + 14}a14 14 0 0 1 14-14h${w - 28}a14 14 0 0 1 14 14V${ROAD}z" fill="${W}"/>${t(x + w / 2, y + 60, size, name)}${inside}`; };
const gate = `<rect x="668" y="622" width="34" height="202" rx="8" fill="${K}"/><rect x="650" y="652" width="220" height="30" rx="15" fill="${W}"/>${[700, 762].map((x) => `<path d="M${x} 652h30l-14 30h-30z" fill="${K}"/>`).join('')}`;

export const road = `<rect y="${ROAD}" width="900" height="76" fill="${K}"/><path d="M0 864H900" stroke="${W}" stroke-width="5" stroke-dasharray="64 64"/>`;
const broken = `<path d="M0 ${ROAD}H548L520 900H0z" fill="${K}"/><path d="M704 ${ROAD}H900V900H676z" fill="${K}"/><path d="M0 864H500" stroke="${W}" stroke-width="5" stroke-dasharray="64 64"/><path d="M720 864H900" stroke="${W}" stroke-width="5" stroke-dasharray="64 64"/>`;
const page = ({ h, s, scene, ground = road, title, line, f }) => `<b class="ab nm">StockFlow</b><div class="wd" style="left:64px;top:140px;width:690px"><h1>${h}</h1>${s ? `<p>${s}</p>` : ''}</div><svg class="ab" style="left:0;top:0" width="860" height="900">${scene}${ground}</svg><div class="pn"><div class="fm"><div class="hd"><h2>${title}</h2>${line ? `<p>${line}</p>` : ''}</div>${f}</div></div>`;

const css = `body{background:${P}}.nm{left:64px;top:52px;color:#fff;font-size:34px;letter-spacing:-.035em}.pn{right:0;top:0;bottom:0;width:620px;border-radius:48px 0 0 48px;padding:0 92px}
.hd h2{text-wrap:balance;overflow-wrap:anywhere}.hd p{line-height:1.45;text-wrap:pretty}.fd s{text-decoration:none;font-weight:400;color:#6a6a6a}.fd small{font-size:14px;color:#565656}.in{color:#565656}.in i{white-space:nowrap}
.ru{display:flex;gap:20px;font-size:14px;font-weight:500;color:#067647;margin-top:-6px}.ru span{display:flex;align-items:center;gap:6px}.tw{display:flex;gap:14px}.tw .fd{min-width:0}.bk{display:inline-flex;align-items:center;gap:8px;text-decoration:none!important}
.wt{height:58px;border:1px solid #c1c1c1;border-radius:99px;font-size:17px;font-weight:600;color:#565656;display:grid;place-items:center;font-variant-numeric:tabular-nums}`;

const have = ft('Already have an account? <a>Log in</a>');
const screens = [
  { name: 'Log in: the truck pulls up to the form', html: login.variants[0].html, css: login.variants[0].css },
  { name: 'Register: the first load goes on', h: 'Order, receive, sell and collect.', s: 'One record of every piece.', scene: truck(44, 540, landing()), title: 'Know your stock from day one', line: 'Your trial is free for 30 days.',
    f: me('Shakil') + mail('owner@example.com') + pw('Password', { on: 1 }) + rules('12 characters or more', 'Not your name or email') + go('Create my account') + withGoogle + have },
  { name: 'Confirm email: stopped at the gate', h: 'Confirm it is you', scene: truck(48, 580) + gate, title: 'Open the link we sent to owner@example.com', f: go('Open my email') + ft('Nothing yet? Send again in <span class="tn">0:42</span>') + ft('Wrong address? <a>Change</a>') },
  { name: 'Create company: the first stop gets its name', h: '30 days to try everything', s: 'After 30 days your records stay readable.', scene: house(448, 322, 330, 'City Traders', { size: 36 }) + truck(40, 380), title: 'Name your company', line: 'Step 1 of 3. The trial begins when you press the button.',
    f: fd('Company name', 'City Traders', { on: 1 }) + fd('Address', '', { i: icon('pin'), opt: 1 }) + two(fd('City', 'Dhaka', { opt: 1 }), fd('Phone', '', { opt: 1 })) + go('Create company and start trial') + ft('<a>Log out</a>') },
  { name: 'Staff invitation: the door is open', h: 'City Traders is waiting for you', scene: house(410, 370, 410, 'City Traders', { size: 40, open: 1, door: 0.76 }) + truck(36, 350), title: 'Welcome to City Traders', line: 'Not for you? Close this page. Nothing happens until you accept.',
    f: mail('staff@example.com', only) + me('Jamal') + pw('Password', { on: 1 }) + rules('12 characters or more', 'Not your name or email') + go('Create my account') + ft('<a>I already have a login</a>') },
  { name: 'Supplier invitation: from your door to theirs', h: 'Their orders, your answer.', s: 'See what City Traders wants, promise a day, and follow what they owe you.', scene: house(30, 208, 270, 'Fresh Foods', { size: 27 }) + house(566, 208, 270, 'City Traders', { size: 27 }) + truck(256, 292), title: 'Log in to say yes', line: 'City Traders wants to send you orders here.',
    f: mail('supplier@example.com', only) + pw('Password', { on: 1 }) + go('Log in and accept') + ft('No login yet? <a>Create one</a>') },
  { name: 'Forgot password: the load is locked', h: 'Back to work in a minute.', s: 'Your tasks, orders and stock stay exactly as you left them.', scene: truck(40, 640, padlock()), title: 'Forgot your password?', line: 'Type your email. We send a link to choose a new one.', f: mail('owner@example.com', { on: 1 }) + go('Send the link') + back },
  { name: 'Link sent: a letter is on its way', h: 'Back to work in a minute.', s: 'Your tasks, orders and stock stay exactly as you left them.', scene: truck(160, 600, letter), title: 'Check your email', line: 'If owner@example.com has an account, the link is on its way. It works once, for one hour.', f: '<span class="wt">Send again in 42 s</span>' + back },
  { name: 'New password: the lock is open', h: 'Shared computer?', s: 'Do not let the browser remember your password. Turn off “Keep me logged in” too.', scene: truck(40, 640, padlock(1)), title: 'Choose a new password', f: pw('New password') + rules('12 characters or more', 'Typed the same twice') + pw('Type it again', { on: 1 }) + go('Save and log in') },
  { name: 'Old link: the road stops here', h: 'Ask for a new one. It takes a minute.', scene: truck(36, 480), ground: broken, title: 'This link was used or is too old', f: go('Get a new link') + back },
];

export default {
  section: 'app-auth-truck',
  title: 'StockFlow: every signed-out screen in login 1',
  note: 'Same panel, fields and road everywhere. Only the truck changes, to say what the screen is about. Google appears where a person can log in or register for themselves.',
  frame: { width: 1440, height: 900 }, cols: 2, accent: P, fonts, wait: 9000, base: login.base,
  variants: screens.map((s) => (s.html ? s : { name: s.name, css, html: page(s) })),
};
