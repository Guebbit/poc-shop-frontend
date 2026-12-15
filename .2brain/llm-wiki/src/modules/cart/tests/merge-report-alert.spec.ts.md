---
source: src/modules/cart/tests/merge-report-alert.spec.ts
source_sha256: cdf48bcebffd1c6bd15ba96b8c49f1bd65d6e25b1a552afd7b2b4a94515e665f
context_sha256: 2e05f5bcf7ba5f9a7e450a81788f5228afb9812015d975bce51373a3343f5c8c
generated_at: 2026-12-14T11:03:41.637198+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/merge-report-alert.spec.ts

## Purpose
Vitest and Vue Test Utils spec for the `MergeReportAlert` component in isolation. It checks that the alert shows nothing until a cart merge changed something. After that it lists each changed, short or gone line with the product name, the quantity requested and the quantity the cart holds. A short line is marked and the shopper is told to lower it, and no stock number is ever printed. The shopper can dismiss the alert, and it is a single polite live region. The products lookup is the real composable over the real products store, with only its network read stubbed.

## Key elements
- `wireModulesIntoCore()`: called at module load to register the modules before the tests run.
- `catalogue`: a per-test map of product id to `Product` that the stubbed read answers from. `beforeEach` resets it to `p1` ("Blue mug") and `p2` ("Red plate"), creates a fresh Pinia and loads the `en` locale.
- `mountAlert(report)`: spies on product reads with `spyOnProductReads()`, and the stub seeds matching catalogue products into the products store. It sets `cart.mergeReport`, mounts the component with the vuetify and i18n plugins attached to `document.body`, flushes promises, and returns `{ cart, read }`.
- `aLine(line)`: builds a `MergeReportLine` with defaults `requested: 2, resulting: 2`.
- `lineTexts()`: returns the whitespace-collapsed text of every `[data-test=cart-merge-report-line]`.
- Test groups:
  - **what it shows**:
    - Absent when the report is empty.
    - Per-line text: "Name: you chose N, your cart now has M."
    - Reason wording for `summed`, `capped`, `removed` and `cart_full`.
    - `data-kind` values `short`, `gone` and `changed`.
    - The short marker "Not enough in stock", the hint "Only that many could be added." and no digits beyond the two quantities.
    - A gone product is never marked short, even when the warning flag is present.
    - The products read is called with the ids named, including ones the cart no longer holds.
    - Italian translations.
    - A generic "A product" fallback when the title is unknown or the read rejects.
    - A re-read and re-render when a newer merge replaces `mergeReport`.
  - **closing it**: clicking `button[aria-label="Dismiss"]` empties `cart.mergeReport` and removes the alert.
  - **for assistive technology**: the root has `role="status"` and contains no nested `[role]` or `[aria-live]` elements. The alert is titled and its close button has a name. The visible part of the spec also imports `axeViolations`, but its use falls past the end of the excerpt.

## Relationships
- `src/modules/cart/components/MergeReportAlert.vue`: the component under test, mounted directly.
- `src/modules/cart/store.ts`: `useCartStore` supplies `mergeReport`, which the tests set and read back.
- `src/modules/cart/domain/index.ts`: supplies the `MergeReportLine` type for the report lines.
- `src/modules/cart/domain/merge-report.ts`: no direct import in the visible portion. It is presumably where the line shape and its kinds and reasons are defined.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`.
- `tests/support/unit/axe.ts`: provides `axeViolations`, imported for accessibility checks.
- `src/modules/cart/tests/cart-view.spec.ts`: a sibling spec, not imported here.
- Outside the listed neighbors, it uses the products module test helpers `seedProducts`, `spyOnProductReads` and `aProduct`, plus `@/i18n` and `@/ui/vuetify`.

## Notes
- Locale tests set `i18n.global.locale.value = 'it'` and restore it to `'en'` at the end of the test. If an assertion fails first, the restore is skipped and the locale leaks into later tests. `beforeEach` reloads `en` but does not reset the active locale.
- The "products read fails" test mounts the component itself rather than using `mountAlert`, because it needs a rejecting stub.
- The `wrapper` is declared as auto-unmounted after each case, but the unmount hook is not in the visible excerpt.
