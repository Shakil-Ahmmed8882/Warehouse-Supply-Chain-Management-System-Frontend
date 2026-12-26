// Step 2 of receiving PO-7, the two ticked variants of receive-quality-variants as one window:
// variant 2's title, banner and footer, variant 4's boxes of ten as the piece grid.
import {
  allClear, another, expiry, goods, icon, name, order, pack, quality, reasonField, shared, squares, tap, torn, warn,
} from './receive-window-kit.mjs';

const { flour } = goods;

const sackRow = `<div class="rw" style="gap:8px;align-items:flex-end;margin-bottom:6px">${Array.from({ length: 6 }, () => `<span style="background:#fff;border-radius:8px;padding:4px">${pack('flour', 52)}</span>`).join('')}${Array.from({ length: 2 }, () => `<span style="position:relative;background:#222;border-radius:8px;padding:4px;transform:rotate(9deg)">${pack('flour', 52)}<b style="position:absolute;right:-7px;top:-7px;width:22px;height:22px;border-radius:99px;background:#fff;color:#c50000;display:grid;place-items:center">${icon.x(14)}</b></span>`).join('')}</div>`;

const block = (i) => {
  const from = i * 10;
  const bad = torn.filter((t) => t >= from && t < from + 10);
  return `<div style="border:1px solid ${bad.length ? '#c50000' : '#ddd'};border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:8px">
<div class="rw sb cs"><span class="mu num">${from + 1} to ${from + 10}</span>${bad.length ? `<b class="red" style="font-weight:600">${bad.length} damaged</b>` : `<span style="color:#067647">${icon.tick(14)}</span>`}</div>${squares('flour', 10, torn, 5, 4, from)}</div>`;
};

const merged = quality({
  count: '2 of 2', big: 98, of: 100, art: sackRow,
  body: `<div class="rw sb">${name('flour', `Batch ${flour.batch}`)}<div class="rw" style="gap:16px"><p class="mu">${tap}</p>${allClear}</div></div>
<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:12px">${Array.from({ length: 10 }, (_, i) => block(i)).join('')}</div>
<div style="border-top:1px solid #ebebeb;padding-top:12px" class="two">${reasonField()}<div class="col" style="justify-content:flex-end;align-items:flex-end;gap:8px;padding-bottom:2px">${warn('98 good and 2 damaged')}<p class="cs mu">Damaged pieces go to quarantine.</p></div></div>
${another}`,
  bodyStyle: 'padding-top:16px;padding-bottom:16px;gap:12px',
});

export default {
  ...shared,
  cols: 1,
  section: 'receive-quality-merged',
  title: 'Receive PO-7, step 2: check the quality',
  note: `${order}: Wheat flour 2 kg (100, batch ${flour.batch}), expiry ${expiry}. The 2 torn flour packs and their reason are an example of what you would mark.`,
  variants: [{ name: 'One product, its pieces counted in boxes of ten', html: merged }],
};
