---
source: tests/support/unit/fixtures-locales.ts
source_sha256: 99ac55dd84511b14ff0aeda75edaa36fb0fd5ef68a935db5e8ba174650129d6e
context_sha256: c2565ea61a8cfef8d1b39a9a6ef71a75cf2fddf4d2214a24fcd22e019526c45c
generated_at: 2026-12-14T14:32:49.256984+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/fixtures-locales.ts

## Purpose
A typed test-fixture factory for the `locales` module's contract entity, `Language`. It builds a valid language as `GET /locales` lists it and validates it against the generated `GetLocaleResponse` schema, so a spec that overrides a field with a value the contract rejects fails at the factory rather than later. The file is marked `// requires-module: locales` and is deleted together with that module.

## Key elements
- `aLanguage(overrides?: Partial<Language>): Language` – the only export. It returns a `Language` with these defaults, with `overrides` spread on top:
  - `tag: 'en'`, `name` and `nativeName: 'English'`, `direction: 'ltr'`
  - `active: true`, `apps: ['demo-fe']`, `source: 'static'`
  - `entryCount: 0`, `revision: 1`
  - `actions`: `update`, `activate`, `deactivate` and `delete`, all `false`
  - `baseLanguage` defaults to `overrides.tag ?? 'en'`, so the base language is the tag's own unless a case says otherwise.

## Relationships
- Calls `contractBody<Language>(GetLocaleResponse, …)` from `tests/support/unit/orval-fixture-schema.ts` to check the object against the generated schema (`GetLocaleResponse` from `@api/schemas`).
- Uses the `Language` type from `@types`.
- Consumers are the product specs in `src/modules/products/tests/`: the `product-create-*` and `product-edit-*` specs (including `product-edit-locale-race` and `product-edit-translations-link`) and `store.spec.ts`. `tests/unit/app/forget-viewer-queries-shop.spec.ts` uses it too.

## Notes
- Validation is a check only. `contractBody` parses the object through the schema, but the factory returns the original object, not the parse result.
- A spec that overrides `tag` also gets a matching `baseLanguage`, unless it overrides `baseLanguage` explicitly.
- Because the whole file is tied to the `locales` module, removing the module means removing this file and updating its consumers.
