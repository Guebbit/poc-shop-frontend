---
source: src/modules/cart/domain/index.ts
source_sha256: 67621b8db6fe876348247e473afcb75928f02e55624cd103d0a4fb52ac080ed8
context_sha256: e9df2cc3b0cd600f8a78eae58f38e9be97c41c54e17491c8ec1f57a1af340513
generated_at: 2026-12-14T10:51:12.286854+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/domain/index.ts

## Purpose
Public barrel for the cart module's domain layer. It re-exports the pure rules and types so callers import from one place. The module doc says this layer is lint-guaranteed free of Vue, Pinia, axios and every tier (see `docs/understand/domain-layer.md`).

## Key elements
- **Quantity rules** (`./quantity`): `MIN_LINE_QUANTITY`, `clampToAvailable`, `steppedQuantity`.
- **Checkout errors** (`./checkout-errors`): `classifyCheckoutError`, plus the types `CheckoutErrorVerdict`, `CheckoutShortfallLine` and `UnavailableCartLine`.
- **Checkout attempt** (`./checkout-attempt`): `checkoutFingerprint`.
- **Empty cart** (`./empty-cart`): `emptyCart`.
- **Expected total** (`./expected-total`): type `ExpectedTotal`.
- **Guest cart** (`./guest-cart`):
  - Constants: `MAX_GUEST_LINES`, `MAX_GUEST_LINE_QUANTITY`.
  - Line operations: `addGuestLine`, `removeGuestLines`, `setGuestLineQuantity`, `subtractGuestLines`.
  - Quantity: `guestCartQuantity`.
  - Parsers: `parseGuestCart`, `parseStoredGuestCart`, `parseMergeAttempt`.
  - Types: `GuestCartLine`, `MergeAttempt`.
- **Merge report** (`./merge-report`): `changedMergeLines`, `mergeReportKind`, plus the types `MergeReportKind` and `MergeReportLine`.
- **Stock poll** (`./stock-poll`): `stockPollIntervalMs`.

## Relationships
- Re-exports from the sibling domain files `quantity.ts`, `checkout-errors.ts`, `checkout-attempt.ts`, `empty-cart.ts`, `expected-total.ts`, `guest-cart.ts` and `merge-report.ts`. It also re-exports from `stock-poll`, which is not in the neighbor list.
- The cart composables, components and storage listed as neighbors are consumers of this barrel. Their names suggest they use the matching rules, for example `use-guest-cart.ts` with the guest-cart functions and `use-cart-stock-poll.ts` with `stockPollIntervalMs`. Only the dependency edges are visible here, not the exact imports.

## Notes
- The file contains no logic, only re-exports. New domain exports need to be added here to be available from the barrel.
- Types are exported with `export type`, so they are erased at runtime.
