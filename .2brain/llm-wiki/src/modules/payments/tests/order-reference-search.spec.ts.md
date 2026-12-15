---
source: src/modules/payments/tests/order-reference-search.spec.ts
source_sha256: 315c344e1e7943ac3030adaf2508c0034bfbf112a49f37ab59929429281fdfec
context_sha256: 1114f309c9017724203567c3c0ab00602e908a28bd3141227d5f030bb6cd23ce
generated_at: 2026-12-14T12:14:46.475584+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/order-reference-search.spec.ts

## Purpose
Vitest unit spec for the `OrderReferenceSearch` component. It mounts the real component with the real i18n and Vuetify, and spies on the payments store's `findOrderIdByReference` read. It checks that the component only emits the found order's id (`found`) and shows inline feedback. Navigating to `OrderEdit` is left to the host, which the header comment says is covered in `orders-list-view.spec.ts`.

## Key elements
- `mountSearch()` mounts `OrderReferenceSearch` with the `vuetify` and `i18n` plugins.
- `inlineMessage(wrapper)` uses `vi.waitFor` to wait for `[data-test=order-reference-search-error]` to render. The refusal cases use it.
- `beforeEach` sets a fresh Pinia and awaits `loadLocale('en')`.
- Test cases:
  - **Match:** the store spy resolves `'order-1'`. The component calls the store with the typed reference, emits `found` with `[['order-1']]`, and clears the input.
  - **No match:** the spy resolves `undefined`. Nothing is emitted, and the inline message appears with the `text-warning` class.
  - **Retyping:** the inline message disappears once the input changes again.
  - **Real failure:** the spy rejects with `aProblem(500, ...)`. Nothing is emitted, and the inline message appears with the `text-error` class. The test title says this is inline, not a toast.
  - **Blank field:** the submit button has a `disabled` attribute.

## Relationships
- `src/modules/payments/components/OrderReferenceSearch.vue`: the component under test. The spec drives it through `data-test` selectors (`order-reference-search-input`, `-submit`, `-error`) and its `found` event.
- `src/modules/payments/store.ts`: `usePaymentsStore().findOrderIdByReference` is replaced with spies. The store itself is real, on a fresh Pinia.
- `tests/support/unit/fixtures.ts`: supplies `aProblem`, which builds the 500 error for the failure case.

## Notes
- The tests are written as returned promise chains, not `async/await`.
- The file follows the same pattern as `record-offline-payment-form.spec.ts`, per the header comment.
- The `payments` module declares no `dependsOn` reach into `orders`. That is why the component emits an id instead of navigating.
