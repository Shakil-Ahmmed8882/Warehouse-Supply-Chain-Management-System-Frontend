// Shared parts for the signed-in app variations (login and dashboard). Figures are read from
// mock-data, the sample company the app itself shows, so nothing here is invented.
import fs from 'node:fs';
const read = (name) => JSON.parse(fs.readFileSync(new URL(`../../mock-data/api/${name}.json`, import.meta.url), 'utf8')).data;
const d = read('dashboard.owner');
const reorder = read('reorder-suggestions')[0];
const move = read('transfers.suggestions')[0];
const labels = { RECEIVE: 'Received', DISPATCH: 'Out for delivery', PUTAWAY: 'Put away', TRANSFER_OUT: 'Transfer out', TRANSFER_IN: 'Transfer in' };

export const n = (v) => Math.round(Number(v)).toLocaleString('en-US');
export const money = (v) => `BDT ${n(v)}`;
export const data = d;
export const c = d.counts;
export const accent = '#ff385c';
export const fonts = 'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&display=swap';
const used = d.warehouses.reduce((s, w) => s + w.shelvesUsed, 0);
const total = d.warehouses.reduce((s, w) => s + w.shelvesTotal, 0);
export const shelfCount = { used, total };

const paths = {
  home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z', cart: 'M3 5h3l2 10h10l2-7H7M10 19.5h.01M17 19.5h.01', bag: 'M6 8h12l1 12H5zM9 8a3 3 0 0 1 6 0',
  box: 'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8', building: 'M3 20V9l9-5 9 5v11M8 20v-7h8v7M8 16.5h8', truck: 'M3 6h11v10H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17.500 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.500 20.500a7.500 7.500 0 0 1 15 0', phone: 'M5 4h4l1.500 5-2.500 1.500a12 12 0 0 0 5.500 5.500L15 13.500l5 1.500v4a1.500 1.500 0 0 1-1.500 1.500A15 15 0 0 1 3.500 5.500 1.500 1.500 0 0 1 5 4z', pin: 'M12 21s7-6 7-11.500a7 7 0 0 0-14 0C5 15 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z', left: 'M19 12H5M11 6l-6 6 6 6', minus: 'M6 12h12',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2', check: 'M5 12.500l4.500 4.500L19 7.500', mail: 'M4 6h16v12H4zM4 7l8 6 8-6', lock: 'M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l4 4', bell: 'M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20.500h4', arrow: 'M5 12h14M13 6l6 6-6 6', wallet: 'M4 7h15v12H4zM4 7l11-3v3M15 13h.01', swap: 'M4 8h14l-3-3M20 16H6l3 3', eye: 'M2.500 12S6 6 12 6s9.500 6 9.500 6S18 18 12 18s-9.500-6-9.500-6zM12 14.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z', scan: 'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M7 9v6M10.500 9v6M14 9v6M17 9v6',
};
export const icon = (name, size = 20) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${`<path d="${paths[name]}"/>`}</svg>`;
export const logo = (dark = false, word = true) => `<span class="logo" style="color:${dark ? '#fff' : '#222'}"><svg width="34" height="34" viewBox="0 0 34 34"><rect width="34" height="34" rx="10" fill="${accent}"/><g transform="translate(5 5)" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M16.500 5H10a3.500 3.500 0 0 0 0 7h4a3.500 3.500 0 0 1 0 7H6"/><path d="M8.700 16.300L6 19l2.700 2.700"/><rect x="17.300" y="2.700" width="4.600" height="4.600" rx="1.200" fill="#fff" stroke="none"/></g></svg>${word ? 'StockFlow' : ''}</span>`;

