---
source: src/modules/products/tests/product-edit-stale-record.spec.ts
source_sha256: 216b07ffa95a9dc3a2497c42992e40e6c27db46e4629b6f315350e8453b60530
context_sha256: adcdddc7ed87f3a56c99c5690ec5bc9abed6cc1b1a0498280b3a399c17ffa99a
generated_at: 2026-12-14T12:27:28.121627+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/product-edit-stale-record.spec.ts

## Purpose
Vitest spec for `ProductEdit.vue` covering the case where a save is answered with HTTP 412 (the product changed since the form loaded it). It checks that the form shows an in-place warning (not an error), offers a "reload latest" action that re-reads the admin record, and never resends the stale edit on its own.

## Key elements
- **`router`**: memory-history router that mounts the real module routes (`collectModuleRoutes(enabledModules)`) under `/:locale`.
- **`LOCALES_RESPONSE`**: `GET /locales` answer with one active language, `en`, as both default and fallback.
- **`echo(body)`**: builds an `aProduct` fixture for `p1` (Widget, 9.99 EUR) with overrides merged in. It stands in for the admin record, so the post-submit reload has a valid record to land on.
- **`PRECONDITION_FAILED`**: `aProblem(412, …)` with code `PRECONDITION_FAILED`. It represents the reject envelope `onResponseReject` builds for the API's 412.
- **`adminReads()`**: counts mocked `GET /products/p1` calls.
- **`mountRefused()`**: mocks `orvalMutator` to answer `/locales` and the admin `GET`, and to reject every `PATCH` with the 412 envelope. It then mounts `ProductEdit` (prop `id: 'p1'`) with the router, vuetify and i18n plugins, and returns the wrapper after `flushPromises`.
- **`beforeEach`**: fresh Pinia, resets the `orvalMutator` mock, loads the `en` locale, and navigates to `/en/products/p1/edit`.
- **Tests**, in `describe('ProductEdit — a save answered 412')`:
  1. The `product-edit-submit-error` alert contains `generic.error-stale-record`, has a `warning` class, and the `product-edit-reload-latest` button exists.
  2. Clicking reload adds exactly one admin `GET`, then removes both the button and the alert.
  3. After one submit there is exactly one `PATCH`, so the edit is not resent.

## Relationships
- **`ProductEdit.vue`**: the component under test. The spec relies on its `data-test` hooks `product-edit-submit-error` and `product-edit-reload-latest`.
- **`@/infrastructure/http`** (`src/infrastructure/http/index.ts`): `orvalMutator` is replaced with a mock function through a module mock. All HTTP behavior in the spec comes from this mock.
- **`product-fixtures.ts`**: provides `aProduct`.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called at import time.
- **`tests/support/unit/fixtures-locales.ts`**: provides `aLanguage`.
- **`tests/support/unit/fixtures.ts`**: provides `aProblem`.
- **`tests/support/unit/orval-fixture-schema.ts`**: `parseOrvalFixture(method, path, body)` validates the mocked responses.
- The spec also uses `@/i18n`, `@/ui/vuetify`, `@/kernel/registry` and `@/modules` for the real i18n, UI and routing setup.

## Notes
- The module doc says mounting mirrors `product-edit-no-withdrawal.spec.ts`, and that the view depends on its sequencing.
- The `PATCH` rejection throws a plain envelope object, not an `Error`. This is the client's rejection contract, so the `prefer-promise-reject-errors` lint rule is disabled on that line.
- The mock treats any unmatched request as resolving to `undefined`.
