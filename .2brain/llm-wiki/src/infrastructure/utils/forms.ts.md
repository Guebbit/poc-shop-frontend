---
source: src/infrastructure/utils/forms.ts
source_sha256: ddfc5e0f1310c8bcc104b20a35e3d84d92047604e028f8f9b15e70c061a314d4
context_sha256: 6be23e3bfaa666b6f70ec9bb48c88b61ac392eecdf5754e49fcc87bba25ed34b
generated_at: 2026-12-14T10:03:02.035830+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/forms.ts

## Purpose
The form-to-wire boundary. Translates form state into API request bodies: on the wire `null` clears an optional field (RFC 7396), an omitted key leaves it untouched, and `''` is legal only where the schema allows it. Text inputs know none of this, so this file translates once, using the loaded record to decide what changed and the generated Zod schema to decide how "empty" is spelled.

## Key elements
- `shapeBody(schema, form, baseline?)` — core synchronous shaper. Returns a `Record<string, unknown>`. With a `baseline` (a PATCH), unchanged fields are omitted. Without one (create or PUT), everything the form holds is sent. It validates nothing and never throws.
- `toRequestBody(name, form, baseline?)` — async wrapper. Dynamically imports `@api/schemas`, looks up the schema by export name, and calls `shapeBody`. The result is typed as `z.input` of that schema.
- `BodySchemaName` — type: the keys of `@api/schemas` that end in `Body`.
- `uploadThenClear(body, sendUpload, sendClears)` — splits a body into non-null entries (sent as the multipart upload) and `null` entries (sent afterwards as a JSON PATCH). The second request fires only if a `null` is present. It returns the last response sent.
- `WithoutClears<T>` / `OnlyClears<T>` — mapped types for the two halves of that split.
- `omitNulls(patch, keys)` — returns a fresh object with only the non-null entries among `keys`. Used where the wire accepts `null` but the local cached shape never holds it.
- Internal helpers:
  - `isEmpty` treats `undefined`, `null` and `''` as empty.
  - `unwrapField` strips optional/nullable wrappers.
  - `childSchema` finds the schema of an object or record child.
  - `spellEmpty` probes the schema with `safeParse` to pick `''`, `null`, or omission.
  - `shapeField` and `shapeObject` recurse through plain objects.
  - `unchanged` compares against the baseline, treating all empties as equal.

## Relationships
- Depends on `lodash-es` (`isEqual`, `isPlainObject`) and on `zod` (types only).
- Depends on `@api/schemas`, the generated contract schemas, via a type-only import and the dynamic import in `toRequestBody`.
- The header refers to `validateRequestAgainstContract`, a twin that flags call sites that skipped this shaping. It is not defined in this file.
- The graph neighbors `scripts/lighthouse/evaluate.ts` and `tests/cross-cutting/module-map.spec.ts` are related through the dependency graph. The file content shows no direct interaction with either.

## Notes
- Bundle size is a hard constraint. `@api/schemas` is imported as a type only, because a value import would pull a ~350 KB contract chunk into every entry bundle. Zod is likewise imported as types only, with schemas inspected through `.type` and `.unwrap()` rather than `instanceof`.
- `spellEmpty` rule: `''` is kept if the field accepts it. Otherwise it becomes `null` if the field accepts `null`. Otherwise the key is omitted. For a key the schema does not know (such as an upload), the raw value passes through.
- Nested plain objects are diffed recursively. With a baseline, a nested object that ends up empty is omitted. Without one, `{}` is kept as a real value.
- Arrays, files, numbers and non-empty strings pass through unchanged.
- `uploadThenClear` is not atomic. If the clears request fails, the caller sees the rejection and the form stays dirty.
