---
source: src/modules/orders/components/PurchaseHoldNotice.vue
source_sha256: 95928a127514a622d197e697ae5abb2724a86b29796c93cb3d01912d2cfdca01
context_sha256: 76c535e80b34a65535480ebc12136154f7bf020431f945baa5190f81c154cb9a
generated_at: 2026-12-19T11:32:46.823803+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/components/PurchaseHoldNotice.vue

## Purpose
A warning banner telling the signed-in buyer that checkout is paused for their account. It shows the reason, the end date, any staff note, and how to contest the hold (GDPR Art. 22(3)). It renders nothing when no hold is in force. It loads the buyer's own hold record itself, so pages that mount it need no hold logic.

## Key elements
- **Named script block**: a plain `<script>` that exports `name: 'PurchaseHoldNotice'`. This gives devtools and `<KeepAlive>` a stable name, because `<script setup>` can't declare one.
- **`refreshSignal?: number` prop**: a counter the page raises to force a reload, for example after a refused checkout. Any change triggers the reload. The value itself means nothing.
- **`store`** (`useOwnPurchaseHoldStore`): supplies the buyer's `hold`, as `GET /account` returned it.
- **`hold` (computed)**: the stored hold if its `until` date is still in the future, otherwise `undefined`. The date is re-checked client-side because the response may be older than the page.
- **`hasContact` (computed)**: `router.hasRoute('Contact')`. It is true only when the build ships a contact page.
- **`watch` on `refreshSignal`**: calls `store.load(true)` to bypass the cache. Errors are swallowed.
- **`onMounted`**: calls `store.load()` once, using the cache if it is populated. Errors are swallowed.
- **Template**: a `v-alert` (warning, tonal, `data-test="purchase-hold-notice"`) with these parts:
  - a title
  - a reason message from the i18n key `purchase-hold-notice.reason-${hold.reason}`, with the formatted `until` date
  - the optional `hold.note` (`data-test="purchase-hold-note"`)
  - a "still allowed" line
  - a contest line, with a `RouterLink` to the `Contact` route (`query: { category: 'account' }`, `data-test="purchase-hold-contact"`) when that route exists

## Relationships
- `src/modules/orders/own-purchase-hold-store.ts`: the only data source. The component reads `hold` and calls `load()` on it.
- `src/modules/orders/index.ts`: the orders module entry. Per the file header, the notice is mounted through the `profile-sections` and `cart-notices` slots and never imported by pages directly.
- `src/modules/orders/tests/purchase-hold-notice.spec.ts`: the spec for this component. The `data-test` attributes are the likely hooks.

## Notes
- The `Contact` route belongs to the `tasks` module, so the contact link is optional. The "contest" text still shows without it.
- The reason text is chosen by a dynamic i18n key, so each `hold.reason` value needs a matching `purchase-hold-notice.reason-*` translation.
- The root `v-alert` has the class `lg:col-span-2`, so it assumes a two-column grid parent at the `lg` breakpoint.
