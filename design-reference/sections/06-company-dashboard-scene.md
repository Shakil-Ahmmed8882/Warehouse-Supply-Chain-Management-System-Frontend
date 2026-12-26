# 06 — company-dashboard-scene: variant 1 "The street"

Locked 2026-12-26. Pixel target: `reference/company-dashboard-scene-1.png` (1440×1640). Source: `source/company-dashboard-scene-variants.mjs` → variant 1.
Owner's words: "Remember this for the rest of all the screens: when I say visuals, add actual realistic visuals and polished UIs. Implement this in our project."

## Where it goes
Built 2026-12-27 in `src/modules/company/dashboard/` (`sections/CompanyBoard.tsx` composes the page), with shared drawings in `src/components/art/` and the frame in `src/modules/company/workspace-shell/`.

## Content
Live data from `GET /dashboard` and `GET /dashboard/board`. Shop awning colours come from the shop name, not from a fixed list.

## Behaviour and states
Every banner figure, fact, row and button opens its real page; nothing is approved or confirmed from the dashboard. Skeleton while loading, error with retry, an empty state in each panel. No motion.

## Responsive
Laid out by the width of the board (container queries): the banner is two by two on a phone, chart panels stack, and jobs come before the order table. The whole frame stops at 1400px and is centred.

## Acceptance
- [ ] Matches `reference/company-dashboard-scene-1.png` side by side at 1440px (spacing, sizes, colours within ±2px).
- [ ] Uses the project's tokens from `brand.md`, not new hard-coded colours where a token exists.
- [ ] Typecheck and lint pass.

<!-- exact -->
## Exact markup and CSS (from the source, translate to the project's stack)

