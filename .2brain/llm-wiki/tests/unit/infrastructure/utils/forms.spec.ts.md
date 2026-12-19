---
source: tests/unit/infrastructure/utils/forms.spec.ts
generated_at: 2026-12-19T12:23:00.215316+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/forms.spec.ts

## Purpose
Unit tests for the form-body helpers in `src/infrastructure/utils/forms.ts`: `shapeBody`, `toRequestBody`, `uploadThenClear` and `omitNulls`. They pin down how form values become API request bodies that the generated zod schemas (`@api/schemas`) accept. Empty fields are cleared, omitted or kept depending on what the schema allows, and PATCH bodies are diffed against the loaded record.

## Key elements
- **`translated`** (local schema): a strict object with a `translations` record. Each locale maps to either a nullable strict object (`title`, and `description` as `nullish`) or `null`. It stands in for the generator's translated-record body shape, so the generic rule is tested without tying it to one module.
- **`shapeBody` tests** (using `UpdateUserByIdBody` as the PATCH schema):
  - A cleared nullable field (`phone: ''`) becomes `null`. A pattern-guarded field (`locale: ''`) does too.
  - An emptied field with no clear spelling is omitted. The case uses `CreateWebhookSubscriptionBody`, where a create has nothing to clear.
  - `''` is kept where the schema accepts it (`CreateLocaleEntryBody.value`).
  - Undefined keys are never emitted.
  - Keys the schema doesn't know pass straight through. The case uses a `Blob` as `imageUpload`.
  - The output passes `patch.safeParse`.
- **Baseline (PATCH) tests**:
  - Fields equal to the loaded record are omitted.
  - `''`, `undefined` and `null` count as the same empty value, so an untouched empty is not a clear.
  - Emptying a field that had a value sends `null`.
  - Arrays are compared deeply (`UpdateWebhookSubscriptionBody.eventTypes`).
- **Nested object tests**: a removed locale stays `null`. Nested objects are diffed against their own baseline, and unchanged parts are dropped.
- **`toRequestBody`**: given a schema name (`'UpdateUserByIdBody'`), it loads that schema and shapes the body. The test expects a promise resolving to `{ phone: null }`.
- **`uploadThenClear`**:
  - With no nulls, it makes a single upload call and returns the upload result.
  - Nulls are removed from the upload payload and sent afterwards through `clear`, whose result is returned.
  - If the upload rejects, `clear` is never called and the error propagates.
- **`omitNulls`**: for the listed keys, it keeps non-null values and drops nulls. Keys outside the list are ignored.

## Relationships
- Imports `shapeBody`, `toRequestBody`, `uploadThenClear` and `omitNulls` from the module under test, `src/infrastructure/utils/forms.ts`. It has no graph neighbors.
- Uses generated schemas from `@api/schemas`: `UpdateUserByIdBody`, `CreateWebhookSubscriptionBody`, `CreateLocaleEntryBody` and `UpdateWebhookSubscriptionBody`.
- Uses `zod` to build the local `translated` schema, and `vitest` for the test runner and mocks.

## Notes
- The header comment `// requires-module: locales, users, webhooks` says the tests depend on those API modules' generated schemas being present.
- Because the tests use real generated schemas, they can fail if the API schema changes. For example, if `phone` stops being nullable, the first test fails.
