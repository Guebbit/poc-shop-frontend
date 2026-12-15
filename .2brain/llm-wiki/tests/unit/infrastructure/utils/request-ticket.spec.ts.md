---
source: tests/unit/infrastructure/utils/request-ticket.spec.ts
source_sha256: 4882de0e318c05733dca09d15ffcb7226a6e4a3a9c74905afe455a1c9b3dda40
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:51:29.023489+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/request-ticket.spec.ts

## Purpose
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
