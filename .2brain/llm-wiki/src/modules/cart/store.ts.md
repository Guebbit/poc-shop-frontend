---
source: src/modules/cart/store.ts
source_sha256: 9d8726854c4a26fff826397d9b4b9f1e1a5d539e5129d5301b58b954132fce86
context_sha256: 05f857e9d63156a5a98aeabdad5991839116ff2059ca41d53d9b94e30c482663
generated_at: 2026-12-14T10:53:03.820374+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/store.ts

## Purpose
Pinia store (`useCartStore`) that owns the shopping cart for the cart module. For a signed-in user, every mutating action replaces the local `cart` ref wholesale with the payload the API returns, and all getters derive from that one ref. For a signed-out visitor, it exposes a browser-local guest cart that is later merged into the real cart on sign-in. Checkout also lives here (not in the orders store) because `POST /cart/checkout` is filed under `Cart` and empties this cart.

## Key elements
- `useCartStore`: the Pinia setup store, which is the file's main export.
- `CheckoutBody`: type, `CheckoutRequest` minus `expectedTotal`. The store reads the total off the cart it holds.
- `cart`: ref holding the full `CartResponse` (items and summary).
- `cartItems`, `cartSummary`, `cartShipping`: computed values derived from `cart`. Shipping weight and free-above threshold come from the server and are never computed locally.
- `summarySeed` / `liveSummary`: `summarySeed` holds the result of the lightweight `GET /cart/summary`, used to seed the header badge. `liveSummary` prefers the loaded cart's summary and falls back to the seed.
- `badgeQuantity`: the server's `totalQuantity` when available, otherwise the guest list's quantity, otherwise `undefined`. It counts units, not distinct lines.
- `badgeMoney`: `{ total, currency }` built from `liveSummary`, or `undefined` before any summary is loaded.
- `fetchTracked`: wraps `fetchAny` (from `useStructureRestApi`, which toggles `loading`). It also bumps `cartEpoch` and `writesInFlight` around calls that replace `cart`.
- `takeCartSlot`: takes a ticket from `cartTickets` and returns a setter that writes `cart` only if no fresher answer landed first.
- `cartTickets` / `summaryTickets`: separate `createRequestTickets()` instances, so a summary read never makes a cart write stale.
- `lineWarnings` / `noteWarnings`: per-product stock warnings (`CartWarning`), kept apart from `cart` so a background refresh doesn't wipe them. Writing a product clears its old warning.
- Guest cart: `addGuestItem` and `updateGuestItem` clamp quantities to stock using `availabilityOf` from the products module, and record the same warnings. They wrap the lower-level actions from `useGuestCart`. `addGuestItem` returns `false` when a new product would exceed the distinct-product limit.
- `mergeReport` / `dismissMergeReport`: what the last guest-cart merge changed, shown in an alert and kept in memory only.
- The file also imports API calls for get, add, update, delete, clear, merge, shipping method and reorder, plus checkout and merge-attempt helpers. Their store actions are beyond the visible portion of the file.

## Relationships
- `src/modules/cart/composables/use-guest-cart.ts`: supplies the guest lines, quantity, add/update/remove/clear actions and `mergeKeyFor`, destructured into the store.
- `domain/` (`index.ts`, `empty-cart.ts`, `guest-cart.ts`, `merge-report.ts`, `checkout-errors.ts`): the store imports pure helpers (`clampToAvailable`, `changedMergeLines`, `classifyCheckoutError`, `emptyCart`, `subtractGuestLines`) and types (`GuestCartLine`, `MergeReportLine`) from this barrel.
- `checkout-attempt-storage.ts`: provides `checkoutKeyFor` and `endCheckoutAttempt` for tracking checkout attempts.
- `@/modules/products`: `availabilityOf` for stock clamping and `invalidateProductsCache`.
- `@/infrastructure/*`: the session store, query client, idempotency helpers, error classifiers, request tickets and viewer-change reset.
- Components (`AddToCartButton.vue`, `GuestCart.vue`, `SignedInCart.vue`, `MergeReportAlert.vue`) and composables (`use-cart-focus-refresh`, `use-cart-stock-poll`, `use-checkout-refusals`, `use-line-warning-text`) are graph neighbors of the store. The visible portion of the file doesn't show how each interacts with it, though the code comments mention a background read, `pollCart`.

## Notes
- Race handling uses two mechanisms. `cartEpoch` lets a background read (`pollCart`) discard its answer if anything fresher happened. Request tickets order the answers that write `cart`, and a viewer change kills every earlier ticket. Details are in `docs/modules/cart.md`.
- `summarySeed` is only a seed: once `cart` is loaded, its summary takes over.
- `mergeReport` and `lineWarnings` are memory only. A reload drops them, and a later `GET /cart` never sets `mergeReport`.
- Guest clamping is skipped for products whose availability isn't loaded. Checkout after sign-in is the gate.
