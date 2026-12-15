---
source: src/modules/payments/tests/dispute-banner.spec.ts
source_sha256: 1238b89da57d85cac56541fcebb00990a35ed191053e9a9a0ac70074ef527d64
context_sha256: 6b2601a5e67571b4922245dc6d997a9d2ab9f3188fc90e0a39a46c50b6f797f1
generated_at: 2026-12-14T12:13:03.403728+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/dispute-banner.spec.ts

## Purpose
Vitest unit spec for the `DisputeBanner` and `OrderDisputes` components. It checks how a dispute (a chargeback or inquiry raised by the buyer's bank) is shown to staff: kind, status, reason, amount, evidence deadline, and the link to the provider's dashboard. The module doc comment says the server decides who sees `disputes`, and the banner renders whatever it is given.

## Key elements
- `aDispute(overrides)`: factory for a `Dispute`. The default is an open `chargeback` with status `needs_response`, reason `product_not_received`, 40.00 EUR, and `fundsWithdrawn: true`.
- `mountBanner(disputes)`: mounts `DisputeBanner` with the `disputes` prop and the vuetify and i18n plugins.
- `beforeEach`: sets a fresh active Pinia and awaits `loadLocale('en')`.
- `describe('DisputeBanner')` cases:
  - Renders nothing for an empty list.
  - Shows the title, status text, amount (`€40.00`) and reason text.
  - Shows days left to answer ("2 days left to answer") or how late the deadline is ("The deadline passed 2 days ago"). Both are computed from `Date.now()`.
  - Shows the "refunds paused" marker only for an open chargeback, not for an `inquiry` or a decided (`won`) dispute. The `won` status reads "Decided in the shop's favour".
  - Hides the deadline when the status is `under_review`, even if `evidenceDueBy` is set.
  - Shows the dashboard link only for an `https` URL. The link carries `rel="noopener noreferrer"`, and a `javascript:` URL gets no link.
- `describe('OrderDisputes')`: sets the payments store's `payment` field with `orderId: 'o1'` and one dispute. It expects the banner for `orderId: 'o1'` and none for `'o2'`.

Selectors are `data-test` attributes such as `dispute-banner`, `dispute-dp_1`, `dispute-title`, `dispute-status`, `dispute-due`, `dispute-refunds-paused` and `dispute-dashboard`.

## Relationships
- `src/modules/payments/components/DisputeBanner.vue`: the component under test. It receives `disputes` as a prop.
- `src/modules/payments/components/OrderDisputes.vue`: the component under test. It takes an `orderId` prop, and the test expects it to show disputes only when the store's current payment matches that order.
- `src/modules/payments/store.ts`: `usePaymentsStore` is used to set the store's `payment` directly for the `OrderDisputes` test.
- `src/modules/payments/tests/payment-fixtures.ts`: `aPayment` builds the payment, with `orderId` and `disputes` overridden.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called once at import time, before the tests run.

## Notes
- The deadline test offsets the date by an extra hour (`2 * 86_400_000 ∓ 3_600_000`). This keeps the rounded day count at 2 despite small timing drift.
- Text assertions depend on the English locale, loaded in `beforeEach`.
