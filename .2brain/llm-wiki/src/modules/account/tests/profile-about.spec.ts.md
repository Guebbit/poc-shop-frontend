---
source: src/modules/account/tests/profile-about.spec.ts
generated_at: 2026-12-19T11:13:33.330488+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/profile-about.spec.ts

## Purpose
Vitest unit spec for the `ProfileAbout` card. It checks that a full account shows every line, and that a bare customer shows only its role ("Customer", since the server sends none), creation date and "Not verified". It also covers how the analytics-consent answer is rendered.

## Key elements
- `held` (via `vi.hoisted`): holds the `profile` ref that the mocked store exposes. It is hoisted so the mock factory can assign to it.
- `vi.mock('src/modules/account/stores/profile.ts')`: replaces `useAccountProfileStore` with a plain object `{ profile }` backed by a Vue `ref`. The spec writes the path as `../stores/profile.ts`.
- `vi.mock('pinia')`: keeps the real Pinia exports but overrides `storeToRefs` as an identity function. This works because the mocked store is already a plain object of refs.
- `mountWith(profile?)`: sets `held.profile.value` to the given partial `AccountView`, cast with `asStub`, or to `undefined`. It then mounts `ProfileAbout` with the Vuetify and i18n plugins.
- `beforeEach`: sets a fresh active Pinia and loads the `en` locale.
- Test cases:
  - A full account shows the role `editor`, a created date, "Terms accepted" with `2026-01,`, "Statistics consent" with `Yes, `, and no "Not verified".
  - A bare customer shows `Customer` and "Not verified", with no terms or consent lines.
  - A refusal (`analyticsConsent: false` with a date) renders `No, `.
  - A consent answer with no date renders `Yes` without the `Yes, ` prefix.
  - With no profile, `[data-test=profile-about]` is not rendered.
- The tests locate elements through the `data-test` attributes `profile-about`, `profile-about-role` and `profile-about-created`.

## Relationships
- `src/modules/account/components/ProfileAbout.vue`: the component under test. It is mounted directly and reads the profile from the mocked store.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called once at module load, before the mocks are used.
- `tests/support/stub.ts`: `asStub<AccountView>()` casts partial profile objects to the full type.

## Notes
- Assertions depend on English strings, so the `en` locale must be loaded in `beforeEach`.
- The date and text checks are loose: the created date is only asserted to be non-empty, and the consent date is matched by the `Yes, ` or `No, ` prefix.
