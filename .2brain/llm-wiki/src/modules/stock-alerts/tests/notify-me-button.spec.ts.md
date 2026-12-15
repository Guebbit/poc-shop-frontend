---
source: src/modules/stock-alerts/tests/notify-me-button.spec.ts
source_sha256: 90edec5a0c7f2b44b1477dd6da58b1cd9e9a7b56ab8f1287d38ecbbef18f45e8
context_sha256: 7745972aa45d96bdf5e86acf702916ccc754d1a5a5df72de8df0ddef5199a516
generated_at: 2026-12-14T12:57:25.118075+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stock-alerts/tests/notify-me-button.spec.ts

## Purpose
Vitest spec for the "Notify me" button that the stock-alerts module contributes to the `product-actions` slot. It checks when the button appears (signed-in visitor, product not orderable) and what clicking it does: ask for a restock alert, cancel an open one, or show an error when the write fails.

## Key elements
- `signIn()` – calls `signInForTest()` and sets `session.viewer` to a customer on `useSessionStore()`, because the button only exists for a signed-in visitor.
- `mountButton(product, asked, availability)` – the main helper.
  - Records availability with `recordAvailability` (default `'out_of_stock'`; `null` skips the record, which simulates a read that hasn't landed).
  - Seeds `useStockAlertsStore().items` from the `asked` ids.
  - Stubs `ensureStockAlerts` with `vi.spyOn` so no fetch happens.
  - Mounts `NotifyMeButton` with the Vuetify and i18n plugins.
  - Returns `{ alerts, wrapper }`.
- `beforeEach` – clears availability, activates a fresh Pinia, and loads the `en` locale.
- Test cases in `describe('the notify-me button')`:
  - Renders nothing for a guest.
  - Not offered when availability is `in_stock`, `preorder` or `backorder` (`it.each`).
  - Offered when sold out.
  - Offered when `purchasable: false`, which the server also calls `out_of_stock`.
  - Not offered until availability is known.
  - Clicking calls `ask('p1')`, and the label then reads "You'll be told".
  - With an already-open request, clicking calls `cancel('p1')`, even if the product is now `in_stock`.
  - If `ask` rejects, an element with `[data-test=notify-me-error]` appears.

## Relationships
- `src/modules/stock-alerts/components/NotifyMeButton.vue` – the component under test. It is found through `[data-test=notify-me]` and `[data-test=notify-me-error]`.
- `src/modules/stock-alerts/store.ts` – supplies `useStockAlertsStore`. The spec seeds `items` and spies on `ask`, `cancel` and `ensureStockAlerts`.
- `tests/support/unit/wire-modules.ts` – `wireModulesIntoCore()` runs at module load, so the module's contributions are wired into the core.
- `tests/support/unit/fake-session.ts` – `signInForTest()` is used by `signIn()`.
- `src/modules/cart/tests/guest-cart.property.spec.ts` – no direct interaction is visible in this file.

## Notes
- Availability comes from the products module (`recordAvailability` / `clearAvailability`) and the `aProduct` fixture. The button reads it rather than fetching it.
- The cancel case shows that an open request keeps the button visible after the product becomes orderable.
- `ask` and `cancel` are mocked, so the store's real network behavior is not covered here.
