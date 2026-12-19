---
source: tests/support/unit/contract-data.ts
source_sha256: 91f074fd353ce89da228498d8e9e4ee544ee846f7e81b6efaf35ef4760c93069
context_sha256: 798cc135204bedf570977682f5cbf0e814c609ae3e456757e92a1421f89cfcd3
generated_at: 2026-12-19T12:11:54.538857+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/contract-data.ts

## Purpose
A Zod 4 schema-driven payload generator for tests. It is a fork of the paired backend's contract-data generator and is not kept in sync with it. It is pointed at the generated Zod schemas for the REST contract. The form property specs use it to check that a form accepts every legal body and rejects each body that has one field broken. It walks Zod 4's own `_zod.def` introspection instead of using a generator library, because those libraries lag behind Zod major versions.

## Key elements
- `validPayload(schema)` and `invalidPayloads(schema)` are the two documented entry points. The first returns a payload that satisfies the schema. The second returns payloads that each violate exactly one constraint. Their bodies are past the part of the file shown to me.
- `resolveContractDataSeed()` is exported. It returns `RANDOM_DATA_SEED` if that is set to a finite number, and otherwise a fresh random seed.
- `createRandom(seed)` is a Mulberry32 PRNG. It is deterministic for a given seed and not cryptographic.
- `ensureSeeded()` picks the seed once per process and logs `[contract-data] seed=… (rerun with RANDOM_DATA_SEED=… to reproduce)` with `console.log`.
- `randomInt`, `randomAlpha`, `randomHex` and `randomWords` are the random-value helpers. They all use the shared PRNG.
- `definitionOf(schema)` is the single place that reads Zod's internal definition, via `asStub`. `checksOf` unwraps the check definitions.
- `isOptionalField` treats `optional` and `default` as omittable. It does not treat `nullable` as omittable.
- `unwrapField` strips optional, nullable and default wrappers to reach the schema whose constraints apply.
- `EMAIL_SHAPES` and `randomStringForFormat(format)` generate strings for the formats `email`, `url`, `datetime` and `uuid`/`guid`. Any other format gets plain random words.
  - Emails rotate through plain, plus-tagged, long-TLD and subdomain shapes.
- `satisfyPattern` swaps in a known-good sample from `sampleForPattern` whenever a regex check fails. It throws if no sample exists for the pattern.
- `clampStringLength` pads with `x` up to `min_length` and slices down to `max_length`.
- `buildValue(schema)` builds one valid value per Zod type. The cases visible are string, number, boolean, literal, null, enum, array, object, and the optional/nullable wrappers (that case is cut off).
  - Strings are clamped first and pattern-checked last, so clamping cannot break a pattern.
  - Numbers are always whole numbers, taken from the `greater_than` and `less_than` bounds, or from 0 to 1000 above the low bound.
  - Arrays get at least one element, or `min_length` elements if that is larger.

## Relationships
- It imports `asStub` from `tests/support/stub.ts` to reach Zod's internal definition.
- It imports `sampleForPattern` from `tests/support/unit/pattern-samples.ts`. A missing pattern sample raises an error that tells you to add an entry to `PATTERN_SAMPLES` there.
- `tests/unit/support/contract-data.spec.ts` is the spec for this module.
- `src/modules/users/tests/schemas.property.spec.ts` is a property spec that uses the generator.
- `tests/cross-cutting/module-map.spec.ts`, `scripts/lighthouse/evaluate.ts` and `scripts/mutation/ci/cli.ts` are linked to it in the dependency graph. The shown portion of the file does not say how they use it.

## Notes
- The seed is chosen once per process on first use. Reproduce a failing run with `RANDOM_DATA_SEED=<n>`.
- `default` fields are treated as optional because omitting them is valid. Otherwise `invalidPayloads` would assert a 422 the API cannot return.
- Treating `nullable` as optional would silently drop the "missing required field" coverage, so it is excluded.
- The generator never emits a value that violates a regex `pattern`. It fails loudly instead.
- Generated numbers are always whole, even when the generated Zod schema has no explicit `.int()`. An example in the file is `items[].quantity`, which is `integer` in `openapi.yaml` but only `zod.number().min(1)` in the generated schema.
