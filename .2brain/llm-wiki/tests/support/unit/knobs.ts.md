---
source: tests/support/unit/knobs.ts
<<<<<<< HEAD
source_sha256: 7beb0e1f279e212509a7be1fe316d38f3c733a3da9a96f45e8b68a041b4aa535
context_sha256: 97386699b856b71a0e8cb2a47198299fb147a5d8a68e741d3f3b5ee45b82ce97
generated_at: 2026-12-14T14:34:04.307892+00:00
=======
generated_at: 2026-12-19T06:32:07.363094+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/knobs.ts

## Purpose
<<<<<<< HEAD
Defines the environment-driven "depth knobs" that control how hard the generative (property-based) unit specs push. It is a fork of the paired backend's knobs module and is not kept in step with it. Turning a knob down changes what a spec asks, never what the code under test answers, and nothing under `src/` reads these values.

## Key elements
- `countKnob(name, fallback, minimum)`: reads `process.env[name]`, trims it, and parses it as a number.
  - If the value is a positive integer, it returns `Math.max(minimum, parsed)`, so the floor stops a spec from becoming vacuous.
  - Otherwise (unset, a typo, zero, negative, non-integer) it returns `fallback`.
- `PROPERTY_RUNS`: the number of cases per fast-check property. It reads `TEST_PROPERTY_RUNS`, with a default of 200 and a floor of 10. The default is kept modest because the unit gate runs on the pre-commit path. Raise it to hunt for bugs.

## Relationships
- `src/modules/users/tests/schemas.property.spec.ts`: a property spec, the kind of generative spec these knobs serve.
- `tests/support/unit/setup.ts`: a sibling in the unit support folder.

## Notes
- Values are read from `process.env`. Per the file's header, `vitest.config.ts` fills `process.env` from `.env` for an allowlist of exactly these names, because a worker only sees `process.env`.
- A shell-set variable wins over `.env`.
- A new knob's name must be added to that allowlist, or a value in `.env` will not reach the worker.
- The knob is read once, at module load, as a top-level constant.
- Unparseable input falls back to the default instead of producing zero cases. A value below the floor, such as `TEST_PROPERTY_RUNS=3`, is raised to the minimum of 10.
=======
Defines environment-driven "depth knobs" that control how hard the generative (property-based) unit specs push. It is a fork of the backend's paired `tests/support/knobs.ts` and is not kept in sync with it. Turning a knob down changes what a spec asks, not what the code under test answers. Nothing under `src/` reads these values.

## Key elements
- `countKnob(name, fallback, minimum)`: reads `process.env[name]`, trims it, and parses it as a number. A positive integer is returned as `Math.max(minimum, parsed)`. Anything else (unset, nonsense, zero, negative, non-integer) returns `fallback`. The floor keeps a spec from becoming vacuous.
- `PROPERTY_RUNS`: the number of cases per fast-check property. It reads `TEST_PROPERTY_RUNS`, with a default of 200 and a floor of 10.

## Relationships
- `src/modules/users/tests/schemas.property.spec.ts` is a property-based spec, so it is the kind of consumer these knobs exist for.
- `tests/support/unit/setup.ts` is a neighbor in the same support folder.

## Notes
- The file's doc comment says `vitest.config.ts` fills `process.env` from `.env` for an allowlist of exactly these variable names, because workers only see `process.env`. A new knob's variable name must therefore be on that allowlist for a `.env` value to reach the workers.
- A value set in the shell takes precedence over `.env`.
- A typo or invalid value silently falls back to the default. It does not produce zero cases.
- The default of 200 runs is modest because the unit gate runs on the pre-commit path. Raise it when hunting for bugs.
>>>>>>> core
