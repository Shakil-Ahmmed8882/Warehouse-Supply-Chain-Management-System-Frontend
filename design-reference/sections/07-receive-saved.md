# 07 Goods receipt (screen 4 of 7)

Status: **built, not seen in a browser**. Rules for every screen: `design-reference/blueprint.md` (it wins over an older picture).

## Target
`reference/receive-saved-2.png`, `source/receive-saved-variants.mjs` variant 2. Owner: ticked 02.

## App files
`src/modules/company/receiving/sections/count/ReceiptStep.tsx`, `ReceiptPaper.tsx` (print only), `CountFlow.tsx`.

## Connections
From: Save the receipt. To: Print, Next delivery, "Put N on a shelf" (Waiting for a shelf).

## Verify without using up demo data
Answer the receipt POST in Playwright with a fake envelope `{success:true,statusCode:201,code,message,requestId,data}`.
