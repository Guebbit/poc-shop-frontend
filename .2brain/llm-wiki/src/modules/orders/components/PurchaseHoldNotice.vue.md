---
source: src/modules/orders/components/PurchaseHoldNotice.vue
generated_at: 2026-12-14T11:51:17.846289+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/components/PurchaseHoldNotice.vue

## Purpose
A Vue single-file component that tells the signed-in buyer their checkout is paused. It shows the reason, the end date, any staff note, and a way to contest the hold (the file cites GDPR Art. 22(3)). It renders nothing when no hold is in force. It loads the buyer's own record itself, so host pages need no hold logic.

## Key elements
- **Named script block**: a plain `<script lang="ts">` that sets `name: 'PurchaseHoldNotice'`. The name is for devtools and `<KeepAlive>`, because `<script setup>` can't declare one.
- **`refreshSignal?: number` prop**: a counter the page raises, for example after a refused checkout. Any change forces a reload that bypasses the cache (`store.load(true)`). The value itself is meaningless.
- **`hold` (computed)**: the stored hold, or `undefined` if `until` is no longer in the future. The client re-checks the date because the API answer may be older than the page.
- **`hasContact` (computed)**: true if the router has a route named `Contact`.
- **`onMounted`**: calls `store.load()` once, from cache if present. Load errors are swallowed.
- **Template**: a `v-alert` (warning, tonal, `data-test="purchase-hold-notice"`) containing:
  - a title;
  - a reason message chosen by the key `purchase-hold-notice.reason-${hold.reason}`, with the formatted `until` date;
  - the staff note, only if one exists (`data-test="purchase-hold-note"`);
  - a "still allowed" line;
  - a contest line, plus a "contact us" `RouterLink` (`data-test="purchase-hold-contact"`) to `Contact` with `query.category = 'account'`. The link is built with `routerLinkI18n` and appears only when `hasContact` is true.

## Relationships
- `src/modules/orders/own-purchase-hold-store.ts` supplies `useOwnPurchaseHoldStore`. The component reads `hold` through `storeToRefs` and calls `load()` and `load(true)`. The store holds the buyer's record as `GET /account` returned it.
- `src/modules/orders/index.ts` is a neighbor in the module graph. The header says the component is mounted through the `profile-sections` and `cart-notices` slots rather than imported by pages.
- `src/modules/orders/tests/purchase-hold-notice.spec.ts` is the component's spec file.

## Notes
- The `Contact` route comes from the `tasks` module. When that module isn't in the build, the contest text shows with no link.
- The `lg:col-span-2` class assumes a two-column grid in the parent slot.
- The reason text relies on translation keys existing for every `hold.reason` value.
- It also depends on `routerLinkI18n` (`@/i18n/router-link.ts`), `formatDateTime` (`@/infrastructure/utils/formatters.ts`), `vue-i18n`, and `vue-router`.
