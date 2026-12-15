---
source: src/modules/cart/tests/guest-cart-store.spec.ts
source_sha256: e4decf09fe93d2a2893eaea54ebb76f067bd166b0eca1ffa77da8bf321e90914
context_sha256: ee9c0e64d6761b93022ff04589dd0b4e46714edbb538903d5411207710f46e88
generated_at: 2026-12-14T11:02:23.720745+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/guest-cart-store.spec.ts

## Purpose
Vitest spec for the guest half of the cart store. It covers a signed-out visitor's local list, persistence to `localStorage`, cross-tab sync, the badge quantity, and merging the guest cart into the server cart at sign-in. The generated `@api` client is mocked, and each canned response is checked against its Orval response schema.

## Key elements
- `wireModulesIntoCore()`: called at the top of the file to wire modules into core.
- `MERGED_CART`: the server cart after merging a single line, `p1` with quantity 3.
- `RESPONSES`: canned answers built with `contractBody(schemas.X, …)`. They are `merged`, `mergedWithChanges` (summed, removed, reduced with a stock warning, unchanged), `mergedAgain` (capped), `summary` and `cart`.
- `vi.mock('@api', …)`: stubs `getCart`, `getCartSummary` and `mergeCart` with default resolved answers.
- `freshStore` / `disposeAll`: from `trackStores()`. `afterEach` disposes every store created in a test.
- `beforeEach`: clears availability and `localStorage`, installs a new Pinia, clears mocks, and loads the `en` locale.
- `otherTabSaves(lines, key?)`: simulates another tab by writing `localStorage` and dispatching a `StorageEvent`. A `null` key means the storage was cleared.
- Test groups:
  - **the guest list**:
    - Loads what an earlier visit saved.
    - Saves every change without calling the server.
    - Grows an existing line; a new product is refused (`addGuestItem` returns `false`) at 100 lines.
    - Removes lines and clears the cart.
    - Shows the badge as the unit count, or nothing (`toBeUndefined`) when empty.
    - Prefers the server count once `fetchSummary` has run.
  - **another tab changing the guest cart**:
    - The change is taken over, including when the storage was cleared.
    - A different key is ignored.
    - After `$dispose` the store stops listening.
  - **mergeGuestCart**:
    - Sends all lines in one `mergeCart` call and stores the returned cart.
    - Empties the guest cart in memory and in storage on success, including when some lines changed or were refused.
    - Keeps the guest cart untouched and leaves `cart` unset when the call rejects.
  - **seedAfterSignIn**:
    - With no guest cart, it reads the summary and does not merge.
    - With a guest cart, it merges and skips the summary.
    - Statuses 400, 413 and 422 drop the guest cart and show a "cleared from this device" toast.
    - Other failures (503 in the visible tests) keep the cart and show a "stays on this device" toast. The visible part also expects the summary to be read, and that test is cut off in the visible text.

## Relationships
- `src/modules/cart/guest-cart-storage.ts`: supplies `GUEST_CART_STORAGE_KEY`, `GUEST_MERGE_ATTEMPT_STORAGE_KEY`, `readGuestCart` and `writeGuestCart`. The tests use them to seed and inspect persisted state.
- `src/modules/cart/tests/track-stores.ts`: `trackStores()` creates stores and disposes them after each test.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load.
- `tests/support/unit/orval-fixture-schema.ts`: `contractBody` validates the canned responses against the generated schemas.
- `tests/support/unit/async-answers.ts`: provides the `Answer` type and `apiRejection(status, code)`, used to simulate failed API calls.
- `tests/support/unit/fixtures.ts`: imports `aProblem`.
- The spec also uses `useSessionStore`, `useNotificationsStore` from `@guebbit/vue-toolkit`, `loadLocale`, and `clearAvailability` / `recordAvailability` from `@/modules/products`. The store under test is created through `freshStore()`.

## Notes
- Mocks are reset per test with `vi.clearAllMocks()`. Per-test failures use `mockRejectedValueOnce` / `mockResolvedValueOnce`.
- Many tests return promises instead of using `async`/`await`.
- Toast assertions match English message text, which is why the `en` locale is loaded in `beforeEach`.
- `GUEST_MERGE_ATTEMPT_STORAGE_KEY`, `RESPONSES.mergedAgain`, `aProblem`, `EToastType`, `useSessionStore`, `recordAvailability` and `nextTick` are imported or defined, but the visible part of the file does not use them.
