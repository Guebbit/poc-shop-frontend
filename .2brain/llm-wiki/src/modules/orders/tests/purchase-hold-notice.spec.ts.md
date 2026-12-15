---
source: src/modules/orders/tests/purchase-hold-notice.spec.ts
source_sha256: 5dc541083441f30a4eb32763dab08c160d0faf5d2af151549f97c7224dc78d54
context_sha256: 709dc27ca9e51f602ab42bacf557abb62ae655904d28205c70a0fbdb0d635276
generated_at: 2026-12-14T12:01:14.245459+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/purchase-hold-notice.spec.ts

## Purpose
Vitest spec for the `PurchaseHoldNotice` component. It checks the buyer-facing notice that explains why and until when checkout is paused. It covers the staff note, the optional contact link, the hidden state when no hold is in force, and reloading the hold record on request.

## Key elements
- **`hold`**: a `ref<PurchaseHold | undefined>` standing in for the store's hold. Each test sets it directly.
- **`load`**: a `vi.fn` mock loader that resolves immediately.
- **`vi.mock('../own-purchase-hold-store.ts')`**: replaces `useOwnPurchaseHoldStore` with a plain object `{ hold, load }`.
- **`vi.mock('pinia')`**: keeps the real module but overrides `storeToRefs` with an identity function. This works because the mocked store is already a plain object of refs.
- **`routerWith(withContact)`**: builds a memory-history router with a `Home` route. It adds a `Contact` route (`/contact`) only when `withContact` is true.
- **`mountNotice(withContact = true)`**: navigates to `/`, waits for the router, then mounts the component with the router, vuetify and i18n plugins.
- **`beforeEach`**: clears mocks, resets `hold` to `undefined` and loads the `en` locale.
- **Test cases**:
  - Nothing renders when there is no hold.
  - Nothing renders when the hold's `until` date is in the past.
  - An automatic hold (`repeated_cancellations`) shows the pause message, the cancelled/unpaid explanation, the "at most 7 days" text and what is still allowed. It shows no staff note.
  - A staff hold shows the note (`purchase-hold-note`) and a contact link (`purchase-hold-contact`) whose href contains `/contact?category=account`.
  - The contact link is absent when no `Contact` route exists.
  - `load` is called with no arguments on mount. After the `refreshSignal` prop changes to 1, it is called with `true`.

## Relationships
- Mounts `src/modules/orders/components/PurchaseHoldNotice.vue`. It finds elements through `data-test` attributes: `purchase-hold-notice`, `purchase-hold-note` and `purchase-hold-contact`.
- Calls `wireModulesIntoCore()` from `tests/support/unit/wire-modules.ts` at import time, before the mocks and mounting.
- Also uses the shared `@/i18n` (`i18n`, `loadLocale`) and `@/ui/vuetify` setup, and the `PurchaseHold` type from `@types`.

## Notes
- The tests assert on English text, so `loadLocale('en')` must finish before each test.
- The "passed hold" test uses a 2020 date and the active-hold tests use a 2999 date. The component therefore evidently compares `until` with the current time.
- The contact link's presence depends on whether the router has a route named `Contact`. The test comment says this route comes from the tasks module's page.
- The store module is mocked, so the real store is never used.
- The tests return promises rather than using `async`/`await`.
