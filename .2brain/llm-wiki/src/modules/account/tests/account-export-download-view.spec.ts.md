---
source: src/modules/account/tests/account-export-download-view.spec.ts
source_sha256: 4f595ca547c714effc1af43b3114a81587f43bd32e7e3ea890a3cbd9fda371a1
context_sha256: cd97bfe5cee861c0acbbc285c8b0ecdf35e7e8000f5d5313e02f75ab460c3695
generated_at: 2026-12-14T10:18:10.263935+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/account-export-download-view.spec.ts

## Purpose
Vitest spec for the `AccountExportDownload` page, the page the "your data export is ready" email links to. It checks that the page reads export status over the shared MSW server and downloads nothing until the visitor presses the button. It also checks that the file is saved under the server-supplied name, and that a missing file blocks in place with an error.

## Key elements
- `wireModulesIntoCore()`: called at module load to register the app modules before anything mounts.
- `vi.mock('@guebbit/js-toolkit')`: keeps the real exports but replaces `downloadBlob` with a spy. jsdom can't save through a throwaway link, so the tests assert only what `downloadBlob` receives.
- `router`: a memory-history router with the real module routes (`collectModuleRoutes(enabledModules)`) under `/:locale`. The page reads its export id from the route.
- `mountPage()`: spies on `downloadAccountExport` on the profile store, then mounts the view with the router, vuetify and i18n plugins. It returns `{ wrapper, download }`.
- `EXPORT_FILE`: a `File` with a dated `.json` name, used as the resolved download and as the expected name passed to `downloadBlob`.
- `statusIs(body?)`: overrides the MSW `GET */account/export` handler. It returns the given body, or a 404 `application/problem+json` response when called with no body.
- `READY`: a fixture for a ready export with `actions`, `createdAt` and `expiresAt`.
- `beforeEach`: sets up a fresh Pinia, clears mocks, sets status to `READY`, loads the `en` locale and navigates to `/en/account-export`.

Test groups:
- **`AccountExportDownload status`**:
  - A ready export shows "kept until" and an enabled button.
  - A `building` export shows the building marker and a disabled button.
  - A `failed` export shows the failed marker and a disabled button.
  - With no export (404), the "none" marker appears only after the status request settles, and the button is disabled.
- **`AccountExportDownload`**:
  - No download is triggered on mount.
  - A click calls the store's `downloadAccountExport` once, passes the file to `downloadBlob` with the server's file name, and shows the saved marker.
  - A 404 rejection shows the error text and the "Request a new one from your profile" hint, and nothing is saved.
  - A 500 rejection shows the error without that hint.
  - An `undefined` response saves nothing and shows neither the saved nor the error marker.
  - The button is disabled while a download is in flight, so a double click calls the store once, and it is re-enabled afterwards.

## Relationships
- `src/modules/account/views/AccountExportDownload.vue`: the component under test, found through `data-test=account-export-*` selectors.
- `src/modules/account/stores/profile.ts`: supplies `useAccountProfileStore`. `downloadAccountExport` is spied here, before mount, because the view destructures it at setup.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`.
- `tests/support/unit/msw-server.ts`: provides the shared `server` used to stub the status endpoint.
- `tests/support/unit/fixtures.ts`: provides `aProblem` for building problem-style error bodies and rejections.

## Notes
- The status read goes over HTTP via MSW, but the download itself is mocked at the store, so the file fetch is not exercised over HTTP.
- The spy must be created before `mount`, so always use `mountPage()`.
- Tests chain promises with `flushPromises()` instead of `async/await`.