```html
<div class="qa"><aside class="qr"><svg  width="54" height="30.025862068965516" viewBox="0 9 232 129" ><defs><clipPath id="t2c"><path d="M112-5V24C112 43 98 50 79 50S46 57 46 76V105H-5V-5z"/></clipPath><mask id="t2m" maskUnits="userSpaceOnUse" x="0" y="0" width="232" height="150"><rect width="232" height="150" fill="#fff"/><g fill="none" stroke="#000"><path d="M112-5V24C112 43 98 50 79 50S46 57 46 76V105" transform="translate(0 10)" stroke-width="9"/><path d="M-5 43.5H162M-5 76.5H162" stroke-width="5"/></g><path d="M178 50H191.5L206 72H178z" fill="#000"/><circle cx="40" cy="118" r="19"/><circle cx="194" cy="118" r="19"/></mask></defs><g mask="url(#t2m)"><g transform="translate(0 10)"><rect width="158" height="100" rx="12" fill="#fff"/><rect width="158" height="100" rx="12" clip-path="url(#t2c)" fill="#ff385c"/></g><path d="M166 38H193A14 14 0 0 1 204.5 44L223 71A15 15 0 0 1 226 80V103A8 8 0 0 1 218 111H166z" fill="#ff385c"/></g><g fill="none" stroke="#fff" stroke-width="9"><circle cx="40" cy="118" r="11"/><circle cx="194" cy="118" r="11"/></g></svg><nav><span class="on"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-house lucide-home" aria-hidden="true"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>Home</span><span class=""><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shopping-cart" aria-hidden="true"><path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18"></path><path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25"></path><circle cx="18" cy="20" r="2"></circle><circle cx="8" cy="20" r="2"></circle></svg>Buying</span><span class=""><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shopping-bag" aria-hidden="true"><path d="M16 10a4 4 0 0 1-8 0"></path><path d="M3.103 6.034h17.794"></path><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"></path></svg>Selling</span><span class=""><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-package" aria-hidden="true"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"></path><path d="M12 22V12"></path><polyline points="3.29 7 12 12 20.71 7"></polyline><path d="m7.5 4.27 9 5.15"></path></svg>Stock</span><span class=""><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-building-complex lucide-building-2" aria-hidden="true"><path d="M10 12h4"></path><path d="M10 8h4"></path><path d="M14 21v-3a2 2 0 0 0-4 0v3"></path><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"></path><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"></path></svg>Company</span></nav><b class="qav">KA</b></aside><aside class="qs"><h1>City Traders</h1><span class="on"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layout-dashboard" aria-hidden="true"><rect width="7" height="9" x="3" y="3" rx="1"></rect><rect width="7" height="5" x="14" y="3" rx="1"></rect><rect width="7" height="9" x="14" y="12" rx="1"></rect><rect width="7" height="5" x="3" y="16" rx="1"></rect></svg>Dashboard</span><span class=""><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bell" aria-hidden="true"><path d="M10.268 21a2 2 0 0 0 3.464 0"></path><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"></path></svg>Alerts<em>5</em></span><span class=""><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-rotate-ccw-clock lucide-history" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path><path d="M12 7v5l4 2"></path></svg>Activity</span><span class=""><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chart-column lucide-bar-chart-3" aria-hidden="true"><path d="M3 3v16a2 2 0 0 0 2 2h16"></path><path d="M18 17V9"></path><path d="M13 17V5"></path><path d="M8 17v-3"></path></svg>Reports</span><hr><span><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shopping-bag" aria-hidden="true"><path d="M16 10a4 4 0 0 1-8 0"></path><path d="M3.103 6.034h17.794"></path><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"></path></svg>New shop order</span><span><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-package-check" aria-hidden="true"><path d="M12 22V12"></path><path d="m16 17 2 2 4-4"></path><path d="M21 11.127V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.32-.753"></path><path d="M3.29 7 12 12l8.71-5"></path><path d="m7.5 4.27 8.997 5.148"></path></svg>Receive goods</span><span><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clipboard-list" aria-hidden="true"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"></rect><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><path d="M12 11h4"></path><path d="M12 16h4"></path><path d="M8 11h.01"></path><path d="M8 16h.01"></path></svg>Count stock</span></aside><div class="qw"><header class="qt"><div><h2>Good morning, Karim</h2><p>Sunday 27 December</p></div><span class="qib"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bell" aria-hidden="true"><path d="M10.268 21a2 2 0 0 0 3.464 0"></path><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"></path></svg><i></i></span><span class="qb"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-warehouse" aria-hidden="true"><path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11"></path><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z"></path><path d="M6 13h12"></path><path d="M6 17h12"></path></svg>Dhaka Main<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg></span><span class="qb p"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus" aria-hidden="true"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>New purchase order</span></header><main class="qm "><section class="qp" style="flex:none"><div class="qbn" style="height:292px"><svg width="1102" height="292" viewBox="0 0 1102 292" font-family="Figtree" style="position:absolute;inset:0"><rect x="0" y="192" width="56" height="70" rx="0" fill="#e8274d" /><rect x="10" y="206" width="9" height="12" rx="0" fill="#ff385c" /><rect x="28" y="206" width="9" height="12" rx="0" fill="#ff385c" /><rect x="10" y="232" width="9" height="12" rx="0" fill="#ff385c" /><rect x="28" y="232" width="9" height="12" rx="0" fill="#ff385c" /><rect x="64" y="158" width="48" height="104" rx="0" fill="#e8274d" /><rect x="74" y="172" width="9" height="12" rx="0" fill="#ff385c" /><rect x="92" y="172" width="9" height="12" rx="0" fill="#ff385c" /><rect x="74" y="198" width="9" height="12" rx="0" fill="#ff385c" /><rect x="92" y="198" width="9" height="12" rx="0" fill="#ff385c" /><rect x="74" y="224" width="9" height="12" rx="0" fill="#ff385c" /><rect x="92" y="224" width="9" height="12" rx="0" fill="#ff385c" /><rect x="118" y="206" width="48" height="56" rx="0" fill="#e8274d" /><rect x="128" y="220" width="9" height="12" rx="0" fill="#ff385c" /><rect x="146" y="220" width="9" height="12" rx="0" fill="#ff385c" /><rect x="214" y="174" width="56" height="88" rx="0" fill="#e8274d" /><rect x="224" y="188" width="9" height="12" rx="0" fill="#ff385c" /><rect x="242" y="188" width="9" height="12" rx="0" fill="#ff385c" /><rect x="224" y="214" width="9" height="12" rx="0" fill="#ff385c" /><rect x="242" y="214" width="9" height="12" rx="0" fill="#ff385c" /><rect x="262" y="142" width="48" height="120" rx="0" fill="#e8274d" /><rect x="272" y="156" width="9" height="12" rx="0" fill="#ff385c" /><rect x="290" y="156" width="9" height="12" rx="0" fill="#ff385c" /><rect x="272" y="182" width="9" height="12" rx="0" fill="#ff385c" /><rect x="290" y="182" width="9" height="12" rx="0" fill="#ff385c" /><rect x="272" y="208" width="9" height="12" rx="0" fill="#ff385c" /><rect x="290" y="208" width="9" height="12" rx="0" fill="#ff385c" /><rect x="320" y="190" width="48" height="72" rx="0" fill="#e8274d" /><rect x="330" y="204" width="9" height="12" rx="0" fill="#ff385c" /><rect x="348" y="204" width="9" height="12" rx="0" fill="#ff385c" /><rect x="330" y="230" width="9" height="12" rx="0" fill="#ff385c" /><rect x="348" y="230" width="9" height="12" rx="0" fill="#ff385c" /><rect x="408" y="166" width="56" height="96" rx="0" fill="#e8274d" /><rect x="418" y="180" width="9" height="12" rx="0" fill="#ff385c" /><rect x="436" y="180" width="9" height="12" rx="0" fill="#ff385c" /><rect x="418" y="206" width="9" height="12" rx="0" fill="#ff385c" /><rect x="436" y="206" width="9" height="12" rx="0" fill="#ff385c" /><rect x="418" y="232" width="9" height="12" rx="0" fill="#ff385c" /><rect x="436" y="232" width="9" height="12" rx="0" fill="#ff385c" /><rect x="470" y="202" width="48" height="60" rx="0" fill="#e8274d" /><rect x="480" y="216" width="9" height="12" rx="0" fill="#ff385c" /><rect x="498" y="216" width="9" height="12" rx="0" fill="#ff385c" /><rect x="556" y="150" width="48" height="112" rx="0" fill="#e8274d" /><rect x="566" y="164" width="9" height="12" rx="0" fill="#ff385c" /><rect x="584" y="164" width="9" height="12" rx="0" fill="#ff385c" /><rect x="566" y="190" width="9" height="12" rx="0" fill="#ff385c" /><rect x="584" y="190" width="9" height="12" rx="0" fill="#ff385c" /><rect x="566" y="216" width="9" height="12" rx="0" fill="#ff385c" /><rect x="584" y="216" width="9" height="12" rx="0" fill="#ff385c" /><rect x="604" y="184" width="56" height="78" rx="0" fill="#e8274d" /><rect x="614" y="198" width="9" height="12" rx="0" fill="#ff385c" /><rect x="632" y="198" width="9" height="12" rx="0" fill="#ff385c" /><rect x="614" y="224" width="9" height="12" rx="0" fill="#ff385c" /><rect x="632" y="224" width="9" height="12" rx="0" fill="#ff385c" /><rect x="690" y="162" width="48" height="100" rx="0" fill="#e8274d" /><rect x="700" y="176" width="9" height="12" rx="0" fill="#ff385c" /><rect x="718" y="176" width="9" height="12" rx="0" fill="#ff385c" /><rect x="700" y="202" width="9" height="12" rx="0" fill="#ff385c" /><rect x="718" y="202" width="9" height="12" rx="0" fill="#ff385c" /><rect x="700" y="228" width="9" height="12" rx="0" fill="#ff385c" /><rect x="718" y="228" width="9" height="12" rx="0" fill="#ff385c" /><rect x="742" y="198" width="48" height="64" rx="0" fill="#e8274d" /><rect x="752" y="212" width="9" height="12" rx="0" fill="#ff385c" /><rect x="770" y="212" width="9" height="12" rx="0" fill="#ff385c" /><rect x="820" y="146" width="56" height="116" rx="0" fill="#e8274d" /><rect x="830" y="160" width="9" height="12" rx="0" fill="#ff385c" /><rect x="848" y="160" width="9" height="12" rx="0" fill="#ff385c" /><rect x="830" y="186" width="9" height="12" rx="0" fill="#ff385c" /><rect x="848" y="186" width="9" height="12" rx="0" fill="#ff385c" /><rect x="830" y="212" width="9" height="12" rx="0" fill="#ff385c" /><rect x="848" y="212" width="9" height="12" rx="0" fill="#ff385c" /><rect x="872" y="178" width="48" height="84" rx="0" fill="#e8274d" /><rect x="882" y="192" width="9" height="12" rx="0" fill="#ff385c" /><rect x="900" y="192" width="9" height="12" rx="0" fill="#ff385c" /><rect x="882" y="218" width="9" height="12" rx="0" fill="#ff385c" /><rect x="900" y="218" width="9" height="12" rx="0" fill="#ff385c" /><rect x="958" y="158" width="48" height="104" rx="0" fill="#e8274d" /><rect x="968" y="172" width="9" height="12" rx="0" fill="#ff385c" /><rect x="986" y="172" width="9" height="12" rx="0" fill="#ff385c" /><rect x="968" y="198" width="9" height="12" rx="0" fill="#ff385c" /><rect x="986" y="198" width="9" height="12" rx="0" fill="#ff385c" /><rect x="968" y="224" width="9" height="12" rx="0" fill="#ff385c" /><rect x="986" y="224" width="9" height="12" rx="0" fill="#ff385c" /><rect x="1010" y="192" width="56" height="70" rx="0" fill="#e8274d" /><rect x="1020" y="206" width="9" height="12" rx="0" fill="#ff385c" /><rect x="1038" y="206" width="9" height="12" rx="0" fill="#ff385c" /><rect x="1020" y="232" width="9" height="12" rx="0" fill="#ff385c" /><rect x="1038" y="232" width="9" height="12" rx="0" fill="#ff385c" /><rect x="1060" y="166" width="48" height="96" rx="0" fill="#e8274d" /><rect x="1070" y="180" width="9" height="12" rx="0" fill="#ff385c" /><rect x="1088" y="180" width="9" height="12" rx="0" fill="#ff385c" /><rect x="1070" y="206" width="9" height="12" rx="0" fill="#ff385c" /><rect x="1088" y="206" width="9" height="12" rx="0" fill="#ff385c" /><rect x="1070" y="232" width="9" height="12" rx="0" fill="#ff385c" /><rect x="1088" y="232" width="9" height="12" rx="0" fill="#ff385c" /><rect x="0" y="262" width="1102" height="30" rx="0" fill="#222" /><path d="M-16 277H1102" stroke="#fff" stroke-width="3" stroke-dasharray="28 28"/><g transform="translate(20 149.24444444444444) scale(0.9555555555555556)"><path d="M0 118V42L90 0l90 42v76z" fill="#222"/><text x="90" y="38" fill="#fff" font-size="14" font-weight="700" text-anchor="middle">Dhaka Main</text><rect x="24" y="50" width="132" height="68" rx="0" fill="#fff" /><rect x="24" y="81" width="132" height="4" rx="0" fill="#222" /><svg x="31" y="53" width="28" height="28" viewBox="0 0 48 48" fill="#2f8a53">
      <path d="M14 6h20l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5H16a5 5 0 0 1-5-5C10 25 11 17 16 11z" />
      <path
        d="M34 6l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5h-4c4-10 4-24 0-33l1-5z"
        fill="#222"
        opacity=".13"
      />
      <rect
        x="14.5"
        y="10"
        width="19"
        height="2.4"
        rx="1.2"
        fill="#fff"
        opacity=".75"
      />
      <rect x="15.5" y="21" width="17" height="14" rx="2" fill="#fff" opacity=".92" />
      <rect x="18.5" y="24.5" width="11" height="2.2" rx="1" />
      <rect x="18.5" y="29" width="7" height="1.9" rx=".9" opacity=".6" />
    </svg><svg x="62" y="53" width="28" height="28" viewBox="0 0 48 48" fill="#2f8a53">
      <path d="M14 6h20l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5H16a5 5 0 0 1-5-5C10 25 11 17 16 11z" />
      <path
        d="M34 6l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5h-4c4-10 4-24 0-33l1-5z"
        fill="#222"
        opacity=".13"
      />
      <rect
        x="14.5"
        y="10"
        width="19"
        height="2.4"
        rx="1.2"
        fill="#fff"
        opacity=".75"
      />
      <rect x="15.5" y="21" width="17" height="14" rx="2" fill="#fff" opacity=".92" />
      <rect x="18.5" y="24.5" width="11" height="2.2" rx="1" />
      <rect x="18.5" y="29" width="7" height="1.9" rx=".9" opacity=".6" />
    </svg><svg x="93" y="53" width="28" height="28" viewBox="0 0 48 48" fill="#d6457a">
      <path d="M12 7l2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2-1 9 1 22 0 5-2 2-2-2-2 2-2-2-2 2-2-2-2 2-2-2-2 2-2-2-2 2-2-2 0-5 1-22z" />
      <path
        d="M31 7l1-2 2 2 2 0-1 9 1 22v5l-2 2-2-2-1 1c1-12 1-25 0-37z"
        fill="#222"
        opacity=".12"
      />
      <ellipse cx="24" cy="25" rx="8.5" ry="8" fill="#fff" opacity=".92" />
      <rect x="19" y="22" width="10" height="2.2" rx="1" />
      <rect x="20.5" y="26.5" width="7" height="1.8" rx=".9" opacity=".6" />
    </svg><svg x="124" y="53" width="28" height="28" viewBox="0 0 48 48" fill="#d6457a">
      <path d="M12 7l2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2-1 9 1 22 0 5-2 2-2-2-2 2-2-2-2 2-2-2-2 2-2-2-2 2-2-2-2 2-2-2 0-5 1-22z" />
      <path
        d="M31 7l1-2 2 2 2 0-1 9 1 22v5l-2 2-2-2-1 1c1-12 1-25 0-37z"
        fill="#222"
        opacity=".12"
      />
      <ellipse cx="24" cy="25" rx="8.5" ry="8" fill="#fff" opacity=".92" />
      <rect x="19" y="22" width="10" height="2.2" rx="1" />
      <rect x="20.5" y="26.5" width="7" height="1.8" rx=".9" opacity=".6" />
    </svg><svg x="30" y="87" width="30" height="30" viewBox="0 0 48 48" fill="#e8640c">
      <path
        d="M28 13l3-8 5-3"
        fill="none"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke="#929292"
      />
      <path d="M14 12h20v30a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2z" />
      <path d="M27 12h7v30a2 2 0 0 1-2 2h-5z" fill="#222" opacity=".14" />
      <rect x="14" y="10" width="20" height="4" rx="1" />
      <rect x="14" y="20" width="20" height="13" fill="#fff" opacity=".92" />
      <circle cx="21" cy="26.5" r="3.6" />
      <rect x="26.5" y="24.5" width="5" height="1.7" rx=".8" />
      <rect x="26.5" y="27.6" width="3.4" height="1.5" rx=".7" opacity=".6" />
    </svg><svg x="61" y="87" width="30" height="30" viewBox="0 0 48 48" fill="#e8640c">
      <path
        d="M28 13l3-8 5-3"
        fill="none"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke="#929292"
      />
      <path d="M14 12h20v30a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2z" />
      <path d="M27 12h7v30a2 2 0 0 1-2 2h-5z" fill="#222" opacity=".14" />
      <rect x="14" y="10" width="20" height="4" rx="1" />
      <rect x="14" y="20" width="20" height="13" fill="#fff" opacity=".92" />
      <circle cx="21" cy="26.5" r="3.6" />
      <rect x="26.5" y="24.5" width="5" height="1.7" rx=".8" />
      <rect x="26.5" y="27.6" width="3.4" height="1.5" rx=".7" opacity=".6" />
    </svg><svg x="92" y="87" width="30" height="30" viewBox="0 0 48 48" fill="#2b8fc0">
      <rect x="20" y="3" width="8" height="5" rx="1.5" fill="#3f3f3f" />
      <path d="M21 8h6v4c0 2 5 3 5 8v21a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3V20c0-5 5-6 5-8z" />
      <path d="M27 8v4c0 2 5 3 5 8v21a3 3 0 0 1-3 3h-2z" fill="#222" opacity=".13" />
      <rect x="16" y="24" width="16" height="12" fill="#fff" opacity=".92" />
      <rect x="19" y="27" width="10" height="2" rx="1" />
      <rect x="19" y="31" width="6" height="1.7" rx=".8" opacity=".6" />
    </svg><svg x="123" y="87" width="30" height="30" viewBox="0 0 48 48" fill="#2b8fc0">
      <rect x="20" y="3" width="8" height="5" rx="1.5" fill="#3f3f3f" />
      <path d="M21 8h6v4c0 2 5 3 5 8v21a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3V20c0-5 5-6 5-8z" />
      <path d="M27 8v4c0 2 5 3 5 8v21a3 3 0 0 1-3 3h-2z" fill="#222" opacity=".13" />
      <rect x="16" y="24" width="16" height="12" fill="#fff" opacity=".92" />
      <rect x="19" y="27" width="10" height="2" rx="1" />
      <rect x="19" y="31" width="6" height="1.7" rx=".8" opacity=".6" />
    </svg></g><svg x="295.5" y="167.56993103448275" width="176" height="97.86206896551724" viewBox="0 9 232 129" ><defs><clipPath id="t11c"><path d="M112-5V24C112 43 98 50 79 50S46 57 46 76V105H-5V-5z"/></clipPath><mask id="t11m" maskUnits="userSpaceOnUse" x="0" y="0" width="232" height="150"><rect width="232" height="150" fill="#fff"/><g fill="none" stroke="#000"><path d="M112-5V24C112 43 98 50 79 50S46 57 46 76V105" transform="translate(0 10)" stroke-width="9"/><path d="M-5 43.5H162M-5 76.5H162" stroke-width="5"/></g><path d="M178 50H191.5L206 72H178z" fill="#000"/><circle cx="40" cy="118" r="19"/><circle cx="194" cy="118" r="19"/></mask></defs><g mask="url(#t11m)"><g transform="translate(0 10)"><rect width="158" height="100" rx="12" fill="#222"/><rect width="158" height="100" rx="12" clip-path="url(#t11c)" fill="#fff"/></g><path d="M166 38H193A14 14 0 0 1 204.5 44L223 71A15 15 0 0 1 226 80V103A8 8 0 0 1 218 111H166z" fill="#fff"/></g><g fill="none" stroke="#222" stroke-width="9"><circle cx="40" cy="118" r="11"/><circle cx="194" cy="118" r="11"/></g></svg><g transform="translate(571 158) scale(1)"><g><rect x="8" y="24" width="134" height="80" rx="0" fill="#222" /><rect x="18" y="50" width="78" height="42" rx="0" fill="#fff" /><rect x="104" y="50" width="28" height="54" rx="0" fill="#fff" /><svg x="22" y="58" width="30" height="30" viewBox="0 0 48 48" fill="#2f8a53">
      <path d="M14 6h20l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5H16a5 5 0 0 1-5-5C10 25 11 17 16 11z" />
      <path
        d="M34 6l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5h-4c4-10 4-24 0-33l1-5z"
        fill="#222"
        opacity=".13"
      />
      <rect
        x="14.5"
        y="10"
        width="19"
        height="2.4"
        rx="1.2"
        fill="#fff"
        opacity=".75"
      />
      <rect x="15.5" y="21" width="17" height="14" rx="2" fill="#fff" opacity=".92" />
      <rect x="18.5" y="24.5" width="11" height="2.2" rx="1" />
      <rect x="18.5" y="29" width="7" height="1.9" rx=".9" opacity=".6" />
    </svg><svg x="46" y="58" width="30" height="30" viewBox="0 0 48 48" fill="#d6457a">
      <path d="M12 7l2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2-1 9 1 22 0 5-2 2-2-2-2 2-2-2-2 2-2-2-2 2-2-2-2 2-2-2-2 2-2-2 0-5 1-22z" />
      <path
        d="M31 7l1-2 2 2 2 0-1 9 1 22v5l-2 2-2-2-1 1c1-12 1-25 0-37z"
        fill="#222"
        opacity=".12"
      />
      <ellipse cx="24" cy="25" rx="8.5" ry="8" fill="#fff" opacity=".92" />
      <rect x="19" y="22" width="10" height="2.2" rx="1" />
      <rect x="20.5" y="26.5" width="7" height="1.8" rx=".9" opacity=".6" />
    </svg><svg x="70" y="58" width="30" height="30" viewBox="0 0 48 48" fill="#2b8fc0">
      <rect x="20" y="3" width="8" height="5" rx="1.5" fill="#3f3f3f" />
      <path d="M21 8h6v4c0 2 5 3 5 8v21a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3V20c0-5 5-6 5-8z" />
      <path d="M27 8v4c0 2 5 3 5 8v21a3 3 0 0 1-3 3h-2z" fill="#222" opacity=".13" />
      <rect x="16" y="24" width="16" height="12" fill="#fff" opacity=".92" />
      <rect x="19" y="27" width="10" height="2" rx="1" />
      <rect x="19" y="31" width="6" height="1.7" rx=".8" opacity=".6" />
    </svg><path d="M6 0H30V0L30 26v8a15 10 0 0 1-30 0v-8z" fill="#fff"/><path d="M30 0H60V0L60 26v8a15 10 0 0 1-30 0v-8z" fill="#fff"/><path d="M60 0H90V0L90 26v8a15 10 0 0 1-30 0v-8z" fill="#fff"/><path d="M90 0H120V0L120 26v8a15 10 0 0 1-30 0v-8z" fill="#fff"/><path d="M120 0H144V0L150 26v8a15 10 0 0 1-30 0v-8z" fill="#fff"/></g></g><svg x="846.5" y="167.56993103448275" width="176" height="97.86206896551724" viewBox="0 9 232 129" ><defs><clipPath id="t12c"><path d="M112-5V24C112 43 98 50 79 50S46 57 46 76V105H-5V-5z"/></clipPath><mask id="t12m" maskUnits="userSpaceOnUse" x="0" y="0" width="232" height="150"><rect width="232" height="150" fill="#fff"/><g fill="none" stroke="#000"><path d="M112-5V24C112 43 98 50 79 50S46 57 46 76V105" transform="translate(0 10)" stroke-width="9"/><path d="M-5 43.5H162M-5 76.5H162" stroke-width="5"/></g><path d="M178 50H191.5L206 72H178z" fill="#000"/><circle cx="40" cy="118" r="19"/><circle cx="194" cy="118" r="19"/></mask></defs><g mask="url(#t12m)"><g transform="translate(0 10)"><rect width="158" height="100" rx="12" fill="#fff"/><rect width="158" height="100" rx="12" clip-path="url(#t12c)" fill="#222"/></g><path d="M166 38H193A14 14 0 0 1 204.5 44L223 71A15 15 0 0 1 226 80V103A8 8 0 0 1 218 111H166z" fill="#222"/></g><g fill="none" stroke="#222" stroke-width="9"><circle cx="40" cy="118" r="11"/><circle cx="194" cy="118" r="11"/></g></svg><g transform="translate(222 262) scale(1.1)"><rect x="-2.5" y="-30" width="5" height="30" rx="0" fill="#222" /><circle cy="-42" r="19" fill="#fff"/></g><g transform="translate(500 262) scale(0.9)"><rect x="-2.5" y="-30" width="5" height="30" rx="0" fill="#222" /><circle cy="-42" r="19" fill="#fff"/></g><g transform="translate(762 262) scale(1.1)"><rect x="-2.5" y="-30" width="5" height="30" rx="0" fill="#222" /><circle cy="-42" r="19" fill="#fff"/></g><g transform="translate(1050 262) scale(0.9)"><rect x="-2.5" y="-30" width="5" height="30" rx="0" fill="#222" /><circle cy="-42" r="19" fill="#fff"/></g></svg><div class="my "><div><p>Stock you own</p><b><span class="cur">BDT</span> 84,884</b></div><div><p>You owe suppliers</p><b><span class="cur">BDT</span> 92,932</b></div><div><p>Shops owe you</p><b><span class="cur">BDT</span> 4,360</b></div><div><p>Sold in 30 days</p><b><span class="cur">BDT</span> 8,280</b></div></div></div><section class="nd"><div><span class="pc" style="background:#fff0f3"><svg width="44" height="44" viewBox="0 0 56 56" font-family="Figtree"><rect x="9" y="8" width="38" height="46" rx="6" fill="#222" /><rect x="14" y="14" width="28" height="35" rx="2" fill="#fff" /><rect x="19" y="3" width="18" height="10" rx="4" fill="#ff385c" /><path d="M20 31l6 6 11-12" fill="none" stroke="#ff385c" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></svg></span><div><p>To approve</p><b>1 order</b><p>Meghna Home Care</p></div></div><div><span class="pc" style="background:#fff0f3"><svg width="44" height="44" viewBox="0 0 56 56" font-family="Figtree"><path d="M9 18h38l3 31a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5z" fill="#ff385c"/><path d="M19 25v-9a9 9 0 0 1 18 0v9" fill="none" stroke="#222" stroke-width="4.500" stroke-linecap="round"/></svg></span><div><p>To confirm</p><b>2 orders</b><p>BDT 2,940</p></div></div><div><span class="pc" style="background:#fff0f3"><span style="display:flex;margin:0 -4px"><svg width="34" height="34" viewBox="0 0 48 48" fill="#f59e0b">
      <path d="M14 6h20l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5H16a5 5 0 0 1-5-5C10 25 11 17 16 11z" />
      <path
        d="M34 6l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5h-4c4-10 4-24 0-33l1-5z"
        fill="#222"
        opacity=".13"
      />
      <rect
        x="14.5"
        y="10"
        width="19"
        height="2.4"
        rx="1.2"
        fill="#fff"
        opacity=".75"
      />
      <rect x="15.5" y="21" width="17" height="14" rx="2" fill="#fff" opacity=".92" />
      <rect x="18.5" y="24.5" width="11" height="2.2" rx="1" />
      <rect x="18.5" y="29" width="7" height="1.9" rx=".9" opacity=".6" />
    </svg><span style="margin-left:-8px;margin-top:4px"><svg width="32" height="32" viewBox="0 0 48 48" fill="#a8672b">
      <rect x="5" y="15" width="38" height="20" rx="4" />
      <path d="M5 29h38v2a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" fill="#222" opacity=".13" />
      <rect x="12" y="19" width="24" height="11" rx="5.5" fill="#fff" opacity=".92" />
      <rect x="17" y="22" width="14" height="2" rx="1" />
      <rect x="20" y="25.5" width="8" height="1.7" rx=".8" opacity=".6" />
    </svg></span></span></span><div><p>Running low</p><b>2 products</b><p>Dish soap, Wheat flour</p></div></div><div><span class="pc" style="background:#fff0f3"><svg width="44" height="44" viewBox="0 0 56 56" font-family="Figtree"><rect x="5" y="7" width="46" height="45" rx="7" fill="#fff" /><path d="M5 21V14a7 7 0 0 1 7-7h32a7 7 0 0 1 7 7v7z" fill="#222"/><rect x="15" y="2" width="5" height="10" rx="2" fill="#ff385c" /><rect x="36" y="2" width="5" height="10" rx="2" fill="#ff385c" /><text x="28" y="44" fill="#222" font-size="22" font-weight="800" text-anchor="middle">20</text></svg></span><div><p>Use soon</p><b>3 batches</b><p>First on 20 Jan</p></div></div></section></section><div class="q3"><section class="qp" style=""><header class="qh"><h3>Stock by product</h3></header><div class="qbs"><div class=""><span class="ti" style="width:40px;height:40px;background:#e9f6ed"><svg width="28" height="28" viewBox="0 0 48 48" fill="#2f8a53">
      <path d="M14 6h20l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5H16a5 5 0 0 1-5-5C10 25 11 17 16 11z" />
      <path
        d="M34 6l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5h-4c4-10 4-24 0-33l1-5z"
        fill="#222"
        opacity=".13"
      />
      <rect
        x="14.5"
        y="10"
        width="19"
        height="2.4"
        rx="1.2"
        fill="#fff"
        opacity=".75"
      />
      <rect x="15.5" y="21" width="17" height="14" rx="2" fill="#fff" opacity=".92" />
      <rect x="18.5" y="24.5" width="11" height="2.2" rx="1" />
      <rect x="18.5" y="29" width="7" height="1.9" rx=".9" opacity=".6" />
    </svg></span><div><p>Miniket rice 5 kg<b>50,320</b></p><i style="width:100%"></i></div></div><div class="hot"><span class="ti" style="width:40px;height:40px;background:#fff3dc"><svg width="28" height="28" viewBox="0 0 48 48" fill="#f59e0b">
      <path d="M14 6h20l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5H16a5 5 0 0 1-5-5C10 25 11 17 16 11z" />
      <path
        d="M34 6l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5h-4c4-10 4-24 0-33l1-5z"
        fill="#222"
        opacity=".13"
      />
      <rect
        x="14.5"
        y="10"
        width="19"
        height="2.4"
        rx="1.2"
        fill="#fff"
        opacity=".75"
      />
      <rect x="15.5" y="21" width="17" height="14" rx="2" fill="#fff" opacity=".92" />
      <rect x="18.5" y="24.5" width="11" height="2.2" rx="1" />
      <rect x="18.5" y="29" width="7" height="1.9" rx=".9" opacity=".6" />
    </svg></span><div><p>Wheat flour 2 kg<b>13,800</b></p><i style="width:27.42448330683625%"></i></div></div><div class=""><span class="ti" style="width:40px;height:40px;background:#fde9ef"><svg width="28" height="28" viewBox="0 0 48 48" fill="#d6457a">
      <path d="M12 7l2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2-1 9 1 22 0 5-2 2-2-2-2 2-2-2-2 2-2-2-2 2-2-2-2 2-2-2-2 2-2-2 0-5 1-22z" />
      <path
        d="M31 7l1-2 2 2 2 0-1 9 1 22v5l-2 2-2-2-1 1c1-12 1-25 0-37z"
        fill="#222"
        opacity=".12"
      />
      <ellipse cx="24" cy="25" rx="8.5" ry="8" fill="#fff" opacity=".92" />
      <rect x="19" y="22" width="10" height="2.2" rx="1" />
      <rect x="20.5" y="26.5" width="7" height="1.8" rx=".9" opacity=".6" />
    </svg></span><div><p>Butter biscuit 200 g<b>8,320</b></p><i style="width:16.534181240063592%"></i></div></div><div class=""><span class="ti" style="width:40px;height:40px;background:#ffecdd"><svg width="28" height="28" viewBox="0 0 48 48" fill="#e8640c">
      <path
        d="M28 13l3-8 5-3"
        fill="none"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke="#929292"
      />
      <path d="M14 12h20v30a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2z" />
      <path d="M27 12h7v30a2 2 0 0 1-2 2h-5z" fill="#222" opacity=".14" />
      <rect x="14" y="10" width="20" height="4" rx="1" />
      <rect x="14" y="20" width="20" height="13" fill="#fff" opacity=".92" />
      <circle cx="21" cy="26.5" r="3.6" />
      <rect x="26.5" y="24.5" width="5" height="1.7" rx=".8" />
      <rect x="26.5" y="27.6" width="3.4" height="1.5" rx=".7" opacity=".6" />
    </svg></span><div><p>Mango juice 250 ml<b>6,372</b></p><i style="width:12.662957074721781%"></i></div></div><div class=""><span class="ti" style="width:40px;height:40px;background:#e6f5fc"><svg width="28" height="28" viewBox="0 0 48 48" fill="#2b8fc0">
      <rect x="20" y="3" width="8" height="5" rx="1.5" fill="#3f3f3f" />
      <path d="M21 8h6v4c0 2 5 3 5 8v21a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3V20c0-5 5-6 5-8z" />
      <path d="M27 8v4c0 2 5 3 5 8v21a3 3 0 0 1-3 3h-2z" fill="#222" opacity=".13" />
      <rect x="16" y="24" width="16" height="12" fill="#fff" opacity=".92" />
      <rect x="19" y="27" width="10" height="2" rx="1" />
      <rect x="19" y="31" width="6" height="1.7" rx=".8" opacity=".6" />
    </svg></span><div><p>Mineral water 500 ml<b>6,072</b></p><i style="width:12.066772655007949%"></i></div></div><div class="hot"><span class="ti" style="width:40px;height:40px;background:#f7ede3"><svg width="28" height="28" viewBox="0 0 48 48" fill="#a8672b">
      <rect x="5" y="15" width="38" height="20" rx="4" />
      <path d="M5 29h38v2a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" fill="#222" opacity=".13" />
      <rect x="12" y="19" width="24" height="11" rx="5.5" fill="#fff" opacity=".92" />
      <rect x="17" y="22" width="14" height="2" rx="1" />
      <rect x="20" y="25.5" width="8" height="1.7" rx=".8" opacity=".6" />
    </svg></span><div><p>Dish soap 500 ml<b>None left</b></p><i class="no"></i></div></div></div><footer class="qk"><span><i></i>Enough</span><span class="hot"><i></i>Running low</span><span class="qft"><b><span class="cur">BDT</span> 84,884</b></span></footer></section><section class="qp" style=""><header class="qh"><h3>Ordered from suppliers</h3></header><div class="qcs"><div><b>91,000</b><i style="height:150px"></i><span><u><svg width="28" height="28" viewBox="0 0 48 48" fill="#2f8a53">
      <path d="M14 6h20l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5H16a5 5 0 0 1-5-5C10 25 11 17 16 11z" />
      <path
        d="M34 6l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5h-4c4-10 4-24 0-33l1-5z"
        fill="#222"
        opacity=".13"
      />
      <rect
        x="14.5"
        y="10"
        width="19"
        height="2.4"
        rx="1.2"
        fill="#fff"
        opacity=".75"
      />
      <rect x="15.5" y="21" width="17" height="14" rx="2" fill="#fff" opacity=".92" />
      <rect x="18.5" y="24.5" width="11" height="2.2" rx="1" />
      <rect x="18.5" y="29" width="7" height="1.9" rx=".9" opacity=".6" />
    </svg><svg width="28" height="28" viewBox="0 0 48 48" fill="#f59e0b">
      <path d="M14 6h20l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5H16a5 5 0 0 1-5-5C10 25 11 17 16 11z" />
      <path
        d="M34 6l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5h-4c4-10 4-24 0-33l1-5z"
        fill="#222"
        opacity=".13"
      />
      <rect
        x="14.5"
        y="10"
        width="19"
        height="2.4"
        rx="1.2"
        fill="#fff"
        opacity=".75"
      />
      <rect x="15.5" y="21" width="17" height="14" rx="2" fill="#fff" opacity=".92" />
      <rect x="18.5" y="24.5" width="11" height="2.2" rx="1" />
      <rect x="18.5" y="29" width="7" height="1.9" rx=".9" opacity=".6" />
    </svg></u>Golden Grain Mills</span></div><div><b>84,000</b><i class="hot" style="height:138px"></i><span><u><svg width="28" height="28" viewBox="0 0 48 48" fill="#a8672b">
      <rect x="5" y="15" width="38" height="20" rx="4" />
      <path d="M5 29h38v2a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" fill="#222" opacity=".13" />
      <rect x="12" y="19" width="24" height="11" rx="5.5" fill="#fff" opacity=".92" />
      <rect x="17" y="22" width="14" height="2" rx="1" />
      <rect x="20" y="25.5" width="8" height="1.7" rx=".8" opacity=".6" />
    </svg></u>Meghna Home Care</span></div><div><b>40,840</b><i style="height:67px"></i><span><u><svg width="28" height="28" viewBox="0 0 48 48" fill="#2b8fc0">
      <rect x="20" y="3" width="8" height="5" rx="1.5" fill="#3f3f3f" />
      <path d="M21 8h6v4c0 2 5 3 5 8v21a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3V20c0-5 5-6 5-8z" />
      <path d="M27 8v4c0 2 5 3 5 8v21a3 3 0 0 1-3 3h-2z" fill="#222" opacity=".13" />
      <rect x="16" y="24" width="16" height="12" fill="#fff" opacity=".92" />
      <rect x="19" y="27" width="10" height="2" rx="1" />
      <rect x="19" y="31" width="6" height="1.7" rx=".8" opacity=".6" />
    </svg><svg width="28" height="28" viewBox="0 0 48 48" fill="#d6457a">
      <path d="M12 7l2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2-1 9 1 22 0 5-2 2-2-2-2 2-2-2-2 2-2-2-2 2-2-2-2 2-2-2-2 2-2-2 0-5 1-22z" />
      <path
        d="M31 7l1-2 2 2 2 0-1 9 1 22v5l-2 2-2-2-1 1c1-12 1-25 0-37z"
        fill="#222"
        opacity=".12"
      />
      <ellipse cx="24" cy="25" rx="8.5" ry="8" fill="#fff" opacity=".92" />
      <rect x="19" y="22" width="10" height="2.2" rx="1" />
      <rect x="20.5" y="26.5" width="7" height="1.8" rx=".9" opacity=".6" />
    </svg><svg width="28" height="28" viewBox="0 0 48 48" fill="#e8640c">
      <path
        d="M28 13l3-8 5-3"
        fill="none"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke="#929292"
      />
      <path d="M14 12h20v30a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2z" />
      <path d="M27 12h7v30a2 2 0 0 1-2 2h-5z" fill="#222" opacity=".14" />
      <rect x="14" y="10" width="20" height="4" rx="1" />
      <rect x="14" y="20" width="20" height="13" fill="#fff" opacity=".92" />
      <circle cx="21" cy="26.5" r="3.6" />
      <rect x="26.5" y="24.5" width="5" height="1.7" rx=".8" />
      <rect x="26.5" y="27.6" width="3.4" height="1.5" rx=".7" opacity=".6" />
    </svg></u>Fresh Foods</span></div></div><footer class="qk"><span><i></i>Approved</span><span class="hot"><i></i>Waiting for you</span><span class="qft"><b><span class="cur">BDT</span> 215,840</b></span></footer></section><section class="qp" style=""><header class="qh"><h3>Ordered by shops</h3></header><div class="qcs"><div><b>8,060</b><i style="height:150px"></i><span><u><svg width="40" height="27.733333333333334" viewBox="0 0 150 104"><g transform="translate(0 0) scale(1)"><g><rect x="8" y="24" width="134" height="80" rx="0" fill="#222" /><rect x="18" y="50" width="78" height="42" rx="0" fill="#fff" /><rect x="104" y="50" width="28" height="54" rx="0" fill="#fff" /><path d="M6 0H30V0L30 26v8a15 10 0 0 1-30 0v-8z" fill="#f59e0b"/><path d="M30 0H60V0L60 26v8a15 10 0 0 1-30 0v-8z" fill="#fff"/><path d="M60 0H90V0L90 26v8a15 10 0 0 1-30 0v-8z" fill="#f59e0b"/><path d="M90 0H120V0L120 26v8a15 10 0 0 1-30 0v-8z" fill="#fff"/><path d="M120 0H144V0L150 26v8a15 10 0 0 1-30 0v-8z" fill="#f59e0b"/></g></g></svg></u>Rupali Traders</span></div><div><b>5,580</b><i class="hot" style="height:44px"></i><i style="height:60px"></i><span><u><svg width="40" height="27.733333333333334" viewBox="0 0 150 104"><g transform="translate(0 0) scale(1)"><g><rect x="8" y="24" width="134" height="80" rx="0" fill="#222" /><rect x="18" y="50" width="78" height="42" rx="0" fill="#fff" /><rect x="104" y="50" width="28" height="54" rx="0" fill="#fff" /><path d="M6 0H30V0L30 26v8a15 10 0 0 1-30 0v-8z" fill="#2f8a53"/><path d="M30 0H60V0L60 26v8a15 10 0 0 1-30 0v-8z" fill="#fff"/><path d="M60 0H90V0L90 26v8a15 10 0 0 1-30 0v-8z" fill="#2f8a53"/><path d="M90 0H120V0L120 26v8a15 10 0 0 1-30 0v-8z" fill="#fff"/><path d="M120 0H144V0L150 26v8a15 10 0 0 1-30 0v-8z" fill="#2f8a53"/></g></g></svg></u>Green Corner</span></div><div><b>5,280</b><i style="height:98px"></i><span><u><svg width="40" height="27.733333333333334" viewBox="0 0 150 104"><g transform="translate(0 0) scale(1)"><g><rect x="8" y="24" width="134" height="80" rx="0" fill="#222" /><rect x="18" y="50" width="78" height="42" rx="0" fill="#fff" /><rect x="104" y="50" width="28" height="54" rx="0" fill="#fff" /><path d="M6 0H30V0L30 26v8a15 10 0 0 1-30 0v-8z" fill="#2b8fc0"/><path d="M30 0H60V0L60 26v8a15 10 0 0 1-30 0v-8z" fill="#fff"/><path d="M60 0H90V0L90 26v8a15 10 0 0 1-30 0v-8z" fill="#2b8fc0"/><path d="M90 0H120V0L120 26v8a15 10 0 0 1-30 0v-8z" fill="#fff"/><path d="M120 0H144V0L150 26v8a15 10 0 0 1-30 0v-8z" fill="#2b8fc0"/></g></g></svg></u>New Madina</span></div><div><b>3,960</b><i class="hot" style="height:11px"></i><i style="height:63px"></i><span><u><svg width="40" height="27.733333333333334" viewBox="0 0 150 104"><g transform="translate(0 0) scale(1)"><g><rect x="8" y="24" width="134" height="80" rx="0" fill="#222" /><rect x="18" y="50" width="78" height="42" rx="0" fill="#fff" /><rect x="104" y="50" width="28" height="54" rx="0" fill="#fff" /><path d="M6 0H30V0L30 26v8a15 10 0 0 1-30 0v-8z" fill="#7a4fb5"/><path d="M30 0H60V0L60 26v8a15 10 0 0 1-30 0v-8z" fill="#fff"/><path d="M60 0H90V0L90 26v8a15 10 0 0 1-30 0v-8z" fill="#7a4fb5"/><path d="M90 0H120V0L120 26v8a15 10 0 0 1-30 0v-8z" fill="#fff"/><path d="M120 0H144V0L150 26v8a15 10 0 0 1-30 0v-8z" fill="#7a4fb5"/></g></g></svg></u>Bhai Bhai</span></div></div><footer class="qk"><span><i></i>Confirmed</span><span class="hot"><i></i>Waiting for you</span><span class="qft"><b><span class="cur">BDT</span> 22,880</b></span></footer></section></div><div class="q21" style="flex:1;min-height:0"><section class="qp" style=""><header class="qh"><h3>Shop orders<em class="calm">7</em></h3><span class="qa2">See all</span></header><table class="qtb"><thead><tr><th>Shop</th><th>Products</th><th class="r">Pieces</th><th class="r">Amount</th><th>Progress</th></tr></thead><tbody><tr><td><span class="sh"><svg width="46" height="31.893333333333334" viewBox="0 0 150 104"><g transform="translate(0 0) scale(1)"><g><rect x="8" y="24" width="134" height="80" rx="0" fill="#222" /><rect x="18" y="50" width="78" height="42" rx="0" fill="#fff" /><rect x="104" y="50" width="28" height="54" rx="0" fill="#fff" /><path d="M6 0H30V0L30 26v8a15 10 0 0 1-30 0v-8z" fill="#2f8a53"/><path d="M30 0H60V0L60 26v8a15 10 0 0 1-30 0v-8z" fill="#fff"/><path d="M60 0H90V0L90 26v8a15 10 0 0 1-30 0v-8z" fill="#2f8a53"/><path d="M90 0H120V0L120 26v8a15 10 0 0 1-30 0v-8z" fill="#fff"/><path d="M120 0H144V0L150 26v8a15 10 0 0 1-30 0v-8z" fill="#2f8a53"/></g></g></svg><span><b>Green Corner Shop</b><small>SO-9, Dhanmondi</small></span></span></td><td><span class="ts"><span class="ti" style="width:38px;height:38px;background:#e9f6ed"><svg width="26.599999999999998" height="26.599999999999998" viewBox="0 0 48 48" fill="#2f8a53">
      <path d="M14 6h20l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5H16a5 5 0 0 1-5-5C10 25 11 17 16 11z" />
      <path
        d="M34 6l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5h-4c4-10 4-24 0-33l1-5z"
        fill="#222"
        opacity=".13"
      />
      <rect
        x="14.5"
        y="10"
        width="19"
        height="2.4"
        rx="1.2"
        fill="#fff"
        opacity=".75"
      />
      <rect x="15.5" y="21" width="17" height="14" rx="2" fill="#fff" opacity=".92" />
      <rect x="18.5" y="24.5" width="11" height="2.2" rx="1" />
      <rect x="18.5" y="29" width="7" height="1.9" rx=".9" opacity=".6" />
    </svg></span></span></td><td class="r">6</td><td class="r"><b>2,340</b></td><td><span class="qst hot">To confirm<span><i class="on"></i><i class=""></i><i class=""></i><i class=""></i><i class=""></i></span></span></td></tr><tr><td><span class="sh"><svg width="46" height="31.893333333333334" viewBox="0 0 150 104"><g transform="translate(0 0) scale(1)"><g><rect x="8" y="24" width="134" height="80" rx="0" fill="#222" /><rect x="18" y="50" width="78" height="42" rx="0" fill="#fff" /><rect x="104" y="50" width="28" height="54" rx="0" fill="#fff" /><path d="M6 0H30V0L30 26v8a15 10 0 0 1-30 0v-8z" fill="#7a4fb5"/><path d="M30 0H60V0L60 26v8a15 10 0 0 1-30 0v-8z" fill="#fff"/><path d="M60 0H90V0L90 26v8a15 10 0 0 1-30 0v-8z" fill="#7a4fb5"/><path d="M90 0H120V0L120 26v8a15 10 0 0 1-30 0v-8z" fill="#fff"/><path d="M120 0H144V0L150 26v8a15 10 0 0 1-30 0v-8z" fill="#7a4fb5"/></g></g></svg><span><b>Bhai Bhai Store</b><small>SO-8, Mirpur</small></span></span></td><td><span class="ts"><span class="ti" style="width:38px;height:38px;background:#ffecdd"><svg width="26.599999999999998" height="26.599999999999998" viewBox="0 0 48 48" fill="#e8640c">
      <path
        d="M28 13l3-8 5-3"
        fill="none"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke="#929292"
      />
      <path d="M14 12h20v30a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2z" />
      <path d="M27 12h7v30a2 2 0 0 1-2 2h-5z" fill="#222" opacity=".14" />
      <rect x="14" y="10" width="20" height="4" rx="1" />
      <rect x="14" y="20" width="20" height="13" fill="#fff" opacity=".92" />
      <circle cx="21" cy="26.5" r="3.6" />
      <rect x="26.5" y="24.5" width="5" height="1.7" rx=".8" />
      <rect x="26.5" y="27.6" width="3.4" height="1.5" rx=".7" opacity=".6" />
    </svg></span></span></td><td class="r">24</td><td class="r"><b>600</b></td><td><span class="qst hot">To confirm<span><i class="on"></i><i class=""></i><i class=""></i><i class=""></i><i class=""></i></span></span></td></tr><tr><td><span class="sh"><svg width="46" height="31.893333333333334" viewBox="0 0 150 104"><g transform="translate(0 0) scale(1)"><g><rect x="8" y="24" width="134" height="80" rx="0" fill="#222" /><rect x="18" y="50" width="78" height="42" rx="0" fill="#fff" /><rect x="104" y="50" width="28" height="54" rx="0" fill="#fff" /><path d="M6 0H30V0L30 26v8a15 10 0 0 1-30 0v-8z" fill="#2f8a53"/><path d="M30 0H60V0L60 26v8a15 10 0 0 1-30 0v-8z" fill="#fff"/><path d="M60 0H90V0L90 26v8a15 10 0 0 1-30 0v-8z" fill="#2f8a53"/><path d="M90 0H120V0L120 26v8a15 10 0 0 1-30 0v-8z" fill="#fff"/><path d="M120 0H144V0L150 26v8a15 10 0 0 1-30 0v-8z" fill="#2f8a53"/></g></g></svg><span><b>Green Corner Shop</b><small>SO-7, Dhanmondi</small></span></span></td><td><span class="ts"><span class="ti" style="width:38px;height:38px;background:#fde9ef"><svg width="26.599999999999998" height="26.599999999999998" viewBox="0 0 48 48" fill="#d6457a">
      <path d="M12 7l2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2-1 9 1 22 0 5-2 2-2-2-2 2-2-2-2 2-2-2-2 2-2-2-2 2-2-2-2 2-2-2 0-5 1-22z" />
      <path
        d="M31 7l1-2 2 2 2 0-1 9 1 22v5l-2 2-2-2-1 1c1-12 1-25 0-37z"
        fill="#222"
        opacity=".12"
      />
      <ellipse cx="24" cy="25" rx="8.5" ry="8" fill="#fff" opacity=".92" />
      <rect x="19" y="22" width="10" height="2.2" rx="1" />
      <rect x="20.5" y="26.5" width="7" height="1.8" rx=".9" opacity=".6" />
    </svg></span><span class="ti" style="width:38px;height:38px;background:#e6f5fc"><svg width="26.599999999999998" height="26.599999999999998" viewBox="0 0 48 48" fill="#2b8fc0">
      <rect x="20" y="3" width="8" height="5" rx="1.5" fill="#3f3f3f" />
      <path d="M21 8h6v4c0 2 5 3 5 8v21a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3V20c0-5 5-6 5-8z" />
      <path d="M27 8v4c0 2 5 3 5 8v21a3 3 0 0 1-3 3h-2z" fill="#222" opacity=".13" />
      <rect x="16" y="24" width="16" height="12" fill="#fff" opacity=".92" />
      <rect x="19" y="27" width="10" height="2" rx="1" />
      <rect x="19" y="31" width="6" height="1.7" rx=".8" opacity=".6" />
    </svg></span></span></td><td class="r">108</td><td class="r"><b>3,240</b></td><td><span class="qst ">To pick<span><i class="on"></i><i class=""></i><i class=""></i><i class=""></i><i class=""></i></span></span></td></tr><tr><td><span class="sh"><svg width="46" height="31.893333333333334" viewBox="0 0 150 104"><g transform="translate(0 0) scale(1)"><g><rect x="8" y="24" width="134" height="80" rx="0" fill="#222" /><rect x="18" y="50" width="78" height="42" rx="0" fill="#fff" /><rect x="104" y="50" width="28" height="54" rx="0" fill="#fff" /><path d="M6 0H30V0L30 26v8a15 10 0 0 1-30 0v-8z" fill="#2b8fc0"/><path d="M30 0H60V0L60 26v8a15 10 0 0 1-30 0v-8z" fill="#fff"/><path d="M60 0H90V0L90 26v8a15 10 0 0 1-30 0v-8z" fill="#2b8fc0"/><path d="M90 0H120V0L120 26v8a15 10 0 0 1-30 0v-8z" fill="#fff"/><path d="M120 0H144V0L150 26v8a15 10 0 0 1-30 0v-8z" fill="#2b8fc0"/></g></g></svg><span><b>New Madina Store</b><small>SO-6, Uttara</small></span></span></td><td><span class="ts"><span class="ti" style="width:38px;height:38px;background:#e9f6ed"><svg width="26.599999999999998" height="26.599999999999998" viewBox="0 0 48 48" fill="#2f8a53">
      <path d="M14 6h20l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5H16a5 5 0 0 1-5-5C10 25 11 17 16 11z" />
      <path
        d="M34 6l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5h-4c4-10 4-24 0-33l1-5z"
        fill="#222"
        opacity=".13"
      />
      <rect
        x="14.5"
        y="10"
        width="19"
        height="2.4"
        rx="1.2"
        fill="#fff"
        opacity=".75"
      />
      <rect x="15.5" y="21" width="17" height="14" rx="2" fill="#fff" opacity=".92" />
      <rect x="18.5" y="24.5" width="11" height="2.2" rx="1" />
      <rect x="18.5" y="29" width="7" height="1.9" rx=".9" opacity=".6" />
    </svg></span><span class="ti" style="width:38px;height:38px;background:#e6f5fc"><svg width="26.599999999999998" height="26.599999999999998" viewBox="0 0 48 48" fill="#2b8fc0">
      <rect x="20" y="3" width="8" height="5" rx="1.5" fill="#3f3f3f" />
      <path d="M21 8h6v4c0 2 5 3 5 8v21a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3V20c0-5 5-6 5-8z" />
      <path d="M27 8v4c0 2 5 3 5 8v21a3 3 0 0 1-3 3h-2z" fill="#222" opacity=".13" />
      <rect x="16" y="24" width="16" height="12" fill="#fff" opacity=".92" />
      <rect x="19" y="27" width="10" height="2" rx="1" />
      <rect x="19" y="31" width="6" height="1.7" rx=".8" opacity=".6" />
    </svg></span></span></td><td class="r">32</td><td class="r"><b>3,480</b></td><td><span class="qst ">Being picked<span><i class="on"></i><i class="on"></i><i class=""></i><i class=""></i><i class=""></i></span></span></td></tr><tr><td><span class="sh"><svg width="46" height="31.893333333333334" viewBox="0 0 150 104"><g transform="translate(0 0) scale(1)"><g><rect x="8" y="24" width="134" height="80" rx="0" fill="#222" /><rect x="18" y="50" width="78" height="42" rx="0" fill="#fff" /><rect x="104" y="50" width="28" height="54" rx="0" fill="#fff" /><path d="M6 0H30V0L30 26v8a15 10 0 0 1-30 0v-8z" fill="#f59e0b"/><path d="M30 0H60V0L60 26v8a15 10 0 0 1-30 0v-8z" fill="#fff"/><path d="M60 0H90V0L90 26v8a15 10 0 0 1-30 0v-8z" fill="#f59e0b"/><path d="M90 0H120V0L120 26v8a15 10 0 0 1-30 0v-8z" fill="#fff"/><path d="M120 0H144V0L150 26v8a15 10 0 0 1-30 0v-8z" fill="#f59e0b"/></g></g></svg><span><b>Rupali Traders</b><small>SO-5, Banani</small></span></span></td><td><span class="ts"><span class="ti" style="width:38px;height:38px;background:#fff3dc"><svg width="26.599999999999998" height="26.599999999999998" viewBox="0 0 48 48" fill="#f59e0b">
      <path d="M14 6h20l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5H16a5 5 0 0 1-5-5C10 25 11 17 16 11z" />
      <path
        d="M34 6l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5h-4c4-10 4-24 0-33l1-5z"
        fill="#222"
        opacity=".13"
      />
      <rect
        x="14.5"
        y="10"
        width="19"
        height="2.4"
        rx="1.2"
        fill="#fff"
        opacity=".75"
      />
      <rect x="15.5" y="21" width="17" height="14" rx="2" fill="#fff" opacity=".92" />
      <rect x="18.5" y="24.5" width="11" height="2.2" rx="1" />
      <rect x="18.5" y="29" width="7" height="1.9" rx=".9" opacity=".6" />
    </svg></span><span class="ti" style="width:38px;height:38px;background:#ffecdd"><svg width="26.599999999999998" height="26.599999999999998" viewBox="0 0 48 48" fill="#e8640c">
      <path
        d="M28 13l3-8 5-3"
        fill="none"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke="#929292"
      />
      <path d="M14 12h20v30a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2z" />
      <path d="M27 12h7v30a2 2 0 0 1-2 2h-5z" fill="#222" opacity=".14" />
      <rect x="14" y="10" width="20" height="4" rx="1" />
      <rect x="14" y="20" width="20" height="13" fill="#fff" opacity=".92" />
      <circle cx="21" cy="26.5" r="3.6" />
      <rect x="26.5" y="24.5" width="5" height="1.7" rx=".8" />
      <rect x="26.5" y="27.6" width="3.4" height="1.5" rx=".7" opacity=".6" />
    </svg></span></span></td><td class="r">34</td><td class="r"><b>1,700</b></td><td><span class="qst ">Packed<span><i class="on"></i><i class="on"></i><i class="on"></i><i class=""></i><i class=""></i></span></span></td></tr><tr><td><span class="sh"><svg width="46" height="31.893333333333334" viewBox="0 0 150 104"><g transform="translate(0 0) scale(1)"><g><rect x="8" y="24" width="134" height="80" rx="0" fill="#222" /><rect x="18" y="50" width="78" height="42" rx="0" fill="#fff" /><rect x="104" y="50" width="28" height="54" rx="0" fill="#fff" /><path d="M6 0H30V0L30 26v8a15 10 0 0 1-30 0v-8z" fill="#7a4fb5"/><path d="M30 0H60V0L60 26v8a15 10 0 0 1-30 0v-8z" fill="#fff"/><path d="M60 0H90V0L90 26v8a15 10 0 0 1-30 0v-8z" fill="#7a4fb5"/><path d="M90 0H120V0L120 26v8a15 10 0 0 1-30 0v-8z" fill="#fff"/><path d="M120 0H144V0L150 26v8a15 10 0 0 1-30 0v-8z" fill="#7a4fb5"/></g></g></svg><span><b>Bhai Bhai Store</b><small>SO-4, Mirpur</small></span></span></td><td><span class="ts"><span class="ti" style="width:38px;height:38px;background:#e6f5fc"><svg width="26.599999999999998" height="26.599999999999998" viewBox="0 0 48 48" fill="#2b8fc0">
      <rect x="20" y="3" width="8" height="5" rx="1.5" fill="#3f3f3f" />
      <path d="M21 8h6v4c0 2 5 3 5 8v21a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3V20c0-5 5-6 5-8z" />
      <path d="M27 8v4c0 2 5 3 5 8v21a3 3 0 0 1-3 3h-2z" fill="#222" opacity=".13" />
      <rect x="16" y="24" width="16" height="12" fill="#fff" opacity=".92" />
      <rect x="19" y="27" width="10" height="2" rx="1" />
      <rect x="19" y="31" width="6" height="1.7" rx=".8" opacity=".6" />
    </svg></span></span></td><td class="r">96</td><td class="r"><b>1,440</b></td><td><span class="qst ">Packed<span><i class="on"></i><i class="on"></i><i class="on"></i><i class=""></i><i class=""></i></span></span></td></tr><tr><td><span class="sh"><svg width="46" height="31.893333333333334" viewBox="0 0 150 104"><g transform="translate(0 0) scale(1)"><g><rect x="8" y="24" width="134" height="80" rx="0" fill="#222" /><rect x="18" y="50" width="78" height="42" rx="0" fill="#fff" /><rect x="104" y="50" width="28" height="54" rx="0" fill="#fff" /><path d="M6 0H30V0L30 26v8a15 10 0 0 1-30 0v-8z" fill="#2b8fc0"/><path d="M30 0H60V0L60 26v8a15 10 0 0 1-30 0v-8z" fill="#fff"/><path d="M60 0H90V0L90 26v8a15 10 0 0 1-30 0v-8z" fill="#2b8fc0"/><path d="M90 0H120V0L120 26v8a15 10 0 0 1-30 0v-8z" fill="#fff"/><path d="M120 0H144V0L150 26v8a15 10 0 0 1-30 0v-8z" fill="#2b8fc0"/></g></g></svg><span><b>New Madina Store</b><small>SO-3, Uttara</small></span></span></td><td><span class="ts"><span class="ti" style="width:38px;height:38px;background:#ffecdd"><svg width="26.599999999999998" height="26.599999999999998" viewBox="0 0 48 48" fill="#e8640c">
      <path
        d="M28 13l3-8 5-3"
        fill="none"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke="#929292"
      />
      <path d="M14 12h20v30a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2z" />
      <path d="M27 12h7v30a2 2 0 0 1-2 2h-5z" fill="#222" opacity=".14" />
      <rect x="14" y="10" width="20" height="4" rx="1" />
      <rect x="14" y="20" width="20" height="13" fill="#fff" opacity=".92" />
      <circle cx="21" cy="26.5" r="3.6" />
      <rect x="26.5" y="24.5" width="5" height="1.7" rx=".8" />
      <rect x="26.5" y="27.6" width="3.4" height="1.5" rx=".7" opacity=".6" />
    </svg></span></span></td><td class="r">72</td><td class="r"><b>1,800</b></td><td><span class="qst ">On the road<span><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class=""></i></span></span></td></tr></tbody></table></section><section class="qp" style=""><header class="qh"><h3>Waiting for you<em class="">6</em></h3></header><div class="ql"><div><span class="ti" style="width:48px;height:48px;background:#f7ede3"><svg width="33.599999999999994" height="33.599999999999994" viewBox="0 0 48 48" fill="#a8672b">
      <rect x="5" y="15" width="38" height="20" rx="4" />
      <path d="M5 29h38v2a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" fill="#222" opacity=".13" />
      <rect x="12" y="19" width="24" height="11" rx="5.5" fill="#fff" opacity=".92" />
      <rect x="17" y="22" width="14" height="2" rx="1" />
      <rect x="20" y="25.5" width="8" height="1.7" rx=".8" opacity=".6" />
    </svg></span><p><b>Approve PO-4</b><small>Meghna Home Care</small></p><span class="qb s p">Approve</span></div><div><span class="ti" style="width:48px;height:48px;background:#e9f6ed"><svg width="33.599999999999994" height="33.599999999999994" viewBox="0 0 48 48" fill="#2f8a53">
      <path d="M14 6h20l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5H16a5 5 0 0 1-5-5C10 25 11 17 16 11z" />
      <path
        d="M34 6l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5h-4c4-10 4-24 0-33l1-5z"
        fill="#222"
        opacity=".13"
      />
      <rect
        x="14.5"
        y="10"
        width="19"
        height="2.4"
        rx="1.2"
        fill="#fff"
        opacity=".75"
      />
      <rect x="15.5" y="21" width="17" height="14" rx="2" fill="#fff" opacity=".92" />
      <rect x="18.5" y="24.5" width="11" height="2.2" rx="1" />
      <rect x="18.5" y="29" width="7" height="1.9" rx=".9" opacity=".6" />
    </svg></span><p><b>Confirm SO-9</b><small>Green Corner Shop</small></p><span class="qb s ">Confirm</span></div><div><span class="ti" style="width:48px;height:48px;background:#ffecdd"><svg width="33.599999999999994" height="33.599999999999994" viewBox="0 0 48 48" fill="#e8640c">
      <path
        d="M28 13l3-8 5-3"
        fill="none"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke="#929292"
      />
      <path d="M14 12h20v30a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2z" />
      <path d="M27 12h7v30a2 2 0 0 1-2 2h-5z" fill="#222" opacity=".14" />
      <rect x="14" y="10" width="20" height="4" rx="1" />
      <rect x="14" y="20" width="20" height="13" fill="#fff" opacity=".92" />
      <circle cx="21" cy="26.5" r="3.6" />
      <rect x="26.5" y="24.5" width="5" height="1.7" rx=".8" />
      <rect x="26.5" y="27.6" width="3.4" height="1.5" rx=".7" opacity=".6" />
    </svg></span><p><b>Confirm SO-8</b><small>Bhai Bhai Store</small></p><span class="qb s ">Confirm</span></div><div><span class="ti" style="width:48px;height:48px;background:#e9f6ed"><svg width="33.599999999999994" height="33.599999999999994" viewBox="0 0 48 48" fill="#2f8a53">
      <path d="M14 6h20l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5H16a5 5 0 0 1-5-5C10 25 11 17 16 11z" />
      <path
        d="M34 6l-2 5c5 6 6 14 5 28a5 5 0 0 1-5 5h-4c4-10 4-24 0-33l1-5z"
        fill="#222"
        opacity=".13"
      />
      <rect
        x="14.5"
        y="10"
        width="19"
        height="2.4"
        rx="1.2"
        fill="#fff"
        opacity=".75"
      />
      <rect x="15.5" y="21" width="17" height="14" rx="2" fill="#fff" opacity=".92" />
      <rect x="18.5" y="24.5" width="11" height="2.2" rx="1" />
      <rect x="18.5" y="29" width="7" height="1.9" rx=".9" opacity=".6" />
    </svg></span><p><b>Receive PO-7</b><small>Golden Grain Mills</small></p><span class="qb s ">Receive</span></div><div><span class="ti" style="width:48px;height:48px;background:#ffecdd"><svg width="33.599999999999994" height="33.599999999999994" viewBox="0 0 48 48" fill="#e8640c">
      <path
        d="M28 13l3-8 5-3"
        fill="none"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke="#929292"
      />
      <path d="M14 12h20v30a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2z" />
      <path d="M27 12h7v30a2 2 0 0 1-2 2h-5z" fill="#222" opacity=".14" />
      <rect x="14" y="10" width="20" height="4" rx="1" />
      <rect x="14" y="20" width="20" height="13" fill="#fff" opacity=".92" />
      <circle cx="21" cy="26.5" r="3.6" />
      <rect x="26.5" y="24.5" width="5" height="1.7" rx=".8" />
      <rect x="26.5" y="27.6" width="3.4" height="1.5" rx=".7" opacity=".6" />
    </svg></span><p><b>Receive PO-1</b><small>Fresh Foods</small></p><span class="qb s ">Receive</span></div><div><span class="ti" style="width:48px;height:48px;background:#fde9ef"><svg width="33.599999999999994" height="33.599999999999994" viewBox="0 0 48 48" fill="#d6457a">
      <path d="M12 7l2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2-1 9 1 22 0 5-2 2-2-2-2 2-2-2-2 2-2-2-2 2-2-2-2 2-2-2-2 2-2-2 0-5 1-22z" />
      <path
        d="M31 7l1-2 2 2 2 0-1 9 1 22v5l-2 2-2-2-1 1c1-12 1-25 0-37z"
        fill="#222"
        opacity=".12"
      />
      <ellipse cx="24" cy="25" rx="8.5" ry="8" fill="#fff" opacity=".92" />
      <rect x="19" y="22" width="10" height="2.2" rx="1" />
      <rect x="20.5" y="26.5" width="7" height="1.8" rx=".9" opacity=".6" />
    </svg></span><p><b>Call Fresh Foods</b><small>No answer to PO-5</small></p><span class="qb s ">Open</span></div></div></section></div></main></div></div>
```

