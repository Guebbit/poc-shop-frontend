---
source: tests/unit/infrastructure/utils/request-ticket.spec.ts
<<<<<<< HEAD
source_sha256: 4882de0e318c05733dca09d15ffcb7226a6e4a3a9c74905afe455a1c9b3dda40
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:51:29.023489+00:00
=======
generated_at: 2026-12-19T06:40:54.306473+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/request-ticket.spec.ts

## Purpose
<<<<<<< HEAD
Unit tests for `createRequestTickets` from `src/infrastructure/utils/request-ticket.ts`. They pin down the ordering guarantees of the ticket mechanism: a later request's answer wins regardless of network delivery order, a reset invalidates everything in flight, and the first answer of a new era is applied.

## Key elements
- **`createRequestTickets()`** (under test): returns an object with `take()` and `reset()`. Each `take()` returns a claim function, which also has an `isSameEra()` method.
- **Claim call semantics** (as the tests show): calling the claim returns `true` if its answer should be applied and `false` if it is stale.
- **In-order test**: answers delivered in request order all return `true`.
- **Stale-answer test**: once a newer ticket's claim has returned `true`, calling an older ticket's claim returns `false`.
- **Newer-while-older-pending test**: a newer claim returns `true` even if an older ticket is still outstanding.
- **Property test (fast-check)**: for every permutation of 5 tickets, the claims that return `true` form a strictly increasing sequence in ticket order, and the last applied is always ticket 4 (the freshest). It uses a fixed seed (`20_261_005`) so runs are deterministic.
- **Reset tests**: a ticket taken before `reset()` returns `false` from its claim, and `isSameEra()` is `false`. The first ticket taken after a reset returns `true`, and `isSameEra()` is `true`.
- **Era-retention test**: a ticket that lost to a fresher answer still reports `isSameEra() === true`, since no reset happened.

## Relationships
No graph neighbors. The only dependencies are the module under test, `vitest` and `fast-check`.

## Notes
- Losing to a fresher answer (`false` from the claim) and belonging to an old era (`isSameEra() === false`) are separate states. Only `reset()` changes the era.
- The property test uses `toSorted` and `Array#at`, so it needs a runtime that supports ES2023.
=======
Unit tests for `createRequestTickets` from `src/infrastructure/utils/request-ticket.ts`. They specify the ordering guarantees of request tickets: a later request's answer wins however the network delivers responses, a reset invalidates anything in flight, and the first answer of a new era is applied.

## Key elements
- **`createRequestTickets()`** (the unit under test): returns an object with `take()` and `reset()`.
- **`tickets.take()`**: returns a claim function. Calling it returns `true` if the answer may be applied and `false` if it is stale. The claim also has an `isSameEra()` method.
- **`tickets.reset()`**: starts a new era.
- **Test cases:**
  - In-order answers are all applied.
  - An older answer is refused once a newer one has been applied.
  - A newer answer is applied even while an older one is still outstanding.
  - A property-based test (fast-check) shuffles delivery order for 5 tickets. The applied indices must be strictly increasing and the last applied must be ticket 4, the newest.
  - A ticket taken before `reset()` returns `false` and `isSameEra()` returns `false`.
  - The first ticket taken after `reset()` is applied and `isSameEra()` returns `true`.
  - A ticket that lost to a fresher answer still reports `isSameEra() === true`.

## Relationships
No graph neighbors. The file's only dependencies are `vitest`, `fast-check`, and the module under test, imported via the alias `@/infrastructure/utils/request-ticket.ts`.

## Notes
- The property test uses a fixed fast-check `seed` (`20_261_005`), so it is deterministic and reproducible.
- `isSameEra()` is separate from the claim result. A ticket can be refused because a newer answer won (`false`) and still be in the same era. A reset makes both `false`.
- The property test uses `Array.prototype.toSorted` and `.at`, so it needs a runtime that supports them.
>>>>>>> core
