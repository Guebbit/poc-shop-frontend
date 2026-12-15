---
source: tests/unit/infrastructure/utils/forms.spec.ts
generated_at: 2026-12-14T14:50:48.450236+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/forms.spec.ts

## Purpose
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
