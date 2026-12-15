---
source: src/modules/account/tests/profile-export-data.spec.ts
source_sha256: 0ddf624c00be35ebff3017f282202cba022ac69cf87a419037a3d3ad230a673f
context_sha256: f65f8bc14ede550a1480af01facd5ad51ca479579dfab37694393f8b38e7c548
generated_at: 2026-12-14T10:27:42.825375+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/profile-export-data.spec.ts

## Purpose
Vitest spec for the `ProfileExportData` component, the profile's "export my data" card. It checks that the card reads the export's status on load, that pressing the button requests an export and says a link will be emailed, that the component never downloads anything itself, and that a refused request shows an error in place.

## Key elements
- `mountComponent()`: spies on `useAccountProfileStore().requestAccountExport` *before* mounting, then mounts `ProfileExportData` with the `vuetify` and `i18n` plugins. Returns `{ wrapper, request }`.
- `EXPORT`: base export payload (`id`, `createdAt`, `actions`) that cases extend with a `status`.
- `statusIs(body?)`: overrides the MSW handler for `GET */account/export`. With a body it returns that JSON. With no body it returns a 404 `application/problem+json` built with `aProblem`, which represents an account with no export.
- `press(wrapper)`: clicks the button inside `[data-test=profile-export-data]` and awaits `flushPromises`.
- `beforeEach`: sets a fresh active Pinia, defaults the status to "no export", and loads the `en` locale.
- Cases, in order:
  - No export: nothing is shown and the store is not called.
  - Status `building`: the requested message says "preparing", including after a reload.
  - Status `ready`: the ready message says "ready until".
  - Status `failed`: the failed message says "failed".
  - Pressing the button: calls the request once and shows "email you a link" with no error.
  - A rejected request: shows the error text and no requested message.
  - A second press that is refused: the error is shown and the earlier requested message is kept.

## Relationships
- `src/modules/account/components/ProfileExportData.vue`: the component under test. It is located through its `data-test` attributes (`profile-export-data`, `-requested`, `-ready`, `-failed`, `-error`).
- `src/modules/account/stores/profile.ts`: supplies `useAccountProfileStore`. Its `requestAccountExport` action is spied on and mocked to resolve or reject.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called once at module load, before the tests run.
- `tests/support/unit/msw-server.ts`: the shared MSW `server`, used to stub the status endpoint per test.
- `tests/support/unit/fixtures.ts`: `aProblem(status, errors)` builds problem-details bodies, both as the 404 response and as the rejection value.
- `tests/support/stub.ts`: `asStub<never>()` casts partial export objects to the action's resolved type.

## Notes
- The spy must be installed before mount, because the component destructures the store action during setup.
- The status read goes through MSW, while the request action is mocked at the store. The two paths are stubbed differently.
- Tests return promise chains instead of using `async`/`await`.
