---
source: src/modules/account/tests/profile-about.spec.ts
generated_at: 2026-12-14T10:26:26.534260+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/profile-about.spec.ts

## Purpose
Vitest unit spec for the `ProfileAbout` card. It checks that the card renders every line for a full account, and only role, creation date and "Not verified" for a bare customer. It also covers how the statistics-consent answer is shown and that nothing renders without a profile.

## Key elements
- **`held`** (`vi.hoisted`): holds the `profile` ref that the mocked store exposes, so tests can set it.
- **`vi.mock('../stores/profile.ts')`**: replaces `useAccountProfileStore` with a plain object whose `profile` is the shared ref.
- **`vi.mock('pinia')`**: keeps the real pinia exports but makes `storeToRefs` an identity function. This works because the mocked store is a plain object.
- **`mountWith(profile?)`**: writes a partial `AccountView` into the mocked store (via `asStub`) or clears it, then mounts `ProfileAbout` with the `vuetify` and `i18n` plugins.
- **`beforeEach`**: sets a fresh active Pinia and loads the `en` locale.
- **Tests** (`describe('ProfileAbout')`):
  - A full account shows role `editor`, a created date, "Terms accepted" with the `2026-01,` version, "Statistics consent" with `Yes, `, and no "Not verified".
  - A bare customer shows role "Customer", "Not verified", and no terms or consent lines.
  - A consent refusal shows `No, ` with its date.
  - Consent with no date shows `Yes` alone, without `Yes, `.
  - With no profile, `[data-test=profile-about]` does not exist.

## Relationships
- **`src/modules/account/components/ProfileAbout.vue`**: the component under test. It is queried through the `data-test` hooks `profile-about`, `profile-about-role` and `profile-about-created`.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called at import time, before the mocks and the mount.
- **`tests/support/stub.ts`**: `asStub<AccountView>` casts the partial profile objects to the full type.

## Notes
- The module doc says the server sends no role for a customer, so the card shows "Customer" when `role` is missing.
- A refusal is displayed with its date because the consent date also changes when consent is refused.
- Assertions use English strings, so the tests depend on the `en` locale being loaded.
- The profile store module (`../stores/profile.ts`) is mocked, so the real store is never used.
- `held.profile` is assigned inside the `vi.mock` factory. `mountWith` only writes to it if it is set.
