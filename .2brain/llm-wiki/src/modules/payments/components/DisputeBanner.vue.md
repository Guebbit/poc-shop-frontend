---
source: src/modules/payments/components/DisputeBanner.vue
source_sha256: 368f61bea427b2c7932b2a326b9e598c2e109194c5e938f6f3e41f2f0a5219bb
context_sha256: 62874d624ae95c116fe318133ba527975dbc0d4ae5101d3c07028ad35b64ab34
generated_at: 2026-12-14T12:06:34.342079+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/components/DisputeBanner.vue

## Purpose
Renders one alert per payment dispute (chargeback or inquiry) for staff viewing a payment. Each alert shows the dispute's kind, status, amount, reason, evidence deadline and a link to the provider's dashboard, where the shop responds. The page sends no evidence itself. The component renders whatever it receives: the server only sends `disputes` to callers holding `display:Payment`.

## Key elements
- **Props**: `disputes: readonly Dispute[]` is the payment's disputes, oldest first. An empty list renders nothing (the root `v-if` is `rows.length > 0`).
- **Named script block**: a plain `<script>` exports `name: 'DisputeBanner'`, so devtools and `<KeepAlive>` see a stable name alongside `<script setup>`.
- **`deadlineOf(dueBy)`**: computes the whole days left with `Math.ceil` against `Date.now()`. It returns `{ overdue, text }` using the i18n keys `dispute-banner.due-left` or `dispute-banner.due-over`. The count is computed in the page because it changes daily while the row does not.
- **`isOpen(dispute)`**: true when the status is `needs_response` or `under_review`.
- **`dashboardOf(dispute)`**: returns `dashboardUrl` only if it starts with `https://`, otherwise `undefined`. This keeps `javascript:` links out of the anchor.
- **`rows`** (computed): maps each dispute to `{ dispute, open, pausesRefunds, deadline, dashboard }`.
  - `pausesRefunds` is true only for an open `chargeback`.
  - `deadline` is set only when `evidenceDueBy` exists and the status is `needs_response`.
- **Template**: one `v-alert` per row, keyed by `disputeRef`. It is `warning` when open and `info` otherwise. Each alert shows:
  - title (`title-<kind>`)
  - status (`status-<status>`)
  - amount (via `formatCurrency`)
  - reason (`reason-<reason>`)
  - the due date (via `formatDateTime`) and the deadline text, styled `text-error` when overdue
  - a "refunds paused" note
  - the dashboard link (`target="_blank"`, `rel="noopener noreferrer"`)

## Relationships
- Its graph neighbors are `src/modules/payments/components/OrderDisputes.vue`, `src/modules/payments/components/PaymentDrawer.vue`, `src/modules/payments/index.ts` and `src/modules/payments/tests/dispute-banner.spec.ts`. The file content does not show how the first three use it, so this page does not describe that.
- The spec file likely covers it. The component exposes these `data-test` hooks: `dispute-banner`, `dispute-<ref>`, `dispute-title`, `dispute-status`, `dispute-due`, `dispute-refunds-paused` and `dispute-dashboard`.

## Notes
- Translation keys are built dynamically from `kind`, `status` and `reason` (`title-${kind}`, `status-${status}`, `reason-${reason}`). A new enum value on the server needs a matching locale entry.
- Both `due-left` and `due-over` pass the day count twice: once as a named `count` and once as the plural argument.
- The "refunds paused" message applies to open chargebacks only, not to inquiries.
- There is no role check in the component. Visibility is enforced by the server's decision to send `disputes`.
