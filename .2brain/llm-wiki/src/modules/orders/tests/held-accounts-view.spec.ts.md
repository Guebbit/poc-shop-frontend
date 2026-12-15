---
source: src/modules/orders/tests/held-accounts-view.spec.ts
source_sha256: dc99dbbd94f74b152edff6e4a3cab89e7072ff46a621df94543bbe2a54252335
context_sha256: 4c7560a16a8d864334b51d9651a6fa0ef9aff16409ca007e71f2ccac78fa3000
generated_at: 2026-12-14T11:58:23.907591+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/held-accounts-view.spec.ts

## Purpose
Vitest component spec for the held-accounts page (`HeldAccounts.vue`). It covers the list of paused and flagged accounts, the two filters sent to the API, and the writes available to a user with `update:PurchaseHold` (replace a hold, lift a hold, mark a flagged account reviewed). It also checks that a read-only user sees rows but no write controls.

## Key elements
- `wireModulesIntoCore()`: called at import time to wire the modules into the core.
- `vi.mock('@api', …)`: keeps the real exports and replaces `listPurchaseHolds`, `placePurchaseHold` and `liftPurchaseHold` with mocks.
- `router`: a memory-history router built from `collectModuleRoutes(enabledModules)` under `/:locale`. The page links each row to its account's page.
- Fixtures:
  - `HELD`: an account with a staff hold ending far in the future (`LATER`).
  - `FLAGGED`: an account with `flaggedAt` and no hold.
  - `page(items)`: wraps rows in a `HeldAccountsResponse` envelope.
- `signIn(can)`: signs in a stub moderator via `signInForTest()`, sets the session viewer, and sets tenant abilities. `MANAGER` holds read and update on `PurchaseHold`.
- `mountPage()`: mounts the page with the router, Vuetify and i18n, and stubs `VDialog` so the dialog content renders inline.
- `beforeEach`: creates a fresh Pinia, resets the API mocks (list returns `[HELD, FLAGGED]`), loads the `en` locale, and navigates to `/en/sales/held-accounts`.
- Tests in `the held-accounts page`:
  - Rows show the hold and review flag.
  - The first request has no filters, and the two filters are sent once set and the form is submitted.
  - A reader sees no replace, lift or picker controls.
  - Lifting a hold calls `liftPurchaseHold('u1')` immediately, with no confirmation, and shows a "lifted" toast.
  - A flagged account shows "Mark as reviewed", which calls the same lift for `u2` and shows a "marked as reviewed" toast.
  - Replacing a hold through the dialog calls `placePurchaseHold('u1', …)` with `until` at `T23:59:59.999Z`.
  - A failed write shows an in-place error and keeps the rows.
- Tests in `… — a failed load`:
  - A rejected list read shows "Couldn't load this list. Try again." in the table.
  - A sign-out empties the rows without changing `pageCurrent` or calling `router.replace`.

## Relationships
- `src/modules/orders/views/HeldAccounts.vue`: the component under test, found through `data-test` hooks such as `list-row`, `row-lift-hold`, `row-replace-hold` and `held-account-picker`.
- `src/modules/orders/purchase-holds-store.ts`: `usePurchaseHoldsStore` is used to set the filter state and `pageCurrent` directly, and to assert on `pageCurrent`.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`.
- `tests/support/unit/fake-session.ts`: provides `signInForTest` and `signOutForTest`.

## Notes
- The "mark as reviewed" action goes through `liftPurchaseHold`, the same API call as lifting a hold. Only the button label and toast differ.
- The sign-out test spies on `router.replace` to confirm that clearing the rows does not rewrite the URL or reset the page.
- Dates are written so a hold reads as in force whatever the clock (`LATER` is in 2999).
