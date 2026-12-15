---
source: src/modules/stock-alerts/components/NotifyMeButton.vue
generated_at: 2026-12-14T12:55:52.896151+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stock-alerts/components/NotifyMeButton.vue

## Purpose
A "Notify me" button for a product. The stock-alerts module's manifest contributes it to the `product-actions` slot. The products module owns the page and card and never imports it. A signed-in shopper sees it only where the product can't be ordered (sold out or off sale). Once they've asked, it reads "you'll be told" and lets them cancel. A failed request blocks only this button, in place.

## Key elements
- **Prop `product: Product`**: the product the shopper wants to hear about.
- **`offered()`**: true when `availabilityOf(product.id)?.availability === 'out_of_stock'`. Unknown availability and orderable products are not offered the button.
- **`handleToggle()`**: clears the error, then calls `alerts.cancel(product.id)` if the product is already asked, otherwise `alerts.ask(product.id)`. A rejection goes to `reportError`.
- **`onMounted` hook**: if the shopper is signed in (`isAuth`), calls `alerts.ensureStockAlerts()` to load what was already asked. The read is shared, so a grid of buttons costs one read.
- **Template**:
  - It renders only when `isAuth && (offered() || alerts.isAsked(product.id))`.
  - A tonal `v-btn` with a `Bell` icon (`data-test="notify-me"`). It uses the `secondary` color and the "told" label when asked, and the default label otherwise.
  - The button is disabled while `loading` is true.
  - An inline error alert (`data-test="notify-me-error"`) shows the error message.

## Relationships
- **`src/modules/stock-alerts/store.ts` (`useStockAlertsStore`)**: supplies `isAsked`, `ask`, `cancel`, `ensureStockAlerts` and the `loading` flag. `loading` is the in-flight guard against double-clicks.
- **`src/modules/stock-alerts/index.ts`**: the module entry. The header comment says the module's manifest contributes this component to the `product-actions` slot.
- **`src/modules/stock-alerts/tests/notify-me-button.spec.ts`**: the component's spec.
- **`src/infrastructure/locale-overrides.ts`**: a graph neighbor. The component doesn't import it. It uses the translation keys `notify-me.button` and `notify-me.button-told` via `vue-i18n`.

## Notes
- Once a product is asked, the button stays visible even if it is no longer out of stock, so the shopper can still cancel.
- `loading` comes from the store and is shared. Any in-flight alert call disables every `NotifyMeButton` on the page, not just the one clicked.
- Errors are local to each button. The shared `ensureStockAlerts` read doesn't use this error path. An ESLint comment says it never rejects and toasts a failure once.
- Availability comes from `availabilityOf` in the products module. The component imports from it, but the products module doesn't import the component.
