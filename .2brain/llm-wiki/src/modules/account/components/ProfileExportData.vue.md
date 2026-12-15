---
source: src/modules/account/components/ProfileExportData.vue
source_sha256: d1980dccf760d1075e9faf1c501b0c482a79625feb6932c0b8ecbee247165d5f
context_sha256: 8fe03cbccb84ec707fa4342257912e115a0d4821cc3ebe414b3c0a8f0db67444
generated_at: 2026-12-14T10:10:27.243878+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/ProfileExportData.vue

## Purpose
A profile-page card that lets a user request a GDPR export of their own data. The API builds the export in the background and emails a link to a download page (`src/modules/account/views/AccountExportDownload.vue`). The card shows the export's current status: building, ready until a date, or failed. The status is read on load, so a reload or another device shows the same state.

## Key elements
- **Named script block**: a plain `<script>` exporting `name: 'ProfileExportData'`, so devtools and `<KeepAlive>` get a stable name alongside `<script setup>`.
- **`POLL_MS`**: 15 000 ms, the delay between status reads while the export is building.
- **`exportStatus`**: a ref holding the `AccountExport`, or `undefined` when there is no export.
- **`adopt(next)`**: stores a status and clears any pending timer. If the status is `building`, it schedules another `refresh()`.
- **`refresh()`**: calls `fetchAccountExport()` and adopts the result, but only if no newer answer has arrived since the read started (guarded by the `epoch` counter).
- **`epoch`**: a counter incremented when the export request answers. It stops stale reads from overwriting the newer status.
- **`handleExport()`**: clears the inline error and calls `requestAccountExport()`. On success it bumps `epoch` and adopts the returned status. On failure it reports the error through `useBlockingError`.
- **Lifecycle**: `onMounted` does the first `refresh()`. `onBeforeUnmount` cancels the pending poll timer.
- **Template**: a tonal block button. Below it are mutually exclusive alerts: info (`building`), success (`ready`, shows `formatDate(expiresAt)`), and warning (`failed`). Then an `InlineErrorAlert` for the blocking error. Text comes from `profile-page.*` i18n keys.
- **`data-test` hooks**: `profile-export-data`, `-requested`, `-ready`, `-failed` and `-error`.

## Relationships
- **`src/modules/account/stores/profile.ts`**: `useAccountProfileStore` supplies `requestAccountExport` and `fetchAccountExport`.
- **`src/modules/account/views/Profile.vue`**: the profile page that hosts this card, as its position in the graph suggests.
- **`src/modules/account/tests/profile-export-data.spec.ts`**: the spec for this component. It likely relies on the `data-test` attributes.
- **`src/infrastructure/utils/logger.ts`** and **`src/modules/account/index.ts`**: related in the dependency graph. This file does not import either directly.
- **Utilities**: it imports `useBlockingError`, `useAmbientError`, `formatDate` and `InlineErrorAlert`. These sit outside the listed neighbors.

## Notes
- **Error handling**: a failed request blocks in place next to the button through `useBlockingError` instead of showing a toast. Failed background polls are toasted via `useAmbientError` and don't stop polling, because the next read may succeed. The pattern is described in `docs/understand/request-flow.md`.
- **No reauth or confirm**: the component has no confirm dialog (the export is non-destructive, unlike `ProfileDeleteAccount`) and no manual reauth code. The server requires a fresh session and a step-up interceptor prompts for it transparently.
- **No download here**: the export data never reaches this component. It only displays status.
