// Round 2 of the logo: ten takes on number 4, "Two halves" (ticked by the owner on the round 1 sheet).
// half() cuts one container along one S-shaped line; every take changes one thing.
import first, { marks, sheet, words } from './app-logo-variants.mjs';
export const BOX = 'M29 5H71A24 24 0 0 1 95 29V71A24 24 0 0 1 71 95H29A24 24 0 0 1 5 71V29A24 24 0 0 1 29 5z';
const ROUND = 'M50 4A46 46 0 0 1 50 96A46 46 0 0 1 50 4z';
const LEAF = 'M12 5H55A40 40 0 0 1 95 45V88A7 7 0 0 1 88 95H45A40 40 0 0 1 5 55V12A7 7 0 0 1 12 5z';
const ROOF = 'M43.5 5.500A11 11 0 0 1 56.500 5.500L90 30A12 12 0 0 1 95 39.700V83A12 12 0 0 1 83 95H17A12 12 0 0 1 5 83V39.700A12 12 0 0 1 10 30z';
export const SOFT = 'M72-5V22C72 42 63 50 50 50S28 58 28 78V105';
const LETTER = 'M105 27.500H42.500A11.250 11.250 0 0 0 42.500 50H57.500A11.250 11.250 0 0 1 57.500 72.500H-5';
const STEP = 'M105 28H31V50H69V72H-5';
const down = 'H-5V-5z', across = 'V-5H105z';
let uid = 0;
export const half = ({ shape = BOX, cut = SOFT, close = down, gap = 9, join = 'round', extra = '', slide = 0, over = () => '' }) => (a, b, bg) => {
  const id = `k${++uid}`;
  const part = (y, body) => `<g transform="translate(0 ${y})"><g clip-path="url(#c${id})" mask="url(#m${id})">${body}</g></g>`;
  return `<defs><clipPath id="c${id}"><path d="${shape}"/></clipPath><clipPath id="l${id}"><path d="${cut}${close}"/></clipPath><mask id="m${id}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="260" height="260"><rect x="-20" y="-20" width="260" height="260" fill="#fff"/><path d="${cut}" fill="none" stroke="#000" stroke-width="${gap}" stroke-linejoin="${join}"/>${extra}</mask>
  <mask id="r${id}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="260" height="260"><rect x="-20" y="-20" width="260" height="260" fill="#fff"/><path d="${cut}${close}" fill="#000"/></mask></defs>
  <g ${slide ? 'transform="translate(8 8) scale(.84)"' : ''}>${part(-slide, `<path d="${shape}" fill="${a}" clip-path="url(#l${id})"/>`)}${part(slide, `<path d="${shape}" fill="${b}" mask="url(#r${id})"/>`)}${over(a, b, bg)}</g>`;
};
const takes = {
  soft: half({}),
  letter: half({ cut: LETTER, close: across }),
  step: half({ cut: STEP, close: across, join: 'miter' }),
  round: half({ shape: ROUND, cut: LETTER, close: across }),
  parcel: half({ cut: 'M75-5V30A20 20 0 0 1 55 50H45A20 20 0 0 0 25 70V105', gap: 27, over: (a) => `<rect x="43" y="43" width="14" height="14" rx="3.500" fill="${a}"/>` }),
  slid: half({ slide: 9 }),
  one: (a) => half({ cut: LETTER, close: across, gap: 10 })(a, a),
  pinks: (a) => half({ cut: LETTER, close: across })(a, '#ffb3c1'),
  leaf: half({ shape: LEAF }),
  roof: half({ shape: ROOF, cut: 'M68-5V32C68 48 60 54 50 54S32 60 32 76V105' }),
};
Object.assign(marks, takes);
for (const k of Object.keys(takes)) words[k] = 'StockFlow';

export default {
  ...first,
  section: 'app-logo-halves',
  title: 'StockFlow logo, "Two halves": ten takes',
  note: 'All start from number 4 on the last sheet: one box, split in two by an S. Each take changes one thing. Every one is shown large, on pink, on black, in the app menu and in a browser tab.',
  variants: [
    { name: 'Softer curve: the same idea, one smooth flow', html: sheet('soft') },
    { name: 'Readable S: the gap is a clear letter S', html: sheet('letter') },
    { name: 'Stepped S: straight cuts, like stacked crates', html: sheet('step') },
    { name: 'Round: the readable S in a circle', html: sheet('round') },
    { name: 'Box on the way: a parcel travels through the gap', html: sheet('parcel') },
    { name: 'Slid apart: one half goes in, one goes out', html: sheet('slid') },
    { name: 'One colour: all pink, only the S cut out', html: sheet('one') },
    { name: 'Two pinks: strong and soft, no black', html: sheet('pinks') },
    { name: 'Leaf corners: two sharp, two round', html: sheet('leaf') },
    { name: 'With a roof: the box becomes a warehouse', html: sheet('roof') },
  ],
};
