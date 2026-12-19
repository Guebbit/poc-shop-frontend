---
source: tests/unit/infrastructure/utils/forms.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T14:50:48.450236+00:00
=======
generated_at: 2026-12-19T06:40:45.240063+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/forms.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit tests for the form-body helpers in `src/infrastructure/utils/forms.ts`: `shapeBody`, `toRequestBody`, `uploadThenClear` and `omitNulls`. They check how form values are turned into API request bodies, including how cleared fields are spelled and how PATCH bodies are diffed against a loaded record.

## Key elements
- **`translated`** — a local zod strict-object schema that mimics a generated translated-record body (`translations`: a record of locale to a nullable strict object with `title` and `description`). It is local because the tests target the generic shape rule rather than any one module's body.
- **`describe('shapeBody')`** — uses generated schemas from `@api/schemas` (`UpdateUserByIdBody`, `CreateWebhookSubscriptionBody`, `CreateLocaleEntryBody`, `UpdateWebhookSubscriptionBody`). It covers:
  - An emptied field becomes `null` if the schema is nullable or pattern-guarded (e.g. `phone`, `locale`).
  - An emptied field with no clear spelling is omitted (a create has nothing to clear).
  - `''` is kept where the schema accepts it.
  - Undefined keys are never emitted.
  - Keys the schema doesn't know (e.g. a `Blob` `imageUpload`) pass through unchanged.
  - With a baseline (PATCH), fields equal to the loaded record are omitted. `''`, undefined and null count as the same value, and arrays are compared deeply. A clear is sent only when the record had a value.
  - Nested objects are diffed against their own baseline. A removed locale stays `null`.
  - The output passes `safeParse` on the same schema.
- **`describe('toRequestBody')`** — checks that it takes a schema name (`'UpdateUserByIdBody'`), loads that schema and shapes the body against it. The result is async (`resolves`).
- **`describe('uploadThenClear')`** — checks that it sends one upload when there are no nulls. Otherwise it strips the nulls from the upload and sends them afterwards as a separate `clear` request, which returns the final result. If the upload rejects, `clear` is never called and the error propagates.
- **`describe('omitNulls')`** — checks that it drops null values only for the listed keys. Non-null values are kept, and keys outside the list are ignored.

## Relationships
No graph neighbors. The file imports `src/infrastructure/utils/forms.ts` (the code under test, via the `@/` alias), the generated schemas from `@api/schemas`, `zod`, and `vitest`.

## Notes
- The header comment `// requires-module: locales, users, webhooks` says the generated schemas used here come from those modules.
- `uploadThenClear` is tested with `vi.fn` stubs for the upload and clear callbacks.
=======
Vitest unit tests for the form-body helpers in `src/infrastructure/utils/forms.ts`: `shapeBody`, `toRequestBody`, `uploadThenClear` and `omitNulls`. They pin down how form values become API request bodies. That covers how cleared fields are spelled, how a PATCH is diffed against the loaded record, and how nulls are split out of multipart uploads.

## Key elements
- **`translated`**: a local zod strict-object schema. It models a generated translated-record body: `translations` is a record of locale to a nullable strict object with `title` and `description`. It is local because the tests target the generic schema-shape rule, not one module's body.
- **`shapeBody` tests**, using schemas from `@api/schemas`:
  - An emptied field becomes `null` if the schema allows it (`phone`). A pattern-guarded field such as `locale` also becomes `null`.
  - An emptied field with no clear spelling is omitted. The case is `CreateWebhookSubscriptionBody.description`.
  - `''` is kept where the schema accepts it (`CreateLocaleEntryBody.value`).
  - `undefined` keys are never emitted.
  - Keys the schema doesn't know pass through untouched (for example a `Blob`).
  - With a baseline (PATCH), fields equal to the loaded record are omitted. `''`, `undefined` and `null` count as the same value. A clear is sent only if the record had a value. Arrays are compared deeply.
  - Nested objects: a removed locale stays `null`, and each nested object is diffed against its own baseline.
  - The result of `shapeBody` passes `patch.safeParse`.
- **`toRequestBody` test**: given a schema name (`'UpdateUserByIdBody'`), it loads that schema and shapes the body asynchronously. The test checks it resolves to `{ phone: null }`.
- **`uploadThenClear` tests**: with no nulls, it makes a single upload call and returns its result. If there are nulls, they are removed from the upload payload and sent afterwards in a separate `clear` call, whose result is returned. If the upload rejects, `clear` is never called and the error propagates.
- **`omitNulls` tests**: for the listed keys only, it drops null values and keeps non-null ones. Keys outside the list are ignored (a null value there is not dropped).

## Relationships
No graph neighbors are listed. The file imports `src/infrastructure/utils/forms.ts` (the code under test, via the `@/` alias), `@api/schemas` (generated request-body schemas used as fixtures), `zod` and `vitest`.

## Notes
- The header comment `// requires-module: locales, users, webhooks` shows the tests depend on schemas from those modules. `UpdateUserByIdBody`, `CreateWebhookSubscriptionBody`, `CreateLocaleEntryBody` and `UpdateWebhookSubscriptionBody` come from them.
- The tests assert behavior against real generated schemas, so schema changes in those modules can break them.
>>>>>>> core
