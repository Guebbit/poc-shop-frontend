---
source: scripts/e2e/step-prefix.ts
source_sha256: 28e4e88be1474a43b0bd9ac8ed85087f1ea4d777ad41dd4ecdc9132ad8a72a82
context_sha256: 008ea886b11908902174fa2f82899c6885277bd5fd35ceb17fc7921228d3fa8d
generated_at: 2026-12-14T09:38:42.468098+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/step-prefix.ts

## Purpose
Defines how a failure message is labeled with the `cy.step()` it occurred in: a `[step: <name>]` prefix on the first line. It is kept as a pure function so it can be unit-tested without Cypress. The `fail` event that calls it can't be asserted on from inside a spec, because a global handler that rethrows also ends the test.

## Key elements
- `prefixWithStep(message, step)` — the only export. Returns `[step: <step>]\n<message>`. Returns `message` unchanged if `step` is `undefined` (the test hasn't reached its first `cy.step()`) or if the message already starts with the marker.
- `STEP_MARKER` (private constant, `'[step: '`) — marks a prefixed message. It is also how a second pass detects an existing prefix and leaves it alone.

## Relationships
- `tests/support/e2e/journey.ts` is a graph neighbor of this file. Per the module docs, the caller is the `fail` event handler that applies the prefix.
- `tests/unit/scripts/e2e/step-prefix.spec.ts` is the unit spec that tests this function directly, with no Cypress involved.

## Notes
- Idempotent: the prefix is applied at most once per message.
- Only a message that *starts with* `[step: ` is treated as already prefixed. A marker elsewhere in the message does not count.
