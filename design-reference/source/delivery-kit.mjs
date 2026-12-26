// Shared by complete-delivery-variants (15.8) and failed-delivery-variants (15.9).
// Records: assets/so-flow-data.json, SO-3 (New Madina Store, on the road with Rana Hossain).
import { page } from './page-kit.mjs';
import { icon, pack, shared, whiteTruck } from './receive-window-kit.mjs';
import { staffPage } from './pick-pack-kit.mjs';
import { count, money, resultBody, sheet, shopFront, soCss, soOf, windowFoot, windowHead } from './so-order-kit.mjs';

export { icon, pack, shared, whiteTruck, count, money, resultBody, sheet, shopFront, windowFoot, windowHead };
export const order = soOf('SO-3');
export const shop = order.shop;
export const item = order.items[0];
export const invoice = order.invoices.find((i) => i.isCurrent).invoiceNumber;
export const driver = order.delivery.assignedTo.name;
export const total = money(order.totalAmount);
export const house = order.warehouse.name;

export const b = (t, kind = '') => `<span class="b ${kind}">${t}</span>`;
export const mk = (size = 44) => `<span class="mk" style="width:${size}px;height:${size}px;background:#fde9ef">${pack('mango', Math.round(size * 0.66))}</span>`;
export const wall = (n, cols = 12, size = 28, faded = 0) => `<div style="display:grid;grid-template-columns:repeat(${cols},${size}px);gap:6px;justify-content:center">${Array.from({ length: n }, (_, i) => `<span style="opacity:${i < n - faded ? 1 : 0.2}">${pack('mango', size)}</span>`).join('')}</div>`;

const title = `At ${shop.name}`;
const line = `<span class="po-link">Deliveries</span> / ${order.soNumber}, ${count(order.pieces)} pieces`;
// who: 'staff' is the person who brings the goods, 'owner' is the manager's side.
export const atPage = ({ body, overlay = '', who = 'staff', head = title, sub = line }) => {
  const o = { active: 'Dispatch', title: head, line: sub, body, overlay };
  if (who === 'owner') return page(o).replace('Sales orders<b>1</b>', 'Sales orders');
  return staffPage(o).replace('pk-i on">Pick and pack', 'pk-i">Pick and pack').replace('pk-i">Dispatch', 'pk-i on">Dispatch');
};

export const banner = ({ label, big, of, art, height = 150 }) => `<div class="bn"><div class="bnr" style="height:${height}px"><div style="padding-bottom:16px"><p class="lb">${label}</p><p class="nr"><b>${big}</b><span>${of}</span></p></div><div class="art" style="gap:18px">${art}</div></div><div class="road"></div></div>`;
export const goodsShop = (width = 100) => shopFront(width, { goods: ['mango', 'mango', 'mango'] });

const fact = (k, v) => `<div class="rw sb"><span class="mu">${k}</span><b style="font-weight:600;text-align:right">${v}</b></div>`;
export const facts = (rows) => `<div class="col" style="gap:14px">${rows.map(([k, v]) => fact(k, v)).join('')}</div>`;

// The delivery page: one card, the money, the goods, who you meet, the buttons.
export const doorCard = ({ foot, top }) => `<section class="po-card" style="flex:1">${top ?? banner({ label: `To collect at ${shop.name}`, big: total, of: `for ${count(order.pieces)} pieces`, art: `${whiteTruck(160)}${goodsShop(120)}`, height: 176 })}
<div style="display:grid;grid-template-columns:1fr 380px;gap:16px;padding:20px 24px;flex:1">
<div class="box" style="gap:16px"><div class="rw sb"><div class="rw" style="gap:12px">${mk()}<div><h3>${item.product.name}</h3><p class="cs mu">${item.product.sku}</p></div></div><b class="num" style="font-size:22px;font-weight:600">${count(order.pieces)} pieces</b></div><div style="flex:1;display:grid;place-items:center">${wall(72, 12, 34)}</div></div>
<div class="box" style="gap:18px"><h3>Who you meet</h3>${facts([['Name', shop.contactPerson], ['Phone', shop.phone], ['Address', order.deliveryAddress], ['Order', order.soNumber], ['Invoice', `<span class="po-link">${invoice}</span>`], ['Sent from', house], ['Brought by', driver]])}</div></div>
<div class="cfoot">${foot}</div></section>`;

export const css = `${soCss}
.cfoot{display:flex;justify-content:flex-end;gap:12px;padding:16px 24px;border-top:1px solid #ebebeb}
.cfoot .b,.wd .b,.dw .b{height:52px;font-size:16px;padding:0 26px}
.choice{min-height:52px;border:1px solid #ddd;border-radius:14px;display:flex;align-items:center;gap:12px;padding:8px 16px;font-size:16px;font-weight:500;line-height:1.3;background:#fff}.choice u{width:18px;height:18px;border-radius:9px;border:1px solid #c1c1c1;text-decoration:none;flex:none}
.choice.on{background:#fdecf0;border-color:#fdecf0;color:#c01240}.choice.on u{border:5px solid #ff385c;background:#fff}
.choice small{display:block;font-size:13px;font-weight:400;color:#6a6a6a}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.g4 .choice{padding:8px 12px;gap:8px;white-space:nowrap}
.q{font-size:18px;font-weight:600;line-height:1.3}.lab{font-size:14px;font-weight:500;margin-bottom:6px}
.in{height:52px;border:1px solid #c1c1c1;border-radius:99px;display:flex;align-items:center;gap:10px;padding:0 20px;font-size:18px;background:#fff;white-space:nowrap}.in.ph{color:#929292;font-size:16px}
.stp{display:inline-flex;height:56px;border:1px solid #c1c1c1;border-radius:99px;overflow:hidden;background:#fff;font-size:26px}.stp span{width:64px;display:grid;place-items:center;color:#6a6a6a}.stp b{width:90px;display:grid;place-items:center;font-weight:600;border-left:1px solid #ebebeb;border-right:1px solid #ebebeb}
.code{display:flex;gap:12px;justify-content:center}.code i{width:64px;height:76px;border:1px solid #c1c1c1;border-radius:14px;display:grid;place-items:center;font-size:32px}.code i.on{border-color:#ff385c;box-shadow:0 0 0 3px #fdecf0}
.stepper{display:flex;align-items:center;gap:12px;padding:14px 32px 0}.stepper .po-step{font-size:14px}
.dw{position:absolute;top:0;right:0;bottom:0;width:560px;background:#fff;border-radius:20px 0 0 20px;display:flex;flex-direction:column;box-shadow:0 4px 20px rgba(0,0,0,.14)}
.dw .mh{padding:20px 64px 16px 28px;border-bottom:1px solid #ebebeb;position:relative}.dw h2{font-size:22px;font-weight:600;margin:0 0 2px}.dw .bd{padding:18px 28px;gap:14px}.dw .ft{padding:16px 28px}.dw .res{padding-top:80px}
.dw .choice{min-height:50px;font-size:15px}
`;

export const stepper = (names, at) => `<div class="stepper">${names.map((n, i) => `<div class="po-step ${i < at ? 'done' : i === at ? 'now' : 'next'}" style="${i === names.length - 1 ? 'flex:none' : ''}"><i>${i < at ? icon.tick(14) : i + 1}</i><span>${n}</span>${i < names.length - 1 ? '<u></u>' : ''}</div>`).join('')}</div>`;
export const radio = (t, on, sub = '') => `<div class="choice${on ? ' on' : ''}"><u></u><span>${t}${sub ? `<small>${sub}</small>` : ''}</span></div>`;
