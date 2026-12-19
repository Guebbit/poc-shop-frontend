---
source: tests/support/unit/knobs.ts
source_sha256: 7beb0e1f279e212509a7be1fe316d38f3c733a3da9a96f45e8b68a041b4aa535
context_sha256: 97386699b856b71a0e8cb2a47198299fb147a5d8a68e741d3f3b5ee45b82ce97
generated_at: 2026-12-19T12:12:40.861885+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/knobs.ts

## Purpose
Defines the environment-driven "depth knobs" that control how hard the generative (property-based) unit specs push. It is a fork of the backend's `knobs.ts` (in the paired backend's `tests/support/`) and is not kept in step with it. Lowering a knob changes how many cases a spec asks, never what the code under test answers. Nothing under `src/` reads these values.

## Key elements
- `countKnob(name, fallback, minimum)`: reads `process.env[name]`, trims it, and parses it as a number.
  - If the value is a positive integer, it returns `Math.max(minimum, parsed)`.
  - Otherwise (unset, typo, zero, negative, non-integer) it returns `fallback`.
  - The `minimum` floor keeps a low value from making the spec vacuous.
- `PROPERTY_RUNS`: the number of cases per fast-check property. It is read from `TEST_PROPERTY_RUNS`, with a default of 200 and a floor of 10. The default is kept modest because the unit gate runs on the pre-commit path. Raise it to hunt for failures.

## Relationships
- `src/modules/users/tests/schemas.property.spec.ts`: a property spec in the neighbor graph, and the kind of consumer these knobs exist for (fast-check run counts).
- `tests/support/unit/setup.ts`: sits alongside this file in the unit test support folder.

## Notes
- Values come from `process.env` only. `vitest.config.ts` fills `process.env` from `.env` for an allowlist of exactly these knob names, because a worker only sees `process.env`. A new knob therefore needs adding to that allowlist.
- The shell environment wins over `.env`.
- Invalid input silently falls back to the default instead of failing. A typo gives the default run count, not zero cases.
- The knob is evaluated once, at module load.
