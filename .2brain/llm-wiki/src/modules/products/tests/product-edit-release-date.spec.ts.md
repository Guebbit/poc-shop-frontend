---
source: src/modules/products/tests/product-edit-release-date.spec.ts
source_sha256: 14db049d919050f18a436297bd9ff1b44ee59afd7eb5c612e38dec6dbbbeb702
context_sha256: 687d9c671d1a025d63a23c84a0dcd815ee4ded23433001539bdb60c48401bf64
generated_at: 2026-12-14T12:27:12.666489+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/product-edit-release-date.spec.ts

## Purpose
Vitest spec for the release-date field on the product edit form (`ProductEdit.vue`). It checks that the date is hydrated from the admin record into a `date` input. It also checks that an untouched date is left out of the PATCH, because moving a date notifies buyers who have already paid. A changed date is sent as a plain day, and a cleared date is sent as `null`. The spec also covers the "preorder" hint under the input and an additional section that gates on user permissions (see Notes).

## Key elements
- **Router and mocks**: `wireModulesIntoCore()` runs at load, and `@/infrastructure/http` is mocked so `orvalMutator` is a `vi.fn()`. A memory-history router carries the real module routes from `collectModuleRoutes(enabledModules)` under `/:locale`.
- **`deferred()`**: creates a promise the spec resolves itself, so the admin record can land strictly after the locales response. Otherwise the tab bar never opens.
- **`echo(body)`**: builds an `aProduct` fixture (id `p1`, "Widget") merged with the given fields. It serves as both the admin record and the PATCH reply.
- **`lastPatch()`**: returns the last `orvalMutator` call whose config has `method === 'PATCH'`. It throws if none was sent.
- **`mountHydrated(adminRecord)`**: mounts `ProductEdit` with `id: 'p1'`, plus the router, vuetify and i18n. It routes mocked calls by URL (`/locales`, `GET /products/p1`, `/shop` with timezone `Europe/Rome`, and PATCH). It resolves locales, flushes, resolves the admin record, then flushes again.
- **`hintOf(wrapper)`**: returns the text of `[data-test=product-release-date-field]`.
- **`signIn(rules)`**: sets a manager viewer on the session store and gives it a CASL `createMongoAbility(rules)` as `tenantAbility`.
- **`describe('ProductEdit — release date')`**: covers five cases.
  - The input shows `2027-03-15`.
  - An untouched date is omitted from the PATCH.
  - A changed date is sent as `2027-04-01`, validated against `schemas.UpdateProductByIdBody` via `contractRequest`.
  - A cleared date is sent as `null`.
  - A product with no date sends no `releaseDate`.
- **`describe('ProductEdit — the preorder hint…')`**:
  - A future date shows the `product-edit-page.hint-release-date-preorder` hint.
  - The hint still shows when `recordAvailability` marks the product `out_of_stock`.
  - Hidden (`active: false`) or off-sale (`purchasable: false`) products get the plain hint.
  - A past date or no date gets the plain hint.
  - A nested block fakes only `Date` (system time `2030-06-01T23:30:00Z`) and calls `loadShop()`. It checks that "today" follows the shop's Rome calendar: `2030-06-02` is not ahead, and `2030-06-03` is.

## Relationships
- **`src/modules/products/views/ProductEdit.vue`**: the component under test.
- **`src/modules/products/availability.ts`**: `clearAvailability` and `recordAvailability` reset and seed per-product availability.
- **`src/modules/products/tests/product-fixtures.ts`**: provides `aProduct`.
- **`src/infrastructure/http/index.ts`**: `orvalMutator` is mocked here, and every request the form makes goes through it.
- **`tests/support/stub.ts`**: `asStub` builds a partial `ProductAvailability`.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore`.
- **`tests/support/unit/fixtures-locales.ts`**: `aLanguage`.
- **`tests/support/unit/orval-fixture-schema.ts`**: `parseOrvalFixture` shapes mocked responses, and `contractRequest` validates request bodies against the generated schemas.
- **`tests/support/unit/fake-session.ts`**: `signInForTest`.
- **Shop module**: `loadShop`, `resetShop` and `aShop` supply the shop time zone.

## Notes
- The header says mounting mirrors `product-edit-purchasable.spec.ts`. `deferred` is the same helper as in `product-edit-locale-race.spec.ts`.
- `lastPatch` matches the uppercase `'PATCH'`, because the generated client sends methods uppercase. The comment says this form always sends PATCH, never PUT.
- In the shop-calendar block only `Date` is faked, so promises and the router keep real timers.
- After the hint tests, the file defines `signIn` and starts a `patched…` helper. Together they appear to set up permission-based tests, but the rest of the file isn't shown, so those tests aren't documented here.
