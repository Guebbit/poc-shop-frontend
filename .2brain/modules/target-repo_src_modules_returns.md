---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: src/modules/returns/
files: 34
updated: 2026-12-14T15:19:49.037455+00:00
---

# src/modules/returns/

## Purpose

The `returns` module covers a customer's own returns, the staff queue that approves and receives them, and the EU "withdraw from contract" button. It opens returns (`POST /returns`) and shows them in lists and a detail page. It gives staff the moves on a return: approve, decline, record proof of sending, receive, close and cancel. The server decides what is allowed and what is refunded. The client renders `Return.actions`, `Order.actions.*` and `GET /returns/options`, and only blocks requests that are impossible. Its subdomain is `supporting`.

## Key parts

- **Module wiring** (`module.ts`, `routes.ts`, `response-schemas.ts`, `index.ts`): `module.ts` registers routes, navigation, response schemas, locale loaders and a `terms-sections` slot with the module registry. `routes.ts` defines three lazy pages: the returns list, a staff queue over that list, and a single return. `response-schemas.ts` holds the response-envelope schemas, so contract validation switches on and off with the module. `index.ts` is the public barrel that sibling modules import from.
- **Store** (`store.ts`): `useReturnsStore` provides paginated search and read-by-id, built on `useStructureCrudApi`. It adds hand-written actions for the move endpoints: open, approve, decline, receive, record proof, close and cancel.
- **Views** (`views/ReturnsList.vue`, `views/ReturnTarget.vue`): the list has a filter form (status, reason, proof of sending, page size) and a pager. The detail page loads the return by route id, forces one fresh read, and redirects to the Error page if the record is missing or forbidden. Customers and staff share both views.
- **Customer-facing components**:
  - `WithdrawalPanel.vue` is the returns section of an order page. It has the withdrawal button, the options the server says remain, and the returns already opened.
  - `ReturnRequestForm.vue` opens returns for any reason other than withdrawal.
  - `CancelRemainderDialog.vue` cancels the not-yet-shipped part of a fulfillment order and shows the server-computed refund.
- **Staff-facing components**:
  - `ReturnStaffActions.vue` renders the six moves from `Return.actions`.
  - `RecordWithdrawalDialog.vue` records a withdrawal stated by phone, email or letter. The server judges the withdrawal window on the stated day.
  - `StatedAtFields.vue` is the shared day and channel field pair used by the staff forms.
- **Terms** (`components/ReturnsTermsItems.vue`): contributes the withdrawal-right and 2-year-guarantee checklist entries to the terms page through the slot.
- **Domain helpers** (`domain/`): `enums.ts` re-exports runtime enums from `@api`, since `.vue` files can't import it directly. `remedy.ts` mirrors the server's remedy rules for faulty or wrong items. `statement.ts` converts and validates the stated-at value (local string to a non-future ISO instant). `whole-return.ts` is a type guard that tells a full `Return` from a `ReturnListItem`, which the store caches under the same id.
- **Validation** (`schemas.ts`): Zod field schemas for the forms, with i18n error thunks and length caps from `@api/schemas`.
- **Tests** (`tests/`): Vitest specs for the store (against a mocked transport), components, views, schemas, the statement rule and route access (`routes.spec.ts`). `return-fixtures.ts` has the typed factories. `tests/e2e/` holds the Cypress a11y sweep and a withdrawal failure-path spec.

## How it connects

- **`src/infrastructure/`**: the store builds on the toolkit's `useStructureCrudApi`, and requests go through the http layer. That layer's step-up asks for the password before a recorded withdrawal. The module also registers with the app's module registry and its shared test helpers (`sweepA11y`, `actionTable`).
- **`src/modules/orders/`**: `WithdrawalPanel.vue` is the returns section of an order page and takes its options from `Order.actions.*`. The cancel-remainder dialog works on one fulfillment order. That is the only dependency the evidence ties to orders.
- **`src/modules/account/` and `src/modules/payments/`**: the graph links them to this module, but the provided files don't show how. Refund amounts always come from the server.
- **Repository root**: the module's contract types and schemas come from the generated API (`@api`, `@api/schemas`), which is built from `openapi.yaml`. The `x-module` stamps in that file attribute operations to this module.

