# 03 — app-login: variant 10 "Pink field, open door"

**Replaced by section 05 on 2026-12-26 (same layout, new truck logo). Do not build this one.**

Locked 2026-12-26. Pixel target: `reference/app-login-10.png` (1440×900). Source: `source/app-login-variants.mjs` → variant 10.
Owner's words: "Ticked on the login sheet: follow this for registration, forgot password and the other signed-out screens"

## Where it goes
`src/modules/public/auth/components/AuthFrames.tsx` (`YardFrame`, also used by forgot password) and `login/LoginHomeLayout.tsx`. Keep the logic in `login/sections/LoginSection.tsx`. Other signed-out screens wait for the owner's pick from `source/app-register-variants.mjs` and `source/app-password-variants.mjs`.

## Content
Headline and line from `LoginHomeLayout.tsx`; title, fields and links from `LoginSection.tsx`. Keep the visible label above each field (the mock leaves it out). The large mark is the path in `src/components/Logo.tsx`.

## Behaviour and states
Use the app's existing `TextField`, `PasswordField` and `BaseButton` with their focus, error and loading states. The pink side is static. White text on the pink must be at least 24px, or bold from 19px, to stay readable.

## Responsive
Below 1024px the pink side disappears and the logo stands above the form, as `AuthFrames.tsx` does today.

## Acceptance
- [ ] Matches `reference/app-login-10.png` side by side at 1440px (spacing, sizes, colours within ±2px).
- [ ] Uses the project's tokens from `brand.md`, not new hard-coded colours where a token exists.
- [ ] Typecheck and lint pass.

<!-- exact -->
## Exact markup and CSS (from the source, translate to the project's stack)

```html
<span class="t">StockFlow</span><svg class="m" width="420" height="300" viewBox="0 0 17 17" preserveAspectRatio="xMinYMin meet"><g fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" transform="translate(-3.500 -2)"><path d="M16.500 5H10a3.500 3.500 0 0 0 0 7h4a3.500 3.500 0 0 1 0 7H6" transform="scale(.8)"/><rect x="17.300" y="2.700" width="4.600" height="4.600" rx="1.200" fill="#fff" stroke="none" transform="scale(.8)"/></g></svg><div class="h"><h1>Every order and every shelf, one login.</h1><p>Pick up where you left off, on any computer or phone.</p></div><div class="k"><div class="lf"><div><h2>Welcome back</h2><p class="sub">Log in to your warehouse.</p></div>
<div class="in on"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16v12H4zM4 7l8 6 8-6"/></svg><b>owner@example.com</b></div><div class="in"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3"/></svg><b>••••••••••</b><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.500 12S6 6 12 6s9.500 6 9.500 6S18 18 12 18s-9.500-6-9.500-6zM12 14.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z"/></svg></div>
<div class="row sb"><span class="row" style="gap:10px"><i class="ck"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg></i>Keep me logged in</span><span class="lk">Forgot password?</span></div>
<span class="btn p">Log in</span><p class="mu" style="text-align:center">New to StockFlow? <span class="lk">Start free trial</span></p></div></div>
```

```css
/* shared */
body{font-family:Figtree,sans-serif;color:#222;background:#f7f7f7;font-size:14px;line-height:1.43}svg{display:block;flex:none}
.logo{display:inline-flex;align-items:center;gap:10px;font-weight:600;font-size:20px;letter-spacing:-.01em}
.mu{color:#6a6a6a}.row{display:flex;align-items:center}.sb{justify-content:space-between}.col{display:flex;flex-direction:column}.tn{font-variant-numeric:tabular-nums}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:44px;padding:0 20px;border-radius:99px;font-weight:600;font-size:14px;background:#fff;border:1px solid #c1c1c1;white-space:nowrap}.btn.p{background:#ff385c;color:#fff;border-color:#ff385c}
.card{background:#fff;border:1px solid #ddd;border-radius:14px}.dots{background:#222 radial-gradient(#3a3a3a 1px,transparent 1.3px) 0 0/18px 18px;color:#fff}
.pill{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 10px;border-radius:99px;font-size:12px;font-weight:600;white-space:nowrap}.am{background:#fff4e0;color:#8a4b00}.gr{background:#ecfdf3;color:#067647}.rd{background:#f7d4d6;color:#c50000}.pk{background:#fdecf0;color:#c01240}.ne{background:#f2f2f2;color:#3f3f3f}
h1,h2,h3{font-weight:700;letter-spacing:-.02em}.float{box-shadow:0 0 0 1px rgb(0 0 0/2%),0 2px 6px rgb(0 0 0/4%),0 4px 8px rgb(0 0 0/10%)}.lf{display:flex;flex-direction:column;gap:16px;width:100%}.lf h2{font-size:32px;line-height:1.15}.lf .sub{font-size:16px;color:#6a6a6a;margin-top:6px}
.in{height:56px;border:1px solid #ddd;border-radius:99px;display:flex;align-items:center;gap:12px;padding:0 20px;background:#fff;color:#6a6a6a;font-size:15px}.in b{font-weight:500;color:#222;flex:1}.in.on{border:2px solid #222;padding:0 19px}
.lf .btn{height:56px;font-size:16px;width:100%}.ck{width:18px;height:18px;border-radius:5px;background:#222;color:#fff;display:grid;place-items:center}.lk{font-weight:600;text-decoration:underline;text-underline-offset:3px;color:#222}
/* this variant */
body{background:#ff385c}.t{position:absolute;left:64px;top:52px;color:#fff;font-size:22px;font-weight:600}.h{position:absolute;left:64px;bottom:64px;width:640px;color:#fff}.h h1{font-size:76px;line-height:.98;letter-spacing:-.035em}.h p{font-size:18px;margin-top:20px}.k{position:absolute;right:0;top:0;bottom:0;width:640px;background:#fff;border-radius:48px 0 0 48px;padding:0 96px;display:flex;align-items:center}.m{position:absolute;left:64px;top:140px;opacity:1}.m i{position:absolute;border-radius:16px;background:#fff}
```

Fonts: https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&display=swap
