---
source: tests/support/unit/contract-data.ts
source_sha256: 91f074fd353ce89da228498d8e9e4ee544ee846f7e81b6efaf35ef4760c93069
<<<<<<< HEAD
context_sha256: 89a5f1016fed12c3f23bc06e48472d2333f5e0630261e5e9aecc531b90900d94
generated_at: 2026-12-14T14:32:11.875305+00:00
=======
context_sha256: 798cc135204bedf570977682f5cbf0e814c609ae3e456757e92a1421f89cfcd3
generated_at: 2026-12-19T06:31:20.385894+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/contract-data.ts

## Purpose
<<<<<<< HEAD
A Zod 4 schema-driven test-data generator for request bodies. It is a fork of the paired backend's contract-data support module, is not kept in step with it, and is pointed at the repo's generated REST Zod schemas. The form property specs use it to check that a form accepts every legal body and rejects each body with one field broken. It walks Zod 4's own `_zod.def` introspection instead of using a generator library, because those libraries lag behind Zod majors.

## Key elements
- `validPayload(schema)`: returns a payload that satisfies the schema.
- `invalidPayloads(schema)`: returns payloads that each violate exactly one constraint. The module doc names both as the entry points. Their definitions fall outside the visible portion of the file.
- `resolveContractDataSeed()`: exported. Returns `RANDOM_DATA_SEED` when it is a finite number, otherwise a fresh random value.
- `createRandom(seed)`: a Mulberry32 PRNG. It is deterministic per seed and not cryptographic.
- `ensureSeeded()`: runs once per process. It picks the seed and prints `[contract-data] seed=… (rerun with RANDOM_DATA_SEED=…)` with `console.log`.
- Random helpers: `randomInt`, `randomAlpha`, `randomHex`, `randomWords`, and `EMAIL_SHAPES`. The email shapes are plain, plus-tagged, 8+ character TLD and subdomain.
- `randomStringForFormat(format)`: handles `email`, `url`, `datetime`, `uuid`/`guid` (v4-shaped) and falls back to random words.
- Introspection helpers: `definitionOf` reads the internal Zod definition through `asStub`, `checksOf` extracts the checks, `unwrapField` strips optional/nullable/default wrappers, and `isOptionalField` is true for `optional` and `default` types.
- `satisfyPattern(value, checks)`: replaces the value with a sample from `sampleForPattern` when a regex check fails. It throws if no sample exists.
- `clampStringLength`: pads with `x` to `min_length` and slices to `max_length`.
- `buildValue(schema)`: builds one valid value. It handles string, number, boolean, literal, null, enum, array and object. Wrapper types such as optional and nullable follow in the part of the file past the visible portion.

## Relationships
- `tests/support/stub.ts`: supplies `asStub`, which `definitionOf` uses to reach Zod's internal definition.
- `tests/support/unit/pattern-samples.ts`: supplies `sampleForPattern`, which `satisfyPattern` calls with the regex source. A pattern missing from `PATTERN_SAMPLES` makes generation throw.
- `tests/unit/support/contract-data.spec.ts` is the spec for this module. `src/modules/users/tests/schemas.property.spec.ts` is a form property spec of the kind the module doc describes. How `scripts/lighthouse/evaluate.ts` and `tests/cross-cutting/module-map.spec.ts` relate to the file is not visible here.

## Notes
- Seeding is per process and lazy. Set `RANDOM_DATA_SEED` to reproduce a failing run, using the seed printed on first use.
- `default` fields count as optional, so no "missing required field" case is generated for them. The API would accept the omission. `nullable` fields are not optional: they must still be present.
- Numbers are always whole, even when the zod schema carries no `.int()` check. Bounds come from the `greater_than` and `less_than` checks; with no lower bound the range starts at 0, and with no upper bound it spans 1000 above the lower bound.
- Arrays always get at least one element.
- Pattern satisfaction runs after length clamping, so clamping cannot break a pattern match.
- The generator throws on an unknown regex pattern instead of emitting a value the contract forbids.
=======
A Zod 4 schema-driven payload generator for tests. It is a fork of the paired backend's contract-data helper and is not kept in step with it. It is pointed at the repo's generated Zod REST contract schemas. The form property specs use it to check that a form accepts every legal body and rejects each body with one field broken. It walks Zod 4's own introspection of each schema's internal definition, because third-party generator libraries lag behind Zod majors.

