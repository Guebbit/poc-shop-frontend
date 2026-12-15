---
source: src/modules/cart/components/MergeReportAlert.vue
source_sha256: 97494ad8879a6846310f352b3a26a39af5c6a3d7e87b814c1088c3dfbcc30d15
context_sha256: 910c8a0649387649bf02875c3016a73f45055a6108d2b88a591bd6d7a89ea498
generated_at: 2026-12-14T10:48:26.750515+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/components/MergeReportAlert.vue

## Purpose
Cart-page alert shown after a guest cart is merged into the account's cart. It lists the lines that need attention: quantities that differ from what the guest chose, lines where stock was held back, products that cannot be bought, and products that could not be added. Each line names the product, the quantity requested and the quantity the cart now holds. It is an inline, closable alert tied to this screen. It is not a toast or a bell notification, and it goes away when the shopper closes it.

## Key elements
- **`mergeReport`** (from `storeToRefs(useCartStore())`): the reactive list of changed lines. The alert renders only when it is non-empty (`v-if="mergeReport.length > 0"`).
- **`cartStore.dismissMergeReport()`**: called on the alert's `@click:close`.
- **`useProductLines()`**: supplies `loadProducts` and `productOf`, used to read product titles and purchasability. Products the merge could not add are not in the cart, so the cart page's own read does not cover them.
- **`REASON_KEYS`**: maps each `MergeLineReason` (`summed`, `capped`, `cart_full`, `removed`) to a literal i18n key. Literal keys let a translation check see every one.
- **`titleOf(productId)`**: returns the product title, or `cart-page.merge-alert-unknown-product` when the product can't be read.
- **`watch(mergeReport, …, { immediate: true })`**: loads products for the report's ids. A failed load is swallowed, and the lines then show the generic label.
- **Template**: a `v-alert` (`type="info"`, `variant="tonal"`, `closable`, `data-test="cart-merge-report"`) with one `<li>` per line. Each `<li>` carries `data-reason`, `data-kind` and `data-test="cart-merge-report-line"`. It prints the line text, the reason sentence if `line.reason` is set, and a `v-chip` marker chosen by `mergeReportKind(line)`:
  - `'short'`: a chip (`data-test="cart-merge-report-short"`) with `cart-page.stock-short-marker`, plus short advice text.
  - `'sold-out'`: a chip (`data-test="cart-merge-report-sold-out"`) reading `product-lines.unavailable` if `productOf(...).purchasable === false`, otherwise `product-lines.out-of-stock`, plus sold-out advice text.

## Relationships
- **`src/modules/cart/store.ts` (`useCartStore`)**: source of `mergeReport` and the `dismissMergeReport` action.
- **`src/modules/cart/domain/index.ts`**: provides `mergeReportKind`, which classifies each line for the `data-kind` attribute and the chip choice.
- **`@/modules/products` (`useProductLines`)**: product join used for titles and purchasability.
- **`@types`**: supplies the `MergeLineReason` type.
- **`src/modules/cart/components/SignedInCart.vue`** and **`src/modules/cart/index.ts`**: graph neighbors. Nothing in this file shows how they use it.
- **`src/modules/cart/tests/merge-report-alert.spec.ts`**: the spec for this component.

## Notes
- The whole alert is one polite live region (`role="status"`), overriding Vuetify's default assertive `alert` role. This avoids a screen reader announcing the merge once per line. The chips deliberately have no role of their own.
- The short and sold-out markers are text chips, not colour alone.
- Lines are keyed by `productId`.
- The module doc refers to `docs/modules/cart-guest.md` for the wider guest-cart behavior.
