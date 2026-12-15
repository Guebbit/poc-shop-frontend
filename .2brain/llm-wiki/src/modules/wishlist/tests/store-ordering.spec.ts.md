---
source: src/modules/wishlist/tests/store-ordering.spec.ts
source_sha256: 139e37d053320f9d97fbfd39d73bda5abae26b1ca1d274c810b1b890818614e2
context_sha256: 48ecfc7a9bf6421153ef5edf6f6581d52a3e0b1be58109f3d6628b633ad67d7d
generated_at: 2026-12-14T13:23:10.577958+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/wishlist/tests/store-ordering.spec.ts

## Purpose
Vitest spec for the wishlist store's handling of out-of-order and stale async answers. It checks two things. The list on screen reflects the latest write, whatever order the network delivers answers in. An answer still in flight when the viewer changes is discarded. The module doc says this is the same "ticket rule" as the cart store (`src/infrastructure/utils/request-ticket.ts`). The generated `@api` client is the mocked seam.

## Key elements
- `wireModulesIntoCore()`: called at import time, before the mocks and tests.
- `vi.mock('@api', ...)`: keeps the real exports and replaces `getWishlist`, `createWishlistItem` and `deleteWishlistItem` with `vi.fn()`.
- `answer(...ids)`: builds a resolved API envelope via `answered(...)`. Each item is `{ productId, availability: 'in_stock' }`.
- `signInAs(id?)`: sets the session store's `viewer` to a customer, or to `undefined` to sign out, then awaits `nextTick()` so the stores' watchers run.
- `beforeEach`: sets a fresh active Pinia and calls `vi.resetAllMocks()`.
- Test "shows the later write, not the older answer that arrived last":
  - Starts `addToWishlist('p1')` and then `removeFromWishlist('p1')`.
  - Resolves the newer delete first with `['p2']`, then the older create with `['p1','p2']`.
  - Expects `store.items` to be `['p2']`.
- Test "never shows the previous person's list to the next one":
  - Signs in as `a` and starts `fetchWishlist()` on a held gate.
  - Signs in as `b`, then resolves the read with `secret-of-a`.
  - Expects `store.items` to be `[]`.

## Relationships
- `src/modules/wishlist/store.ts`: the system under test (`useWishlistStore`: `items`, `addToWishlist`, `removeFromWishlist`, `fetchWishlist`).
- `tests/support/unit/async-answers.ts`: supplies `answered`, `gate` (a manually resolved promise) and the `Answer` type. The tests use them to control the order in which the mocked API calls settle.
- `tests/support/unit/wire-modules.ts`: supplies `wireModulesIntoCore`.
- `src/modules/cart/tests/guest-cart.property.spec.ts`: a sibling spec in the cart module. The only link I can see from this file's content is the shared ticket rule the header cites for the cart store. The file doesn't show any import or direct interaction.

## Notes
- The tests rely on the store reacting to viewer changes through watchers, which is why `signInAs` awaits `nextTick()`.
- `mockReturnValueOnce` is used, so each test expects exactly one call to each mocked endpoint it sets up.
