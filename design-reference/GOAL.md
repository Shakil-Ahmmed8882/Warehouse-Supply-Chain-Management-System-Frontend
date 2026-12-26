# The long run: build the locked screens

## Paste this (in the frontend repo, on the main checkout)
```
/goal Build every screen listed in design-reference/flow/*.md, following design-reference/GOAL.md. Finished when every line there has state "done", or "blocked" with its reason in design-reference/flow/REPORT.md, and the last runs of npx tsc --noEmit, npx eslint on the changed files and npm run build pass. Never commit, push or deploy. Never ask me to pick a design: use the default in GOAL.md.
```
If a session ends first, paste the same line again: the states in `flow/` say where to go on.

## Read first
`AGENTS.md`, `design-reference/blueprint.md`, `design-reference/LOG.md` (follow "Build strictly"). Then one screen
at a time: only its spec, its reference pictures and the files it names.

## Order
1. Check the 7 built receiving screens (`flow/receive-and-shelve.md`).
2. Shared changes every screen needs: `MultipageModal` with no scroll box inside; the sidebar menu below; 1.2, 1.3, 1.4.
3. `flow/purchase-order.md`, `flow/sales-delivery.md`, `flow/shops-and-money.md`, `flow/stock.md`.
4. `flow/remaining.md`: E, F, G, H.

## Each screen
- Take rows and `[x]` lines that are not "done" or "blocked". Set "building", build, then "built", then "done".
- Close every "Differences to close" and "Differences from today's app" item in its spec.
- Backend (`../Warehouse-Supply-Chain-Management-System-Backend`, follow its AGENTS.md): change it only where a spec
  says "Needs the backend", with a test. Where a spec says "Waits for the backend", do not add it.
- Run `npx tsc --noEmit`, `npx eslint` on the changed files, `node design-reference/check-rules.mjs` on them.
- Browser: one dev server and one browser, demo data only. Do not use up demo records: answer saving requests with
  a stand-in. Compare with the reference at 1440px, check phone width, fix what differs. Save the screenshot as
  `design-reference/built/<screen number>.png` for the owner to look through.
- Set "done", update the counts in `LOG.md`, add one line to `flow/REPORT.md` (files, checks, what was not
  verified). A row that cannot be built is "blocked" with its reason; go on.
- At the end of each group run `npm run build`.

## Screens with no picture
The default, in this order, without drawing variations:
1. What the screen holds and how it is arranged: the option named in `flow/remaining.md` (sheet and notes in
   `docs/planning/spec-planning/index.md`), with labels and states from `docs/design/` and `docs/PRD.md`.
2. How it looks: `blueprint.md`, copying the shape of the locked screen named on its line. Never the old look of
   the drawing.
3. Approve, send back, block, suspend, delete and the like: a `MultipageModal` question page, then a result page.
4. Real data from the backend as it is, else the app's current sample records. Never invent numbers, no new endpoints.

## Sidebar menu (all screens)
- Home: Dashboard
- Buying: Purchase orders, Arrivals, Put on a shelf, Reorder planner, Suppliers
- Selling: Sales orders, Pick and pack, Dispatch, Invoices, Shops and dues
- Stock: Products, Inventory, Stock movements, Batches, Transfers, Stock counts, Returns
- Company: Warehouses, Team

Keep the roles each page has today (`workspace-nav.ts`); a new menu line takes the roles its page allows.
