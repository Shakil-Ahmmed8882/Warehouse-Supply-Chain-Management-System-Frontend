# StockFlow locked design build report

## Receive and put on a shelf

The seven screens were present in the starting branch. Reviewed their specs, locked desktop references and relevant implementation files. The browser was unavailable in this cloud environment (Chromium executable missing and the cloud browser could not reach the local preview). No desktop or phone match, interaction or screenshot is claimed. Existing sample records are the only permitted test data.

| Screen | State | Files / checks | What remains |
|---|---|---|---|
| 11.1 Arrivals | built | ArrivalDetail, ArrivalList, ArrivalBanner; restored soft fact and footer dividers; title stays inside the white card per blueprint | Desktop and phone visual comparison; no screenshot |
| 11.2 Count a delivery | built | CountFlow, CountStep, BatchFields, DeliveryBanner source present | Desktop and phone visual comparison; no screenshot |
| 11.3 Check the quality | built | QualityStep, QualityBanner source present; damaged-piece and batch handling retained | Desktop and phone visual comparison; no screenshot |
| 11.4 Goods receipt | built | ReceiptStep, ReceiptPaper, CountFlow source present | Desktop and phone visual comparison, fixture POST; no screenshot |
| 11.5 Waiting for a shelf | built | PutawayHomeLayout, WaitingBanner, TaskCard, FindProductDrawer source present | Desktop and phone visual comparison and camera state; no screenshot |
| 11.6 Put goods on a shelf | built | PutAwayDrawer, SavedView, RackDrawing, ShelfChoices source present | Desktop and phone visual comparison and fixture save; other shelf contents remain unknown per spec; no screenshot |
| 18.5 Supplier: what arrived | built | OrderReceipt, ReceivedProduct, ReceiptFacts, ReceiptSums, ReceiptPaper source present | Desktop and phone visual comparison; no screenshot; damage note absent per API spec |

Backend: direct clone requested credentials; connected GitHub returned 404 for the specified backend branch's AGENTS.md. Backend-required changes remain pending until their specifications are reached.


Group checks: `npx next typegen`, `npx tsc --noEmit`, `npx eslint src/modules/company/receiving/sections/ArrivalDetail.tsx`, and `node design-reference/check-rules.mjs` on receiving and receipt sections passed. Production build passed (72 generated pages). Direct Git push requires credentials; connected GitHub tree and contents writes both failed HTTP 403. The group is committed locally only.

## Shared pieces

| Screen | State | Files / checks | What remains |
|---|---|---|---|
| Sidebar (1.1) | built | workspace-nav.ts; added the missing Buying and Stock links in the locked order; existing role restrictions retained, new entries follow page rules | Desktop and phone browser verification; no screenshot |
| 1.2 Data table | built | ui/table.tsx; white rounded surface and light header/row lines; existing StatusPill chips and semantic table controls remain; FilterChips, UnderlineTabs and DataTable selection now use soft pink | Desktop and phone browser verification; no screenshot |
| 1.3 Form | built | MultipageModal.tsx; removed internal scroll box, placed scrolling on full-viewport overlay, aligned actions right; shared Drawer and Dialog remain | Desktop and phone browser verification; no screenshot |
| 1.4 Empty, loading, error and not allowed | built | EmptyState.tsx shared StateFrame, reused by ErrorState and AccessDenied; centred white surfaces with soft pink state mark; existing shape-matched skeletons retained | Desktop and phone browser verification; no screenshot |

Group checks: type check, changed-file ESLint, and design rules passed. Production build passed (72 generated pages). Push remains unavailable because the connected GitHub integration cannot write this repository.
