# Flow: screens with no picture (41)

The owner will not pick these: each is built with the default. See `../GOAL.md`, "Screens with no picture".
"Option" is the one in `docs/planning/spec-planning/index.md` (its sheet link and notes are on the same line).
States: locked, building, built (to verify), done, blocked.

## Shared pieces (build these first)

| # | Screen | Option | Copy the shape of | State |
|---|---|---|---|---|
| 1.2 | Data table | 1. Card table with chips | 46-movements | built |
| 1.3 | Form | 3. Dialog and 4. Side panel | 40-shop-new, 42-credit-terms | built |
| 1.4 | Empty, loading, error and not allowed | 1. Centred and friendly | 16-portal-orders (empty state) | built |

## E. Warehouses, products, suppliers

| # | Screen | Option | Copy the shape of | State |
|---|---|---|---|---|
| 6.1 | Warehouses | 1. Two large cards | 39-shops-list | built (not seen) |
| 6.2 | New warehouse | 3. Side panel with what comes next | 40-shop-new (drawer) | built (not seen) |
| 6.3 | Warehouse detail | 2. The whole floor in numbers | 41-shop-detail | built (not seen) |
| 6.4 | Zones, racks and shelves | 2. Placed on the floor | 10-flow-put-shelf, 34-pick-walk (racks) | built (not seen) |
| 6.5 | Warehouse map | 4. How full, as a heat map | 34-pick-walk (racks) | built (not seen) |
| 7.1 | Product catalog | 2. Picture grid | source/inventory-variants.mjs variant 3 (card board) | built (not seen) |
| 7.2 | New product | 4. Side panel | 40-shop-new (drawer) | built (not seen) |
| 7.3 | Product detail | 3. Stock over time | 45-product-stock | built (not seen) |
| 8.1 | Suppliers | 3. Cards | 39-shops-list | built (not seen) |
| 8.2 | New supplier | 3. Quick panel | 40-shop-new (drawer) | built (not seen) |
| 8.3 | Supplier detail | 3. Promises on a time line | 41-shop-detail | built (not seen) |
| 8.4 | Invite a supplier to the portal | 1. Small dialog, as MultipageModal | 42-credit-terms | built (not seen) |

## F. Company and team

| # | Screen | Option | Copy the shape of | State |
|---|---|---|---|---|
| 2.6 | Choose a workspace | 4. A menu, not a page | the company name in the sidebar (Logo/Sidebar as built) | built (not seen) |
| 3.2 | Set up the first warehouse | 3. Pick a size | 42-credit-terms | built (not seen) |
| 3.3 | Trial started and setup checklist | 1. Five-step checklist | 21-po-follow | built (not seen) |
| 3.4 | Opening stock and dues | 4. Three lists, three totals | 39-shops-list | built (not seen) |
| 4.1 | Team members | 3. List and profile | 44-inventory | built (not seen) |
| 4.2 | Invite a team member | 1. One dialog | 37-payment (window) | built (not seen) |
| 4.3 | Invitation link and resend | 1. Success dialog with the link | 37-payment (result page) | built (not seen) |
| 4.4 | Member access and roles | 1. Side panel on the team list | 40-shop-new (drawer) | built (not seen) |
| 5.1 | Company settings | 1. Label left, fields right | 40-shop-new (fields) | built (not seen) |
| 5.2 | Plan and trial | 4. The 30 days as a calendar | 42-credit-terms (calendar) | built (not seen) |
| 5.3 | Help and report a problem | 3. Panel on the page you are on | 40-shop-new (drawer) | built (not seen) |

## G. Home and reports

| # | Screen | Option | Copy the shape of | State |
|---|---|---|---|---|
| 17.2 | Manager dashboard | Same structure as 17.1 | 06-company-dashboard-scene | built (browser seen; final parity unverified) |
| 17.3 | Staff home | 1. Do this next | 08-flow-arrivals | built (browser seen; final parity unverified) |
| 17.4 | My tasks | 2. Three columns | 14-po-list | built (browser seen; final parity unverified) |
| 17.5 | Alerts | 2. Now, this week, later | 47-batches | built (browser seen; final parity unverified) |
| 17.6 | Reports | 1. One page of charts | 06-company-dashboard-scene | built (browser seen; final parity unverified) |
| 17.7 | Activity history | 1. Sentences | 45-product-stock (history) | built (browser seen; final parity unverified) |
| 17.8 | AI assistant | 3. Beside the work | 40-shop-new (drawer) | built (browser seen; final parity unverified) |

## H. Platform admin

| # | Screen | Option | Copy the shape of | State |
|---|---|---|---|---|
| 19.1 | Platform dashboard | 4. The street, white background | 06-company-dashboard-scene | built (browser seen; final parity unverified) |
| 19.2 | Companies | 4. Room in the plan | 39-shops-list | built (browser seen; final parity unverified) |
| 19.3 | Company detail: suspend or reactivate | 2. Careful window | 20-po-approve | built (phone dialog seen; desktop verification pending) |
| 19.4 | Plans | 2. Side by side | 39-shops-list | built (browser seen; final parity unverified) |
| 19.5 | Subscriptions and trials | 2. Time line | 14-po-list | built (browser seen; final parity unverified) |
| 19.6 | Problem reports | 4. The open one first | 08-flow-arrivals | built (browser seen; final parity unverified) |
| 19.7 | Problem report detail | 2. Large picture | 21-po-follow | built (browser seen; final parity unverified) |
| 19.8 | System health and trial length | 2. One clear answer | 41-shop-detail | built (browser seen; final parity unverified) |
