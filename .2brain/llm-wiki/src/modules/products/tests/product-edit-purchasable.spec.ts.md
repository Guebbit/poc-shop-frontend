---
source: src/modules/products/tests/product-edit-purchasable.spec.ts
source_sha256: 64df75dcca762bd03045bd03a0fbac1043d0ef52d6a198868e42a6c0a7bde356
context_sha256: 92684128e10dc7bb96c4ed854696ab26fc9baea8f876178473953b93940a8fe6
generated_at: 2026-12-14T12:26:51.616881+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/product-edit-purchasable.spec.ts

## Purpose
Vitest spec verifying that the `ProductEdit` form round-trips the `purchasable` (off-sale) flag. The flag is hydrated from the admin record and sent on every PATCH. The PATCH body is validated against the contract's own schema (`UpdateProductByIdBody`), so drift in what the form sends fails here. Mounting mirrors `product-edit-no-withdrawal.spec.ts`.

## Key elements
- `router`: memory-history router with a `/:locale` parent route whose children come from `collectModuleRoutes(enabledModules)`.
- `LOCALES_RESPONSE`: `GET /locales` answer with one active language (`en`), which is also the fallback.
- `deferred<T>()`: promise whose resolve the test controls. It makes the admin record land strictly after the locales response, or the tab bar never opens. The same helper appears in `product-edit-locale-race.spec.ts`.
- `echo(body)`: builds a valid product (via `aProduct`) merged with overrides. It serves as both the admin record and the PATCH reply, so the post-submit reload has something valid to land on.
- `lastPatch()`: returns the config of the last `orvalMutator` call with `method === 'PATCH'`. It throws if none was sent.
- `mountHydrated(adminRecord)`: mocks `orvalMutator` per URL and method, mounts `ProductEdit` with `id: 'p1'`, and resolves locales, then the admin record, with a flush after each. Returns the wrapper.
- Tests under `describe('ProductEdit — purchasable round-trip')`:
  - An off-sale product (`purchasable: false`) shows `[data-test=product-purchasable-field]`. After submit, the PATCH body passes `contractRequest(schemas.UpdateProductByIdBody, …)` and contains `purchasable: false`.
  - `purchasable: true` is sent as `true`, never omitted.
  - A record with no flag is read as on sale, so `true` is sent.

## Relationships
- `src/modules/products/views/ProductEdit.vue`: the component under test.
- `src/infrastructure/http/index.ts`: `orvalMutator` is replaced with a mock. Every request goes through it, and the spec inspects its calls.
- `src/modules/products/tests/product-fixtures.ts`: `aProduct` builds the product payloads.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time, before the router is built.
- `tests/support/unit/fixtures-locales.ts`: `aLanguage()` supplies the locale entry.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` validates mock responses against the contract. `contractRequest` validates the outgoing PATCH body.
- The spec also uses `@api/schemas`, `@/i18n`, `@/ui/vuetify`, `@/kernel/registry` and `@/modules`.

## Notes
- `lastPatch()` matches the uppercase `'PATCH'` that the generated client sends. `parseOrvalFixture` does its own case-insensitive lookup.
- The form always sends PATCH, never PUT.
- `beforeEach` resets the Pinia store and the `orvalMutator` mock, loads the `en` locale, and navigates to `/en/products/p1/edit`.
