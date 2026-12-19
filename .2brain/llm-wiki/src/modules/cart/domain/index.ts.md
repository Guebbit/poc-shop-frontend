---
source: src/modules/cart/domain/index.ts
source_sha256: 1a2a8e934b2f5db53aa1a27fa47ad1308537f7a384ea44721048d9292bd1d2e6
context_sha256: e9df2cc3b0cd600f8a78eae58f38e9be97c41c54e17491c8ec1f57a1af340513
generated_at: 2026-12-19T11:20:53.493683+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/domain/index.ts

## Purpose
Public barrel for the cart module's domain layer. It re-exports the pure rules and types from the sibling domain files, so callers import from one entry point. The module doc says this layer is lint-guaranteed free of Vue, Pinia, axios and every tier.

## Key elements
- **Quantity rules** (`./quantity`): `MIN_LINE_QUANTITY`, `clampToAvailable`, `steppedQuantity`.
- **Checkout errors** (`./checkout-errors`): `classifyCheckoutError`, plus the types `CheckoutErrorVerdict`, `CheckoutShortfallLine`, `MissingRateCartLine` and `UnavailableCartLine`.
- **Checkout attempt** (`./checkout-attempt`): `checkoutFingerprint`.
- **Empty cart** (`./empty-cart`): `emptyCart`.
- **Expected total** (`./expected-total`): the type `ExpectedTotal`.
- **Guest cart** (`./guest-cart`):
  - Limits: `MAX_GUEST_LINES`, `MAX_GUEST_LINE_QUANTITY`.
  - Line operations: `addGuestLine`, `removeGuestLines`, `setGuestLineQuantity`, `subtractGuestLines`, `guestCartQuantity`.
  - Parsers: `parseGuestCart`, `parseStoredGuestCart`, `parseMergeAttempt`.
  - Types: `GuestCartLine`, `MergeAttempt`.
- **Merge report** (`./merge-report`): `changedMergeLines`, `mergeReportKind`, plus the types `MergeReportKind` and `MergeReportLine`.
- **Stock poll** (`./stock-poll`): `stockPollIntervalMs`.

## Relationships
- The barrel re-exports from the sibling domain files `quantity`, `checkout-errors`, `checkout-attempt`, `empty-cart`, `expected-total`, `guest-cart` and `merge-report`. It also re-exports from `stock-poll`, which is not in the neighbor list.
- The other neighbors sit outside the domain layer. They are the components `GuestCart.vue`, `SignedInCart.vue` and `MergeReportAlert.vue`, the composables `use-cart-stock-poll`, `use-checkout-refusals`, `use-guest-cart` and `use-line-quantity`, and `checkout-attempt-storage.ts`. They are linked to this file in the dependency graph. The barrel's own comment says callers import the domain rules from it.

## Notes
- The file contains only re-exports and no logic of its own. A new domain rule has to be exported here to be reachable from the barrel.
- Types are exported with `export type`, so they are erased at runtime.
