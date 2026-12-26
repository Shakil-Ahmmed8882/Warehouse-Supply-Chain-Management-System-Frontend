# 08 Arrivals (screen 1 of 7)

Status: **built, not seen in a browser**. Rules for every screen: `design-reference/blueprint.md` (it wins over an older picture).

## Target
- Version A: `reference/flow-arrivals-1.png`; what it opens: `reference/flow-arrivals-2.png`.
- Exact values: `source/flow-arrivals-variants.mjs` variants 1 and 2.
- Owner: ticked A. A list of trucks beside one delivery.

## App files
`src/modules/company/receiving/`: `ReceivingHomeLayout.tsx`, `sections/ArrivalList`, `ArrivalDetail`, `ArrivalBanner`, `CountSheet`.

## Connections
From: sidebar, dashboard, "See arrivals" on an empty shelf page. To: count window (08 -> 12), printed count
sheet, phone call to the supplier.

## Keep
Search, selection, URL params, empty, loading and error states, phone layout. Never show "0 cartons".

## Differences to close
Compare each with the picture at 1440px and follow the picture (blueprint wins):
- Title and date sit inside the list card, not where the picture has them.
- The thin lines under the facts and above the buttons were left out; very light ones are allowed.
- The crate on the banner truck is hidden from 1024 to 1280px (fine below 1440 only if it would overlap).
