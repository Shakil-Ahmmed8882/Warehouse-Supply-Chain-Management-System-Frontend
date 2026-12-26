# 10 Put goods on a shelf (screen 6 of 7)

Status: **built, not seen in a browser**. Rules for every screen: `design-reference/blueprint.md` (it wins over an older picture).

## Target
- Version A: `reference/flow-put-shelf-1.png` (narrow panel, rack in the banner).
- Saved view in the panel: `reference/flow-put-shelf-2.png` (replaces the old success toast).
- Exact values: `source/flow-put-shelf-variants.mjs` variants 1 and 2.
- Owner: ticked A.

## App files
`src/modules/company/receiving/putaway/sections/PutAwayDrawer.tsx`, `RackDrawing.tsx`.

## Keep
Scan product, scan shelf, wrong-shelf error, another shelf, quantity, Later, the save mutation.

## Known limit
Other shelves show as plain boxes: the shelf map data does not say what is on them. Do not invent it.
