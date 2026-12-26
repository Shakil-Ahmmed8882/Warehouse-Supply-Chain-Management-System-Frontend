// Arrivals version A (the owner's pick), six times. Only the way boxes are separated changes.
// The screen itself comes from flow-arrivals-variants.mjs, so layout and words stay the same.
import arrivals from './flow-arrivals-variants.mjs';

const [screen] = arrivals.variants;

const outer = '.pk .pn';
const inner = '.pk .row,.pk .pn .cd';
const controls = '.pk .search,.pk .b:not(.p),.pk .today';

// line: every divider. The bars and the pink button are the same in all six.
const dividers = (line) => `
.pk .facts,.pk .packs{border-bottom-color:${line}}.pk .facts .fact+.fact,.pk .keys>div+div{border-left-color:${line}}
.pk .det .ft,.pk .sum,.pk .pk-me{border-top-color:${line}}.pk .pk-bar{border-bottom-color:${line}}.pk .pk-side{border-right-color:${line}}.pk .pk-sub{border-left-color:${line}}`;
const box = (who, border, shadow = 'none', fill = '') => `${who}{border:1px solid ${border};box-shadow:${shadow}${fill ? `;background:${fill}` : ''}}`;
const selected = '.pk .row.on{background:#fdecf0}';
const bars = (shadow) => `.pk .pk-bar{box-shadow:${shadow};position:relative;z-index:1}.pk .pk-side{box-shadow:${shadow}}`;

const soft = '0 1px 10px rgba(0,0,0,.10)';
const lifted = '0 14px 34px rgba(0,0,0,.14),0 3px 8px rgba(0,0,0,.06)';
const none = 'transparent';

const edges = [
  ['Very light line only', box(outer, '#eee') + box(inner, '#eee') + box(controls, '#eee') + dividers('#eee')],

  ['Soft shadow only, no lines', box(outer, none, soft) + box(inner, none, soft) + box(controls, none, soft) + dividers(none) + bars(soft)],

  ['Very light line and a soft shadow', box(outer, '#eee', soft) + box(inner, '#eee', soft) + box(controls, '#eee', '0 1px 6px rgba(0,0,0,.07)') + dividers('#eee')],

  ['Shadow on the big cards, pale gray boxes inside', box(outer, none, soft) + box(inner, none, 'none', '#f5f5f5') + box(controls, none, 'none', '#f2f2f2')
    + '.pk .facts{background:#f5f5f5;border:0;border-radius:14px;margin:12px 24px 0}.pk .fi{background:#fff}.pk .row .today{background:#fff}.pk .cards{padding-top:12px}'
    + dividers(none) + '.pk .packs,.pk .keys>div+div{border-color:#e4e4e4}' + bars(soft)],

  ['Big cards lifted, only faint lines inside', box(outer, none, lifted) + box(controls, '#eee') + dividers('#efefef') + bars('0 4px 18px rgba(0,0,0,.08)')
    + `.pk .row,.pk .pn .cd{border:0;box-shadow:none;border-radius:0}.pk .row{border-bottom:1px solid #eee}.pk .row.on{border-radius:14px;border-bottom-color:transparent}
.pk .pn .cd+.cd{border-left:1px solid #eee}.pk .list{gap:6px}`],

  ['No lines, wide faint shadow, more space', box(outer, none, '0 10px 48px rgba(0,0,0,.08)') + box(inner, none, '0 6px 28px rgba(0,0,0,.09)') + box(controls, none, '0 4px 18px rgba(0,0,0,.09)')
    + dividers(none) + bars('0 8px 36px rgba(0,0,0,.06)')
    + '.pk .pk-body{padding:28px 32px}.pk .split{gap:32px}.pk .list{padding:20px;gap:22px}.pk .cards{gap:32px;padding:24px 28px}.pk .facts{margin-top:6px}'],
];

export default {
  ...arrivals,
  section: 'flow-arrivals-edges',
  cols: 2,
  title: 'Arrivals: how the cards are separated',
  note: 'The same Arrivals screen (version A) six times. Only the edges of the boxes change. The chosen truck keeps a soft pink tint in all six.',
  variants: edges.map(([name, rules], i) => ({ name: `${i + 1}. ${name}`, html: screen.html, css: screen.css + rules + selected })),
};