```css
/* shared */
*{box-sizing:border-box;margin:0}.qa{display:flex;width:1440px;height:1480px;overflow:hidden;background:#fff;color:#222;font:400 14px/1.45 Figtree;font-variant-numeric:tabular-nums}.qa h1,.qa h2,.qa h3{font-weight:600;letter-spacing:-.01em}.qa svg{flex:none}.qa b{font-weight:600}
.qr{width:76px;flex:none;background:#222;display:flex;flex-direction:column;align-items:center;padding:20px 0}.qr nav{display:grid;gap:8px;margin-top:22px}.qr nav span{width:60px;height:56px;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:12px;font-weight:500;color:#c9c9c9}.qr nav .on{background:#fff;color:#222;font-weight:600}.qav{margin-top:auto;width:40px;height:40px;border-radius:99px;background:#fff0f3;color:#c01240;display:grid;place-items:center;font-size:13px}
.qs{width:212px;flex:none;border-right:1px solid #e5e5e5;padding:22px 12px;display:flex;flex-direction:column;gap:4px}.qs h1{font-size:16px;padding:2px 12px 18px}.qs span{display:flex;align-items:center;gap:12px;height:40px;padding:0 12px;border-radius:10px;font-weight:500;color:#3f3f3f}.qs .on{background:#222;color:#fff;font-weight:600}.qs em{margin-left:auto}.qs hr{border:0;border-top:1px solid #e5e5e5;margin:14px 12px;width:auto}.qa em{font-style:normal;font-size:12px;font-weight:600;min-width:22px;height:22px;padding:0 7px;border-radius:99px;background:#fff0f3;color:#c01240;display:inline-grid;place-items:center;letter-spacing:0}
.qw{flex:1;min-width:0;display:flex;flex-direction:column}.qt{height:72px;flex:none;border-bottom:1px solid #e5e5e5;display:flex;align-items:center;gap:12px;padding:0 24px}.qt div{margin-right:auto}.qt h2{font-size:20px;line-height:1.3;letter-spacing:-.015em}.qt p{color:#5f5f5f}.qb{height:40px;padding:0 16px;border-radius:99px;border:1px solid #d4d4d4;display:inline-flex;align-items:center;gap:8px;font-weight:600;white-space:nowrap}.qb.s{height:34px;padding:0 14px;font-size:13px}.qb.p{background:#ff385c;border-color:#ff385c;color:#fff}.qib{width:40px;height:40px;border:1px solid #d4d4d4;border-radius:99px;display:grid;place-items:center;position:relative}.qib i{position:absolute;right:10px;top:9px;width:9px;height:9px;border-radius:9px;background:#ff385c;border:2px solid #fff}
.qm{flex:1;min-height:0;padding:24px;display:flex;flex-direction:column;gap:24px}.q3{display:grid;grid-template-columns:repeat(3,352px);gap:24px}.q21{display:grid;grid-template-columns:728px 352px;gap:24px}.grow{flex:1;min-height:0}
.qp{border:1px solid #e0e0e0;border-radius:14px;background:#fff;min-width:0;display:flex;flex-direction:column;overflow:hidden}.qh{height:56px;flex:none;padding:0 20px;display:flex;align-items:center;gap:12px;border-bottom:1px solid #ebebeb}.qh h3{font-size:16px;margin-right:auto;display:flex;align-items:center;gap:8px;white-space:nowrap}.qti,.qk .qft{display:none}.qa .calm{background:#fff;border:1px solid #d4d4d4;color:#222}.qa2{font-weight:600;text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px}.qn{white-space:nowrap}.cur{font-weight:500;font-size:.72em;letter-spacing:0}.qk{height:44px;flex:none;padding:0 20px;border-top:1px solid #ebebeb;display:flex;align-items:center;gap:20px;font-size:13px;color:#5f5f5f}.qk span{display:flex;align-items:center;gap:8px}.qk i{width:10px;height:10px;border-radius:3px;background:#222}.qk .hot i{background:#ff385c}
.qi{width:40px;height:40px;border-radius:12px;border:1px solid #e0e0e0;display:grid;place-items:center;flex:none}.hot .qi{background:#fff0f3;border-color:#fff0f3;color:#c01240}.qfs{display:grid;grid-template-columns:repeat(4,1fr);flex:none;gap:0}.qf{padding:20px;display:flex;gap:14px;border-left:1px solid #ebebeb;min-width:0}.qf:nth-child(4n+1){border-left:0}.qf:nth-child(n+5){border-top:1px solid #ebebeb}.qf>div{min-width:0}.qf p{font-size:13px;color:#5f5f5f;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.qf b{display:block;font-size:21px;font-weight:700;letter-spacing:-.02em;line-height:1.3;white-space:nowrap;margin:1px 0}.qf .cur{color:#5f5f5f}
.qbs{padding:14px 20px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;flex:1}.qbs>div{display:flex;gap:12px;align-items:center}.qbs>div>div{flex:1}.qbs p{display:flex;justify-content:space-between;line-height:1.35}.qbs i{display:block;height:8px;border-radius:4px;background:#222;margin-top:4px}.qbs .hot i{background:#ff385c}.qbs .hot b{color:#c01240}.qbs .no{width:8px;background:#fff!important;border:2px solid #ff385c}.qg{width:36px;height:36px;border-radius:10px;display:grid;place-items:center;flex:none}
.qcs{padding:20px 20px 14px;display:flex;gap:16px;flex:1;align-items:stretch}.qcs div{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:3px}.qcs b{margin-bottom:5px}.qcs i{width:100%;max-width:64px;background:#222;border-radius:4px}.qcs i.hot{background:#ff385c}.qcs span{border-top:1px solid #c9c9c9;margin-top:-3px;width:calc(100% + 16px);padding:9px 6px 0;height:46px;font-size:13px;line-height:1.35;text-align:center;color:#3f3f3f}
.qtb{width:100%;border-collapse:collapse;flex:1}.qtb th{font-size:13px;font-weight:500;color:#5f5f5f;text-align:left;height:40px;padding:0 12px}.qtb td{border-top:1px solid #ebebeb;padding:0 12px;height:54px;white-space:nowrap}.qtb td:first-child{color:#5f5f5f}.qtb tr>:first-child{padding-left:20px}.qtb tr>:last-child{padding-right:16px;padding-left:0;width:34px;color:#5f5f5f}.qtb .r{text-align:right}.qtb td.r svg{vertical-align:middle}.qa small{display:block;font-size:13px;color:#5f5f5f;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.qst{display:inline-grid;gap:6px;font-weight:500;line-height:1.2}.qst span{display:flex;gap:3px}.qst i{width:18px;height:4px;border-radius:2px;background:#e0e0e0}.qst .on{background:#222}.qst.hot{color:#c01240;font-weight:600}.qst.hot .on{background:#ff385c}
.ql{padding:0 20px;flex:1;display:flex;flex-direction:column}.ql>div{flex:1;min-height:66px;display:flex;align-items:center;gap:12px;border-top:1px solid #ebebeb}.ql>div:first-child{border-top:0}.ql p{flex:1;min-width:0}
.qbn{position:relative;flex:none;background:#ff385c;overflow:hidden}.qro{position:absolute;left:0;right:0;bottom:0;background:#222}.qro:after{content:'';position:absolute;left:0;right:0;top:calc(50% - 1.5px);height:3px;background:repeating-linear-gradient(90deg,#fff 0 28px,transparent 28px 56px)}.qy p{font-size:14px;font-weight:600;color:#222;white-space:nowrap}.qy b{display:block;font-size:20px;font-weight:700;letter-spacing:-.02em;color:#fff;line-height:1.3;white-space:nowrap}.qy.xl p{font-size:16px}.qy.xl b{font-size:52px;letter-spacing:-.035em;line-height:1.12}.qy.xl .cur{font-size:.5em;font-weight:700;letter-spacing:-.01em}.qy.md b{font-size:26px}
.join .qfs{border:0;border-radius:0}.sheet{padding:0;gap:0}.sheet .qp{border-width:0 0 1px;border-radius:0}.sheet .q3{grid-template-columns:repeat(3,384px);gap:0}.sheet .q21{grid-template-columns:768px 384px;gap:0}.sheet .q3 .qp+.qp,.sheet .q21 .qp+.qp{border-left:1px solid #e5e5e5}.sheet .qh,.sheet .qk{padding:0 24px}.sheet .qfs .qf{padding:20px 24px}.qa{height:1640px}.qt h2{font-size:24px;font-weight:800;letter-spacing:-.025em}.qs h1{font-size:18px;font-weight:800;letter-spacing:-.02em}.qa .qh{height:70px;border:0}.qa .qh h3{font-size:26px;font-weight:800;letter-spacing:-.035em;gap:10px}.qa h3 em{font-size:13px;height:24px;min-width:24px}.qbn{background:#ff385c}
.qa .qk .qft{display:block;white-space:nowrap;margin-left:auto;font-size:15px;color:#222}.qk .qft b{font-weight:700}.qk .qft .cur{display:inline;font-size:12px}.qa .qbs,.qa .ql{padding-top:0}
.my{position:relative;display:grid;grid-template-columns:repeat(4,1fr);padding-top:24px;color:#fff}.my>div{padding-left:20px}.my p{font-size:19px;font-weight:700;line-height:1.3;white-space:nowrap}.my b{display:block;font-size:36px;font-weight:800;letter-spacing:-.035em;line-height:1.2;white-space:nowrap}.my .cur{font-size:.55em;font-weight:700;letter-spacing:0}.my.four{width:410px;grid-template-columns:196px 200px;row-gap:16px;padding-top:26px}.my.four b{font-size:32px}
.nd{display:grid;grid-template-columns:repeat(4,1fr)}.nd>div{display:flex;gap:14px;align-items:center;padding:18px 20px;border-left:1px solid #ebebeb;min-width:0}.nd>div:first-child{border:0}.nd p{font-size:13px;color:#5f5f5f;white-space:nowrap}.nd b{display:block;font-size:22px;font-weight:800;letter-spacing:-.025em;line-height:1.3;white-space:nowrap}.pc{width:64px;height:64px;border-radius:16px;display:grid;place-items:center;flex:none}.ti{border-radius:11px;display:grid;place-items:center;flex:none}
.qa .qcs span{height:82px}.qcs u{display:flex;justify-content:center;align-items:center;height:30px;margin-bottom:5px;text-decoration:none}.sh{display:flex;align-items:center;gap:12px}.ts{display:flex;gap:6px}.qa .qtb td{height:66px;color:#222}.qa .qtb th:last-child{color:#5f5f5f!important}.qa .qtb tr>:last-child{width:auto;color:#222;padding:0 20px 0 24px}.qtb th{border-top:1px solid #ebebeb}.qst i{width:20px}.qtb b{font-size:15px}.ql b{font-size:15px}
/* this variant */

```

Fonts: https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800;900&display=swap
