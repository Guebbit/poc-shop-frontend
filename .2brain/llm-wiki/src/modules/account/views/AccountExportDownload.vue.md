---
source: src/modules/account/views/AccountExportDownload.vue
<<<<<<< HEAD
generated_at: 2026-12-14T10:34:25.627176+00:00
=======
source_sha256: 3a6a31c5a0bfda6c4a6d96aa0a0a2539813d238097139e68bc9ad2711e9f99ed
context_sha256: e8efebe9983aeeaee763769ce131664c9354adaeffb8aa43a341ccfd006dde97
generated_at: 2026-12-19T06:17:52.499223+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/views/AccountExportDownload.vue

## Purpose
<<<<<<< HEAD
The page that the "your data export is ready" email links to. It reads the account export's status and, when the export is ready, lets the signed-in user download it. The route requires authentication, and the download route asks for a fresh session through the step-up interceptor, so a forwarded email link does not give anyone the file.

## Key elements
- **Component name block**: a plain `<script>` that sets `name: 'AccountExportDownloadPage'`, because `<script setup>` can't declare a name. The name is used by devtools and `<KeepAlive>`.
- **`exportStatus` / `statusKnown`**: `exportStatus` holds the fetched `AccountExport`, or `undefined` if none was found. `statusKnown` becomes true once the read has answered, so "none" is not claimed too early.
- **`onMounted` status read**: calls `fetchAccountExport()` from the profile store. A failure is toasted through `useAmbientError`, because the page has no form for an inline error.
- **`handleDownload`**: clears the previous error, `exportGone` and `saved`, then sets `downloading`. It calls `downloadAccountExport()` and passes the result to `saveDownload(file)`, so the file is saved under the name the server gives it (`account-export-<date>.json`). If the response has no body, nothing is saved and `saved` stays false. On failure it sets `exportGone` when `absentIs(error, 404)` is true and reports the error via `useBlockingError`. `downloading` is reset in `finally`.
- **Template**:
  - A status paragraph for `ready` (with `formatDate(expiresAt)`), `building`, `failed`, or none once the status is known.
  - A primary download button, disabled unless the status is `ready` and no download is running.
  - A success alert after saving.
  - An `InlineErrorAlert` for download errors.
  - The "gone" hint, shown only when there is an error and `exportGone` is true.
  - `data-test` hooks: `account-export-building`, `-failed`, `-none`, `-download`, `-saved` and `-error`.

## Relationships
- **`src/modules/account/stores/profile.ts`**: `useAccountProfileStore` supplies `fetchAccountExport` and `downloadAccountExport`, the page's only data access.
- **`src/infrastructure/utils/logger.ts`**: this file does not import the logger directly.
- **`src/modules/account/tests/account-export-download-view.spec.ts`**: the test for this view. The `data-test` attributes are the selectors it would use.

## Notes
- The download is a button press, not an automatic download on mount. A mail scanner that prefetches the link must not trigger the download, and browsers are more willing to save a file the visitor asked for.
- The status is read first so that a link opened after a new export was requested shows the current state (building, failed, ready until a date, or none) instead of generic text.
- The "gone" hint is the same translation key (`account-export-page.gone-hint`) in two places. It shows when the status read finds no export. It also shows after a 404 on download, when the status had said `ready` but the file had expired or been replaced.
- Other imports not in the graph neighbors: `saveDownload` (`@/infrastructure/http/download.ts`), `useBlockingError`, `useAmbientError`, `absentIs`, `formatDate`, the `AccountExport` type, `InlineErrorAlert`, and `vue-i18n` for the `account-export-page.*` strings.
=======
The page that the "your data export is ready" email links to. It reads the current export's status and, when the export is ready, lets a signed-in user download it with a button. The route needs an authenticated session. The download route asks for a fresh one, and the step-up interceptor prompts for it transparently. A forwarded mail therefore gives nobody the file. The download is a button, not an on-mount action, so a mail scanner that prefetches the link can't trigger it.

## Key elements
- **Named component block** (`<script>`): sets `name: 'AccountExportDownloadPage'` for devtools and `<KeepAlive>`, because `<script setup>` can't declare a name.
- **`exportStatus` / `statusKnown`**: hold the `AccountExport` (or `undefined` when none) and whether the status read has answered. "None" is not shown before it has.
- **`onMounted` fetch**: calls `fetchAccountExport()` and stores the result. A failed read goes to `useAmbientError()`, which toasts it, since the page has no form to host an inline error.
- **`handleDownload`**: clears the previous state, sets `downloading`, and calls `downloadAccountExport()`. If a file comes back, it calls `saveDownload(file)` and sets `saved`. An empty success body saves nothing and claims nothing. On failure it sets `exportGone` from `absentIs(error, 404)` and passes the error to `reportDownloadError`.
- **`useBlockingError()`**: provides `downloadError`, `reportDownloadError` and `clearDownloadError`, which show an inline error next to the button.
- **Template**: shows a message by status (`ready` with an expiry date from `formatDate`, `building`, `failed`, or the "none" hint once the status is known). It also shows the download button, a success alert, an `InlineErrorAlert`, and an extra gone-hint after a 404. The button is disabled unless the status is `ready`, or while a download is running.

## Relationships
- **`src/modules/account/stores/profile.ts`**: `useAccountProfileStore` supplies `fetchAccountExport` and `downloadAccountExport`.
- **`src/infrastructure/utils/logger.ts`**: it is a graph neighbor, but this file doesn't import it.
- **`src/modules/account/tests/account-export-download-view.spec.ts`**: the view's spec. The `data-test` attributes (`account-export-building`, `-failed`, `-none`, `-download`, `-saved`, `-error`) are the hooks it can target.
- **`tests/unit/scripts/mutation/ci/waves.spec.ts`**: it is a graph neighbor, but this file shows no direct interaction with it.
- It also uses `saveDownload`, `absentIs`, `useBlockingError`, `useAmbientError`, `formatDate`, `InlineErrorAlert`, and vue-i18n keys under `account-export-page.*`.

## Notes
- The "kept for a few days" hint (`gone-hint`) appears in two cases. One is when the status read finds no export. The other is when a download fails with a 404, meaning the status said `ready` but the file had expired or been replaced.
- The server names the saved file (`account-export-<date>.json`).
>>>>>>> core
