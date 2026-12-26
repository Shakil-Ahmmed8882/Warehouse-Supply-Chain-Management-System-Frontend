# 12 Check the quality (screen 3 of 7)

Status: **built, to verify**. Rules for every screen: `design-reference/blueprint.md` (it wins over an older picture).

## Target
- Version A: `reference/flow-quality-1.png`; all good: `source/flow-quality-variants.mjs` variant 2.
- Owner: ticked A. Large packs in the banner with damaged ones tipped over, pieces in boxes of ten.

## App files
`src/modules/company/receiving/sections/count/QualityStep.tsx`, `QualityBanner.tsx` (and `CountFlow.tsx` for the page size).

## Connections
From: Count a delivery. To: Save the receipt, or back to the count, or another batch.

## Keep
One product per page, expired batch, typed number above `MAX_SQUARES`, offline, save error.
