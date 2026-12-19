---
source: src/modules/account/views/AccountExportDownload.vue
generated_at: 2026-12-19T11:17:20.294129+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/views/AccountExportDownload.vue

## Purpose
The page that the "your data export is ready" email links to. It reads the current state of the account export (building, ready until a date, failed, or none) and offers a download button only when the export is ready. The route needs a signed-in session, and the download route asks for a fresh one. A forwarded email therefore doesn't give anyone else the file. The download is a button click, not an on-mount action, so a mail scanner that prefetches the link can't trigger it.

## Key elements
- **Named component block**: a plain `<script>` block exports `name: 'AccountExportDownloadPage'`, because `<script setup>` cannot declare a name. The name is used for devtools and `<KeepAlive>`.
- **`exportStatus`**: a ref holding the `AccountExport` returned by `fetchAccountExport()`. It is `undefined` if no export was found.
- **`statusKnown`**: a ref that becomes `true` once the status read has answered. It stops the "none" message from showing before then.
- **`onMounted` status read**: calls `fetchAccountExport()` and stores the result. A failure goes to `useAmbientError()`, which shows a toast, since the page has no form for an inline error.
- **`useBlockingError()`**: provides `downloadError`, `reportDownloadError` and `clearDownloadError` for failures shown next to the button.
- **`saved`, `exportGone`, `downloading`**: refs for the success message, the 404 hint and the in-flight state.
- **`handleDownload`**: clears the previous state, then calls `downloadAccountExport()`. If a file comes back, it calls `saveDownload(file)` and sets `saved`. An empty success result saves nothing and claims nothing. On failure it sets `exportGone` from `absentIs(error, 404)` and reports the error. `downloading` is reset in `finally`.
- **Template**: shows a message by status:
  - `ready`: the intro plus the expiry date from `formatDate(expiresAt)`.
  - `building`.
  - `failed`.
  - none, only once `statusKnown` is true.

  The download button is disabled while downloading or when the status isn't `ready`. A success alert, an `InlineErrorAlert` and the "gone" hint complete the page. Test hooks use `data-test` attributes such as `account-export-download`, `account-export-saved` and `account-export-error`.

## Relationships
- **`src/modules/account/stores/profile.ts`**: `useAccountProfileStore` supplies `fetchAccountExport` and `downloadAccountExport`, which this view calls.
- **`src/infrastructure/utils/logger.ts`**: it is a graph neighbor, but the file doesn't import it directly, so no interaction is visible here.
- **`src/modules/account/tests/account-export-download-view.spec.ts`**: the spec for this view. The `data-test` attributes are the hooks it would use.
- **`tests/unit/scripts/mutation/ci/waves.spec.ts`**: a graph neighbor. No direct interaction is visible in this file.
- **Other imports**:
  - `saveDownload` from `@/infrastructure/http/download.ts`.
  - `useBlockingError`, `absentIs`, `useAmbientError` and `formatDate` from `@/infrastructure/utils/`.
  - `InlineErrorAlert` from `@/ui/molecules/`.
  - `AccountExport` from `@types`.
  - `useI18n`, which provides the `account-export-page.*` strings.

## Notes
- The "gone" hint appears in two places. It shows when the status read finds no export, and it shows under the error alert when a download fails with a 404. A 404 there means the status said `ready` but the file had expired or been replaced.
- The step-up (fresh session) prompt is described as handled transparently by an interceptor. This file contains no code for it.