## Key elements
- `validPayload(schema)` and `invalidPayloads(schema)` are the two documented entry points. `validPayload` returns a payload that satisfies the schema. `invalidPayloads` returns payloads that each violate exactly one constraint. Their definitions are past the end of the visible content.
- `resolveContractDataSeed()` is exported. It returns `RANDOM_DATA_SEED` if that is a finite number, and otherwise a fresh random value.
- `createRandom` and `ensureSeeded` implement a Mulberry32 PRNG. There is one per process, and it is seeded lazily on first use. The seed is printed with `console.log` as `[contract-data] seed=… (rerun with RANDOM_DATA_SEED=… to reproduce)`.
- `randomInt`, `randomAlpha`, `randomHex` and `randomWords` are the random primitives. `randomWords` produces 3–6 words of 3–8 letters each.
- `definitionOf` is the only place that reaches into the schema's internal definition. It does this through `asStub`. `checksOf` unwraps check definitions.
- `isOptionalField` treats `optional` and `default` as omittable. `nullable` does not count.
- `unwrapField` recursively strips `optional`, `nullable` and `default` wrappers.
- `randomStringForFormat` handles the formats `email`, `url`, `datetime` and `uuid`/`guid`. Anything else gets random words. Emails rotate through four shapes: plain, plus-tagged, long TLD and subdomain.
- `satisfyPattern` checks each `regex` check. If a value fails, it substitutes a sample from `sampleForPattern`. It throws if no sample exists.
- `clampStringLength` pads with `x` to the minimum length or truncates to the maximum.
- `buildValue` builds one valid value per Zod type. The visible cases are:
  - `string`, with clamping applied first and the pattern applied last.
  - `number`, which is always a whole number within the `greater_than`/`less_than` bounds.
  - `boolean`, `literal` and `null`.
  - `enum`, `array` (at least one element, or `min_length` if larger) and `object`.
  - The `optional`/`nullable` wrapper cases begin at the point where the visible content ends.

## Relationships
- `tests/support/stub.ts` supplies `asStub`, which `definitionOf` uses to read the internal Zod definition.
- `tests/support/unit/pattern-samples.ts` supplies `sampleForPattern`, the known-good samples used by `satisfyPattern`. A missing sample throws an error that tells the reader to add one to `PATTERN_SAMPLES` there.
- `tests/unit/support/contract-data.spec.ts` is the unit spec for this module.
- `src/modules/users/tests/schemas.property.spec.ts` is a property spec. The module header names the form property specs as the intended consumers.
- `scripts/lighthouse/evaluate.ts`, `scripts/mutation/ci/cli.ts` and `tests/cross-cutting/module-map.spec.ts` are linked in the dependency graph. The visible content does not show how they use this module.

## Notes
- The seed is printed once per process so a failing run can be reproduced. Setting `RANDOM_DATA_SEED` pins it. The `console.log` is deliberate and bypasses the logger, which may be mocked.
- `default` fields count as optional. Treating them as required would make `invalidPayloads` emit a "missing required field" case that expects a 422 the API cannot return. `nullable` fields remain required, so that coverage is not lost.
- `validPayload` refuses to emit a value that breaks a declared `pattern`. A new pattern in the contract needs an entry in `pattern-samples.ts`, or generation throws.
- Numbers are always integers. Generated Zod schemas can lose an OpenAPI `type: integer` constraint (for example `items[].quantity`), so whole numbers satisfy both forms.
- `datetime` values use the current time, so they are not seed-deterministic.
>>>>>>> core
