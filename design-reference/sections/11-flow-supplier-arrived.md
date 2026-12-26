# 11 What arrived, supplier view (screen 7 of 7)

Status: **built, not seen in a browser**. Rules for every screen: `design-reference/blueprint.md` (it wins over an older picture).

## Target
`reference/flow-supplier-arrived-1.png`, `source/flow-supplier-arrived-variants.mjs` variant 1.
Owner: ticked A. Printing uses the browser's print window.

## App files
`src/modules/supplier-portal/`: `purchase-orders/sections/OrderReceipt`, `ReceivedProduct`, `ReceiptFacts`,
`ReceiptSums`, `ReceiptTable`, `ReceiptPaper`; `portal-shell/`.

## Data
Only what the portal API sends: there is no damage note. Totals cover all deliveries of the order.
