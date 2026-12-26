# 09 Waiting for a shelf (screen 5 of 7)

Status: **built, not seen in a browser**. Rules for every screen: `design-reference/blueprint.md` (it wins over an older picture).

## Target
- Page, version A: `reference/flow-waiting-shelf-1.png`.
- Scan panel, camera first (from B): `reference/flow-waiting-shelf-4.png`.
- Exact values: `source/flow-waiting-shelf-variants.mjs` variants 1 and 4.
- Owner: ticked A and the camera-first panel.

## App files
`src/modules/company/receiving/putaway/` only.

## Connections
From: goods receipt, sidebar, warehouse page. To: put-away panel, scan panel, Arrivals when nothing waits.

## Keep
`?product=` param, typed code, camera, errors, empty, loading, phone layout. Shelf codes from real data only.

## Known limit
Other shelves show as plain boxes: the shelf map data does not say what is on them. Do not invent it.
