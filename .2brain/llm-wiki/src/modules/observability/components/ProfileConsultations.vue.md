---
source: src/modules/observability/components/ProfileConsultations.vue
source_sha256: 193ad806a71722ba28e26820209ed4b7254fd582c1b5627860cc0d9ac1cd7457
context_sha256: f2769f41535f0c37cbee3b1d328f21150a4d848d11a70cdf670e144a9dfb1394
generated_at: 2026-12-14T11:44:30.154199+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/components/ProfileConsultations.vue

## Purpose
A "who opened my data" panel for the signed-in person's profile page. It lists each time staff opened a record about them: when, which kind of record, and why. It never shows which staff member did it, because the server does not send that. It fills the profile page's `profile-sections` slot and reads no store.

## Key elements
- **Named component block**: a plain `<script>` block exporting `name: 'ProfileConsultations'`. This gives devtools and `<KeepAlive>` a stable name, since `<script setup>` cannot declare one.
- **`useConsultations()`**: supplies `items`, `windowDays`, `pages`, `loading`, `error` and `fetchPage`.
- **`page`**: a `ref(1)` for the current page. `onMounted` fetches it, and a `watch` on `page` fetches again whenever it changes.
- **`purposeOf(entry)`**: returns the translated `consultation.<targetType>` string when `i18n.te` says this build has one. Otherwise it returns the server's `entry.purpose`, so a kind from a later module or the PHP twin never shows blank.
- **Template**:
  - A `v-card` (`data-test="profile-consultations"`) with a title.
  - A window note ("last N days") shown only when `windowDays` is set.
  - An `InlineErrorAlert` (`consultations-error`).
  - An empty message (`consultations-empty`), shown when there is no error, loading has finished and there are no items.
  - A list of rows (`consultation-row`), each showing `formatDateTime(timestamp)` and the purpose.
  - A `ListPagination` bound to `page` with `pages` as its length.

## Relationships
- **`src/modules/observability/composables/use-consultations.ts`**: the only data source. It provides the rows, window, page count, loading and error state, and the fetch function.
- **`src/modules/observability/tests/profile-consultations.spec.ts`**: the spec for this component. It most likely uses the `data-test` hooks above, but its contents were not visible.
- **Other imports**: `formatDateTime`, `InlineErrorAlert`, `ListPagination`, the `AuditConsultation` type and `vue-i18n` are used for formatting, UI and text.

## Notes
- Each module that declares a staff read contributes one `consultation.<targetType>` line.
- Row keys are `${timestamp}-${targetId}`, so two entries with the same timestamp and target ID would collide.
- The pagination component is rendered unconditionally. Whether it hides itself for a single page is not visible here.