export const base = `body{font-family:Figtree,sans-serif;color:#222;background:#f7f7f7;font-size:14px;line-height:1.43}svg{display:block;flex:none}
.logo{display:inline-flex;align-items:center;gap:10px;font-weight:600;font-size:20px;letter-spacing:-.01em}
.mu{color:#6a6a6a}.row{display:flex;align-items:center}.sb{justify-content:space-between}.col{display:flex;flex-direction:column}.tn{font-variant-numeric:tabular-nums}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:44px;padding:0 20px;border-radius:99px;font-weight:600;font-size:14px;background:#fff;border:1px solid #c1c1c1;white-space:nowrap}.btn.p{background:${accent};color:#fff;border-color:${accent}}
.card{background:#fff;border:1px solid #ddd;border-radius:14px}.dots{background:#222 radial-gradient(#3a3a3a 1px,transparent 1.3px) 0 0/18px 18px;color:#fff}
.pill{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 10px;border-radius:99px;font-size:12px;font-weight:600;white-space:nowrap}.am{background:#fff4e0;color:#8a4b00}.gr{background:#ecfdf3;color:#067647}.rd{background:#f7d4d6;color:#c50000}.pk{background:#fdecf0;color:#c01240}.ne{background:#f2f2f2;color:#3f3f3f}
h1,h2,h3{font-weight:700;letter-spacing:-.02em}.float{box-shadow:0 0 0 1px rgb(0 0 0/2%),0 2px 6px rgb(0 0 0/4%),0 4px 8px rgb(0 0 0/10%)}`;

/* ---------- login ---------- */
export const loginCss = `.lf{display:flex;flex-direction:column;gap:16px;width:100%}.lf h2{font-size:32px;line-height:1.15}.lf .sub{font-size:16px;color:#6a6a6a;margin-top:6px}
.in{height:56px;border:1px solid #ddd;border-radius:99px;display:flex;align-items:center;gap:12px;padding:0 20px;background:#fff;color:#6a6a6a;font-size:15px}.in b{font-weight:500;color:#222;flex:1}.in.on{border:2px solid #222;padding:0 19px}
.lf .btn{height:56px;font-size:16px;width:100%}.ck{width:18px;height:18px;border-radius:5px;background:#222;color:#fff;display:grid;place-items:center}.lk{font-weight:600;text-decoration:underline;text-underline-offset:3px;color:#222}`;
export const form = ({ head = true, foot = true } = {}) => `<div class="lf">${head ? `<div><h2>Welcome back</h2><p class="sub">Log in to your warehouse.</p></div>` : ''}
<div class="in on">${icon('mail')}<b>owner@example.com</b></div><div class="in">${icon('lock')}<b>••••••••••</b>${icon('eye')}</div>
<div class="row sb"><span class="row" style="gap:10px"><i class="ck">${icon('check', 13)}</i>Keep me logged in</span><span class="lk">Forgot password?</span></div>
<span class="btn p">Log in</span>${foot ? `<p class="mu" style="text-align:center">New to StockFlow? <span class="lk">Start free trial</span></p>` : ''}</div>`;

