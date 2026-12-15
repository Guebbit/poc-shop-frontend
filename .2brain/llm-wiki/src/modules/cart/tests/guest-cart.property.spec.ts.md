---
source: src/modules/cart/tests/guest-cart.property.spec.ts
source_sha256: 70b9b2e70796cd603ffde78c0b0d66c7cf94b8f0488a4aac022146705fadc370
context_sha256: a74226b756b6977e35a562bf20778615876ce0af5f36b83a8013ff5a84d015ed
generated_at: 2026-12-14T11:03:07.788477+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/guest-cart.property.spec.ts

## Purpose
Property-based tests (fast-check, via vitest) for the guest cart's pure domain (`src/modules/cart/domain/guest-cart.ts`) and its persistence (`src/modules/cart/guest-cart-storage.ts`). Where the example specs pin exact boundaries, this file checks that invariants hold after *any* sequence of operations: the cart stays valid, round-trips through storage, parsing arbitrary storage is total and idempotent, merging matches adding one by one, and subtracting a sent merge leaves only what was added meanwhile.

## Key elements
- `RUN` – shared fast-check options: fixed seed `20_261_004` and `endOnFailure: true`, so failures are reproducible and shrink to a pasteable counterexample.
- `afterEach` – clears `localStorage` between tests.
- `productId()` – arbitrary weighted toward `a`–`d` so lines collide, with occasional random contract-valid ids (`/^[\w-]{1,64}$/`).
- `Operation` / `operation()` – an add, set, or remove. `set` quantities are doubles from -2000 to 2000 to exercise clamping; `add` goes up to 1500.
- `apply()` – applies one operation as the store does (an add the cart refuses leaves it unchanged).
- `reachableCart()` – builds a cart by running up to 40 operations from empty.
- `additionsOf()` / `addAll()` – generate and apply runs of adds; `Addition` is the `{id, quantity}` shape.
- `byProduct()` – cart as a `Map` of units per product, for order-insensitive comparison.
- `problemsWith()` – validity oracle: at most `MAX_GUEST_LINES`, one line per product, whole quantities in 1..`MAX_GUEST_LINE_QUANTITY`. Returns a list of problems.
- Test groups:
  - **after any run of operations** – always valid; survives `writeGuestCart`/`readGuestCart` and JSON text round-trip exactly (order included); a full cart (100 lines) refuses a 101st product (`addGuestLine` result is `toBeUndefined`).
  - **reading whatever the storage holds** – `parseGuestCart` on arbitrary `fc.jsonValue()` never throws and yields a valid cart; re-parsing is a no-op; valid hand-edited lists are summed per product and capped without dropping lines.
  - **merging** – `addAll` matches a Map model (sum, capped, first-added order); `guestCartQuantity` equals the line sum; `subtractGuestLines(lines, lines)` is empty; with no line hitting the cap, subtracting what was sent leaves exactly what was added during the call; the result never has a zero-quantity line or exceeds what the cart held.
  - **removing** – `removeGuestLines` keeps other lines in place and is idempotent.

## Relationships
- Imports `MAX_GUEST_LINES`, `MAX_GUEST_LINE_QUANTITY`, `addGuestLine`, `guestCartQuantity`, `parseGuestCart`, `removeGuestLines`, `setGuestLineQuantity`, `subtractGuestLines` and the `GuestCartLine` type from `../domain` (`src/modules/cart/domain/index.ts`, the barrel over `src/modules/cart/domain/guest-cart.ts`).
- Imports `readGuestCart` and `writeGuestCart` from `src/modules/cart/guest-cart-storage.ts`, exercised against jsdom `localStorage`.
- Its header refers to companion example specs that own exact boundary cases. Other tests in the neighbor list live in the same area but this file does not import them, nor `src/modules/cart/tests/cart-fixtures.ts`.

## Notes
- The seed is fixed, so runs are deterministic. Per the header, this follows the convention shared by the property files in the repo.
- Model checks mirror the `POST /cart/items` semantics (add sums and caps quantities) that the merge rules are meant to match.
- The "leaves exactly what was added during the call" test limits quantities to 100 per addition and 6 additions so no line reaches the cap. Past the cap, subtraction would not be exact.
