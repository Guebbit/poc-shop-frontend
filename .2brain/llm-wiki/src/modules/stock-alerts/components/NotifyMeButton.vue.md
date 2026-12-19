---
source: src/modules/stock-alerts/components/NotifyMeButton.vue
source_sha256: 5a545fc0741c5559f824ef7bc5b9a08137c708d0f32b0701db4b610d852d8e6f
context_sha256: 7df236786e9ad68d2d973f97d9f6539727d71b209dbc1c0f63866c674b258d30
generated_at: 2026-12-19T11:47:57.249403+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stock-alerts/components/NotifyMeButton.vue

## Purpose
A "Notify me" button for a product. The stock-alerts module's manifest contributes it to the `product-actions` slot. The products module owns the page and card and never imports it. A signed-in shopper sees it only when the product can't be ordered (sold out or off sale). After a request is made, the button reads "you'll be told" and lets the shopper cancel.

## Key elements
- **Prop `product: Product`**: the product the shopper wants to hear about.
- **`offered()`**: true when `availabilityOf(product.id)?.availability === 'out_of_stock'`. If availability is orderable or not yet known, the button isn't offered.
- **`handleToggle()`**: clears any error, then calls `alerts.cancel(product.id)` if the product is already asked, or `alerts.ask(product.id)` if not. A rejection goes to `reportError`.
- **`useBlockingError()`**: supplies `error`, `reportError` and `clearError`. A failure blocks only this button, in place, through `InlineErrorAlert` (`data-test="notify-me-error"`).
- **`onMounted`**: if `isAuth` is true, calls `alerts.ensureStockAlerts()` so the button knows what was already asked.
- **Template**: a `v-btn` (`data-test="notify-me"`, tonal, `secondary` colour once asked, disabled while `loading`) with a `Bell` icon. The label is `notify-me.button-told` when asked and `notify-me.button` otherwise.

## Relationships
- **`../store` (`src/modules/stock-alerts/store.ts`)**: `useStockAlertsStore` provides `isAsked`, `ask`, `cancel`, `ensureStockAlerts` and the `loading` flag. The `loading` flag disables the button and guards against double-clicks.
- **`src/modules/stock-alerts/index.ts`**: the module entry point. Per the file's doc comment, the module's manifest contributes this component to the `product-actions` slot.
- **`src/modules/stock-alerts/tests/notify-me-button.spec.ts`**: the spec for this component.
- **`src/infrastructure/locale-overrides.ts`**: a graph neighbour. This file doesn't reference it directly. It most likely relates to the `notify-me.*` translation keys used here.
- **External dependencies**: `useSessionStore` (`isAuth`), `availabilityOf` from `@/modules/products`, `useBlockingError`, `InlineErrorAlert`, and `vue-i18n`.

## Notes
- The button renders when `isAuth && (offered() || alerts.isAsked(product.id))`. A shopper who already asked still sees it, so they can cancel, even after the product is back in stock.
- Guests never see the button and never trigger the `ensureStockAlerts()` read.
- `ensureStockAlerts()` is shared, so a grid of cards costs one read. A comment in the file says it never rejects and toasts a failure once, which is why the call is `void`ed.
- `loading` comes from the shared store, so every instance of the button is disabled while any alert call is in flight.