## Where to start

- `module.ts`: it shows what the module registers (routes, nav, schemas, terms slot) in one place.
- `store.ts`: every server interaction goes through it, so it shows which operations exist and how the server's `actions` drive the UI. Then read `views/ReturnTarget.vue` for the main screen.

## Connected modules
```mermaid
flowchart LR
    m_src_modules_returns["src/modules/returns/"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules_account["src/modules/account/<br/>113 files"]
    m_src_modules_orders["src/modules/orders/<br/>65 files"]
    m_src_modules_payments["src/modules/payments/<br/>60 files"]
    m_src_modules_returns --- m_src_infrastructure
    m_src_modules_returns --- m_src_modules_account
    m_src_modules_returns --- m_src_modules_orders
    m_src_modules_returns --- m_src_modules_payments
    style m_src_modules_returns stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_src_infrastructure|src/infrastructure/]] · [[target-repo_src_modules_account|src/modules/account/]] · [[target-repo_src_modules_orders|src/modules/orders/]] · [[target-repo_src_modules_payments|src/modules/payments/]]

## Files
- `src/modules/returns/components/CancelRemainderDialog.vue` — A confirm dialog that cancels the not-yet-shipped remainder of one fulfillment order. It shows the server-computed refund (`option.refundAmount`, from `GET /returns/options`) and never sums amounts on the client. The buyer uses it as part of exercising their withdrawal. Staff use it on the refund key and can add a note, or record the buyer's own withdrawal along with the day and channel the buyer stated it.
- `src/modules/returns/components/RecordWithdrawalDialog.vue` — A staff-facing dialog for recording a withdrawal that a buyer stated by phone, email or letter. Staff enter the day the buyer sent it and the channel. The dialog then opens a return with `reason: 'withdrawal'` (`POST /returns`) through the returns store. Per the module doc, the server judges the withdrawal window on the stated day, so a late-read withdrawal that was sent in time is still accepted. The doc also says the http layer's step-up asks for the password first, because this is a legal record that, before dispatch, also cancels and refunds the order.
- `src/modules/returns/components/ReturnRequestForm.vue` — The customer-facing form for opening a return (`POST /returns`) with a reason other than `withdrawal`. It covers faulty or wrong goods, other reasons, and sending back only part of an order. The right of withdrawal stays a separate reason-free button in `WithdrawalPanel`. Staff can also use it for a buyer who phoned. The server re-checks every limit, so the form only blocks impossible requests.
- `src/modules/returns/components/ReturnStaffActions.vue` — Staff-facing action panel for a single return. It offers six moves: approve, decline, record proof of sending, receive, close by hand, and cancel. The component renders whatever the server reports in `Return.actions` and does not re-implement the return lifecycle. Each move that needs input has its own validated form.
- `src/modules/returns/components/ReturnsTermsItems.vue` — Supplies the returns-related entries for the terms page's red box (the legal checklist): the right of withdrawal and the 2-year legal guarantee. It is contributed to the `terms-sections` slot as list items, so a build without the `returns` module lists none of it. Each entry is a description of the text the operator must write, not the legal text itself.
- `src/modules/returns/components/StatedAtFields.vue` — A shared form-field pair used by staff forms that act on behalf of a buyer. It captures when the buyer made their statement (a `datetime-local` input capped at the current minute, since the API refuses future dates) and, for withdrawals, the channel they used. Sharing it keeps the fields reading and validating the same way across the three forms.
- `src/modules/returns/components/WithdrawalPanel.vue` — The returns section of an order page. It shows the EU "withdraw from contract" button and the cancel and return options the server says are still available. It also lists returns or withdrawals already opened on the order. The component does no counting of its own and never reads the withdrawal period. Everything it offers comes from `Order.actions.*` props and from `GET /returns/options`.
- `src/modules/returns/domain/enums.ts` — Re-exports the runtime enum constants that the Returns module's templates branch on, taken from the generated API (`@api`). A `.vue` file may not import `@api` directly, so this file acts as the module's entry point for those values. Siblings read them through the module barrel (`@/modules/returns`).
- `src/modules/returns/domain/remedy.ts` — Defines which remedies a faulty or wrong item can be given (per Directive 2019/771 Art. 13) and which returns offer a choice of remedy. It mirrors server rules so forms don't offer options the server will refuse. The server remains the authority.
- `src/modules/returns/domain/statement.ts` — Helpers for the day and channel a buyer stated a request or withdrawal, as staff enter them. A `datetime-local` field holds a local wall-clock string, while the API wants an ISO instant that is never in the future. This file converts in both directions and validates, so the three forms that ask for this share one implementation.
- `src/modules/returns/domain/whole-return.ts` — Provides a type guard that tells a full `Return` apart from a `ReturnListItem`. The store caches both under the same id, so a page that needs detail data has to check which one it is holding.
- `src/modules/returns/index.ts` — Public barrel of the `returns` module. It lists everything a sibling module may import from `returns`. Unused exports are allowed on purpose. An export nobody imports costs nothing, and a missing one pushes the next author to copy the logic.
- `src/modules/returns/module.ts` — Module manifest for the returns feature. It registers the module's routes, navigation entries, response schemas, locale loaders and a terms-page slot with the app's module registry. The module covers a customer's own returns, the staff queue that approves and receives them, and the EU withdrawal button. Its subdomain is `supporting`.
- `src/modules/returns/response-schemas.ts` — Declares the response-envelope schemas for every REST operation attributed to the `returns` backend module. The attribution comes from a generated route table, which is built from `x-module` stamps in `openapi.yaml`. It lets the module's contract validation be switched on or off with the module itself.
- `src/modules/returns/routes.ts` — Route table for the returns module. It defines three lazily loaded pages: the returns list, a staff queue over that same list, and the page for a single return. The default export is an array of `RouteRecordRaw` records, checked with `satisfies`. The app's module registry mounts it.
- `src/modules/returns/schemas.ts` — Zod field schemas for the returns forms. Error messages are i18n thunks (`error: () => translate(...)`), so they resolve at parse time. Length caps come from the generated contract constants in `@api/schemas`. Each form composes these fields with its own reactive rules, such as the reason list and the picked lines.
- `src/modules/returns/store.ts` — Pinia store (`useReturnsStore`) for the returns module. It provides a paginated search and a by-id read, built on the toolkit's `useStructureCrudApi`. It also adds hand-written actions for the endpoints that are moves rather than plain record edits: open (the withdrawal button), approve, decline, receive, record proof, close and cancel. Which move is available on a return comes from the server's `actions`, never from this store.
- `src/modules/returns/tests/cancel-remainder-dialog.spec.ts` — Vitest spec for `CancelRemainderDialog.vue`, the confirm step for cancelling the part of an order that has not shipped. It mounts the real dialog and checks what it displays (the server-computed refund), what each caller sends (buyer, staff, staff recording a buyer's withdrawal), and that a refusal stays inside the dialog.
- `src/modules/returns/tests/e2e/a11y.cy.ts` — Cypress accessibility sweep for the returns module. It declares the routes to audit and passes them to the shared `sweepA11y` helper. It is co-located with the module, so deleting the module also deletes its a11y coverage. `tests/cross-cutting/a11y-coverage.spec.ts` asserts that every routed module has one of these files.
- `src/modules/returns/tests/e2e/actions.cy.ts` — Cypress end-to-end spec for the returns module's failure path. It feeds one row into the shared `actionTable` runner. The row covers a buyer's withdrawal that gets a server fault. The expected outcome is that the withdraw button stays, an alert is shown, and a retry succeeds.
- `src/modules/returns/tests/record-withdrawal-dialog.spec.ts` — Vitest spec for `RecordWithdrawalDialog`, the dialog for recording a withdrawal the buyer stated outside the shop. It checks that a day and a channel are both required, that the day can't be in the future, and that the payload sent is an instant plus the channel. The store's `openReturn` is spied. The step-up prompt belongs to the http layer, so this file doesn't cover it.
- `src/modules/returns/tests/return-fixtures.ts` — Typed test-data factories for the returns module's unit tests. They build a full return and a returns-list row with sensible defaults. Each test overrides only the fields it cares about. The file's header says the factories are checked against the generated response schema, as the factories in `tests/support/unit/fixtures.ts` are.
- `src/modules/returns/tests/return-request-form.spec.ts` — Vitest component spec for `ReturnRequestForm.vue`, the returns form. It checks that the form asks before opening, sends only the ticked lines, always carries a reason, and never offers more than is left. The store's `openReturn` is spied, not run for real. The transport is left to `store.spec.ts`.
- `src/modules/returns/tests/return-staff-actions.spec.ts` — Vitest spec for the `ReturnStaffActions` component. It checks that the staff moves (approve, decline, receive, and so on) render from `Return.actions` alone, and that each move calls the returns store with the arguments the store expects. The store's methods are spied, so the HTTP transport is left to `store.spec.ts`.
- `src/modules/returns/tests/return-target-history.spec.ts` — Vitest spec for the "History" link on a return's page (`ReturnTarget.vue`). The link points to the audit log filtered on that return, and it is shown only to a caller who may read the audit log. It lives in its own file because `return-target.spec.ts` mocks the router away, while this link needs the real route table.
- `src/modules/returns/tests/return-target.spec.ts` — A Vitest component test for the `ReturnTarget` view when it opens over a row seeded from the returns list. A list item has no `lines`, so the test checks that only the summary shows until the full record arrives. The lines block and the staff moves (e.g. approve) appear only after that record lands.
- `src/modules/returns/tests/returns-list-view.spec.ts` — Vitest component spec for the returns list page (`ReturnsList.vue`), focused on the "proof of sending" filter. It checks that the URL parameters set by the to-do links (`returnsAwaitingGoods`, `returnsProofGoodsLate`) fill the select and the request. It also checks that a `false` filter counts as a narrowed list, and it covers the empty, load-failed and retry states.
- `src/modules/returns/tests/routes.spec.ts` — A Vitest spec that pins the `meta.access` (and `meta.can`) declared by each route in the returns module against a hard-coded table. It exists because a route that quietly loses its `meta.access` still renders and is simply open to everyone. Both access levels here need a session and nothing more: a customer reads their own returns, and which moves staff may make is `Return.actions`, never a route rule.
- `src/modules/returns/tests/schemas.spec.ts` — Vitest unit tests for the validation schemas in `src/modules/returns/schemas.ts`: the decline reason code, the decline message, and the return note. The length caps are imported from `@api/schemas` instead of being hardcoded, so a change to the API contract moves the tests with it.
- `src/modules/returns/tests/statement.spec.ts` — Vitest unit tests that pin the "stated day" rule used by the staff forms. Staff type a local `datetime-local` string, which becomes an instant, and that instant may never be in the future. The three staff forms share this rule, so it is tested once here.
- `src/modules/returns/tests/store.spec.ts` — Vitest unit tests for the returns Pinia store (`useReturnsStore`) running against a mocked HTTP transport (`orvalMutator`). They check what each store call sends (URL, body, headers), which return an `openReturn` call reports, and that staff moves replace the cached record with the server's answer. Request bodies are validated against the API contract's own request schemas, so drift in what the store sends fails in tests rather than as a 422 in production.
- `src/modules/returns/tests/withdrawal-panel.spec.ts` — Vitest component spec for `WithdrawalPanel.vue`. It checks that the withdrawal button appears only when the server allows it, asks for confirmation before acting, and reports the outcome. It also covers the returns form and the staff "record a withdrawal" flow. Store actions are spied, as in the sibling component specs. The transport layer is left to `store.spec.ts`.
- `src/modules/returns/views/ReturnTarget.vue` — The detail page for a single return. It shows the return's reason, status, creation time and (once the full record is loaded) postage, request details, remedy, refund, deductions, decline info and line items. Staff also get action controls. It loads the return by route id, forces one fresh read on arrival, and sends the user to the Error page if the record is missing or forbidden.
- `src/modules/returns/views/ReturnsList.vue` — The returns list page. It wires the returns store's paginated search to a filter form (status, reason, proof of sending, page size) and a pager. Customers and staff share the page, and the server decides which returns each one sees.

---
[[target-repo_INDEX|← target-repo index]]
