---
source: tests/unit/infrastructure/utils/request-ticket.spec.ts
generated_at: 2026-12-19T12:23:20.949424+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/request-ticket.spec.ts

## Purpose
Vitest unit tests for `createRequestTickets` from `src/infrastructure/utils/request-ticket.ts`. They pin down the ordering guarantee of the request-ticket mechanism: a later request's answer wins however the network delivers responses, a reset invalidates anything in flight, and the first answer of a new era is applied.

## Key elements
- **`describe('createRequestTickets')`**: the single suite. Each test builds a fresh `createRequestTickets()` instance.
- **In-order delivery test**: tickets from `take()` called in order each return `true` when invoked.
- **Stale-answer tests**: once a newer ticket has been applied, an older ticket returns `false`. A newer ticket still returns `true` while an older one is outstanding.
- **Property test (fast-check)**: shuffles the delivery order of 5 tickets. It asserts that the applied indices are strictly increasing and that the last applied is always ticket 4, the freshest. It uses a fixed seed (`20_261_005`) so runs are reproducible.
- **Reset tests**: after `reset()`, tickets taken earlier return `false` and `isSameEra()` is `false`. The first ticket taken after a reset returns `true`, and `isSameEra()` is `true` for it.
- **Lost-to-fresher test**: a ticket that is refused because a newer one was applied still reports `isSameEra() === true`.

## Relationships
This file has no graph neighbors. Its only dependency is the module under test, `src/infrastructure/utils/request-ticket.ts` (imported through the `@/` alias), plus the `vitest` and `fast-check` libraries.

## Notes
- The tests show the API shape: `createRequestTickets()` returns `{ take, reset }`. `take()` returns a callable claim, which returns a boolean for "apply this answer". The claim also has an `isSameEra()` method.
- Being superseded by a newer answer and being killed by a reset are different outcomes. A superseded ticket stays in the same era, and a pre-reset ticket does not.
- The property test uses `toSorted` and `at`, so it needs a modern runtime (ES2023).