/* ---------- dashboard ---------- */
export const nav = [['home', 'Home'], ['cart', 'Buying'], ['bag', 'Selling'], ['box', 'Stock'], ['building', 'Company']];
const buying = ['Purchase orders', 'Arrivals', 'Put on a shelf', 'Suppliers'];
export const dashCss = `.app{display:flex;width:1440px;height:900px;overflow:hidden}.side{width:228px;flex:none;background:#fff;border-right:1px solid #ddd;padding:22px 14px;display:flex;flex-direction:column;gap:4px}.side .logo{margin:0 8px 20px}
.ni{display:flex;align-items:center;gap:12px;height:44px;padding:0 14px;border-radius:99px;font-weight:500;color:#3f3f3f}.ni.on{background:#222;color:#fff}.ns{padding:7px 14px 7px 46px;color:#6a6a6a}
.rail{width:76px;flex:none;background:#fff;border-right:1px solid #ddd;display:flex;flex-direction:column;align-items:center;gap:10px;padding:22px 0}.rail .ri{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:11px;font-weight:500;color:#6a6a6a;width:60px;padding:8px 0;border-radius:14px}.rail .ri.on{background:#222;color:#fff}
.main{flex:1;min-width:0;padding:20px 24px;display:flex;flex-direction:column;gap:16px}.pn{padding:20px 22px}.pt{font-size:16px;font-weight:600}.av{width:36px;height:36px;border-radius:99px;background:#fdecf0;color:#c01240;display:grid;place-items:center;font-size:12px;font-weight:700;flex:none}
.hl{border-top:1px solid #ebebeb}.big{font-weight:700;letter-spacing:-.025em;line-height:1.1}.grid{display:grid;gap:16px}
table{width:100%;border-collapse:collapse}th{text-align:left;font-weight:500;font-size:13px;color:#6a6a6a;padding:0 0 8px}td{padding:9px 0;border-top:1px solid #ebebeb}td:last-child,th:last-child{text-align:right}
.ap{display:flex;align-items:center;gap:14px;padding:12px 0;border-top:1px solid #ebebeb}.ap:first-child{border-top:0}.ic{width:40px;height:40px;border-radius:12px;background:#f2f2f2;display:grid;place-items:center;flex:none}
.sh{display:grid;gap:4px}.sh i{height:14px;border-radius:3px;background:#222}.sh i.e{background:#fff;box-shadow:inset 0 0 0 1px #c1c1c1}.bar{height:8px;border-radius:9px;background:#ebebeb;overflow:hidden}.bar i{display:block;height:100%;background:#222;border-radius:9px}`;
export const sidebar = () => `<aside class="side">${logo()}${nav.map(([i, t], k) => `<span class="ni ${k ? '' : 'on'}">${icon(i)}${t}</span>${t === 'Buying' ? buying.map((b) => `<span class="ns">${b}</span>`).join('') : ''}`).join('')}<div class="row" style="gap:10px;margin-top:auto;padding:12px 8px 0;border-top:1px solid #ebebeb"><span class="av">CT</span><span class="col"><b style="font-weight:600">City Traders</b><span class="mu" style="font-size:12px">Owner</span></span></div></aside>`;
export const rail = () => `<aside class="rail">${logo(false, false)}<span style="height:8px"></span>${nav.map(([i, t], k) => `<span class="ri ${k ? '' : 'on'}">${icon(i)}${t}</span>`).join('')}<span class="av" style="margin-top:auto">CT</span></aside>`;
export const actions = `<div class="row" style="gap:10px"><span class="btn">New sales order</span><span class="btn p">+ New purchase order</span></div>`;
export const head = (line = '3 things and 2 suggestions need you') => `<header class="card pn row sb"><div><h1 style="font-size:26px;line-height:1.2">Welcome back, Shakil</h1><p class="mu" style="margin-top:3px">${line}</p></div>${actions}</header>`;
export const stats = [
  ['Stock value', money(d.stockValue), `Sales in the last 30 days: ${money(d.salesLast30Days)}`, 'box', 0],
  ['Shops owe you', money(d.shopDue), `You owe suppliers ${money(d.supplierDue)}`, 'wallet', 0],
  ['Orders waiting', c.salesOrdersPending, `${c.outForDelivery} out for delivery`, 'bag', 1],
  ['Batches expiring soon', c.batchesExpiringSoon, `${c.batchesExpired} already expired`, 'clock', 1],
];
export const stat = ([l, v, h, , bad], size = 24) => `<div class="card pn"><p class="mu">${l}</p><p class="big tn" style="font-size:${size}px;margin:8px 0 6px;${bad ? 'color:#c50000' : ''}">${v}</p><p class="mu" style="font-size:13px">${h}</p></div>`;
export const approvals = [
  ['cart', 'Purchase orders', `${c.purchaseOrdersWaitingForApproval} waiting for approval`, 'Approve'],
  ['scan', 'Stock counts', `${c.countsToApprove} with differences to decide`, 'Decide'],
  ['truck', 'Late deliveries', `${c.lateArrivals} purchase orders are past their promised date`, 'See arrivals'],
];
export const approvalList = (btn = true) => `<div>${approvals.map(([i, k, t, a]) => `<div class="ap"><span class="ic">${icon(i)}</span><span class="col" style="flex:1;min-width:0"><b style="font-weight:600">${k}</b><span class="mu">${t}</span></span>${btn ? `<span class="btn" style="height:38px;padding:0 16px">${a}</span>` : icon('arrow', 18)}</div>`).join('')}</div>`;
export const suggestions = [
  ['Stockout risk', `${reorder.product.name} in ${reorder.warehouse.name}`, `About ${reorder.daysLeft} days left at ${reorder.averageDailySales} a day. ${reorder.supplier.name} needs ${reorder.leadTimeDays} days to deliver.`, 'Review purchase orders'],
  ['Transfer suggestion', `Move ${move.suggestedQuantity} of ${move.product.name} to ${move.toWarehouse.name}`, `Batch ${move.batch.batchNumber} sells ${move.dailySalesTo} a day in ${move.toWarehouse.name} and ${move.dailySalesFrom} a day in ${move.fromWarehouse.name}.`, 'Open transfers'],
];
export const suggestion = ([l, t, x, a], cls = 'card pn') => `<div class="${cls}"><p style="color:#c01240;font-weight:600;font-size:13px">${l}</p><p class="pt" style="margin:4px 0">${t}</p><p class="mu" style="font-size:13px">${x}</p><p class="lk" style="font-weight:600;text-decoration:underline;text-underline-offset:3px;margin-top:10px">${a}</p></div>`;
export const chart = (h = 150, { ship = accent, recv = '#222', txt = '#6a6a6a' } = {}) => {
  const max = Math.max(...d.stockFlow.flatMap((x) => [x.piecesReceived, x.piecesShipped]));
  const b = (v, col) => `<i style="width:16px;height:${Math.max(3, Math.round((v / max) * (h - 26)))}px;border-radius:4px;background:${v ? col : '#dddddd'}"></i>`;
  return `<div class="row" style="align-items:flex-end;justify-content:space-between;height:${h}px">${d.stockFlow.map((x) => `<span class="col" style="align-items:center;gap:6px;flex:1"><span class="row" style="align-items:flex-end;gap:4px">${b(x.piecesReceived, recv)}${b(x.piecesShipped, ship)}</span><span style="font-size:12px;color:${txt}">${Number(x.date.slice(-2))} Dec</span></span>`).join('')}</div>`;
};
export const legend = `<span class="row mu" style="gap:14px;font-size:13px"><span class="row" style="gap:6px"><i style="width:10px;height:10px;border-radius:3px;background:#222"></i>Received</span><span class="row" style="gap:6px"><i style="width:10px;height:10px;border-radius:3px;background:${accent}"></i>Shipped</span></span>`;
export const flow = (h) => `<div class="card pn"><div class="row sb" style="margin-bottom:14px"><span class="pt">Received and shipped</span>${legend}</div>${chart(h)}</div>`;
export const shelves = (w, cols = 12, h = 14) => `<div class="sh" style="grid-template-columns:repeat(${cols},1fr)">${Array.from({ length: w.shelvesTotal }, (_, i) => `<i class="${i < w.shelvesUsed ? '' : 'e'}" style="height:${h}px"></i>`).join('')}</div>`;
export const pct = (w) => Math.round((w.shelvesUsed / w.shelvesTotal) * 100);
export const space = () => d.warehouses.map((w) => `<div style="margin-top:16px"><p class="row sb" style="margin-bottom:7px"><b style="font-weight:600">${w.name}</b><b class="tn">${pct(w)}%</b></p><div class="bar"><i style="width:${pct(w)}%"></i></div><p class="mu" style="font-size:13px;margin-top:6px">${w.shelvesUsed} of ${w.shelvesTotal} shelves in use</p></div>`).join('');
const time = (iso) => new Date(iso).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Dhaka' });
export const moves = d.recentMovements.map((m) => ({ time: time(m.createdAt), type: labels[m.movementType] ?? m.movementType, product: m.product.name, shelf: m.shelf.code, change: m.quantityDelta, by: m.createdBy?.name ?? 'System' }));
export const moveTable = (k = 5) => `<table><tr><th>Time</th><th>Type</th><th>Product</th><th>Shelf</th><th>By</th><th>Change</th></tr>${moves.slice(0, k).map((m) => `<tr><td class="mu tn">${m.time}</td><td><span class="pill ${m.change > 0 ? 'gr' : 'ne'}">${m.type}</span></td><td style="font-weight:500">${m.product}</td><td>${m.shelf}</td><td class="mu">${m.by}</td><td class="tn" style="font-weight:600">${m.change > 0 ? '+' : ''}${m.change}</td></tr>`).join('')}</table>`;
