---
source: src/modules/observability/composables/use-consultations.ts
generated_at: 2026-12-14T11:45:01.454822+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/composables/use-consultations.ts

## Purpose
A Vue composable that backs the profile card showing when staff opened the signed-in person's data. It reads one page of consultations, newest first, from `GET /account/consultations`. It follows the same shape as `use-audit-trail.ts`. A failed request is stored in `error` and does not reject, so a dead endpoint shows a line on the card and the profile still renders.

## Key elements
- **`useConsultations()`** is the only function exported. It wraps `listAccountConsultations({ page, pageSize })` in `useAsyncAction` from `@guebbit/vue-toolkit`.
- **`UseConsultationsReturn`** is the exported return type:
  - `items`: the current page's rows (`AuditConsultation[]`), or `[]` before any data arrives.
  - `windowDays`: how many days back the list reaches. It is `undefined` until the first read lands.
  - `pages`: the total page count from `meta.totalPages`, or `0` without data.
  - `loading`: a ref that is true while a read is in flight.
  - `error`: a ref holding the last failure message, if any.
  - `fetchPage(page = 1)`: reads a page and resolves to `void`.
- **`PAGE_SIZE`** is a module-level constant set to `5`. The card sits among other profile panels, so the page is short.

## Relationships
- **`src/infrastructure/utils/errors.ts`**: `getErrorMessage` is passed to `useAsyncAction` as `resolveError`, which turns a thrown error into the message stored in `error`.
- **`src/modules/observability/components/ProfileConsultations.vue`**: this is the card the composable is written for. The component file itself is not shown here, so how it consumes the composable is not documented on this page.
- It also depends on `listAccountConsultations` (`@api`), the `AuditConsultation` type (`@types`) and `translate` (`@/i18n`). `translate` supplies the fallback error message, using the key `profile-consultations.error-load`.

## Notes
- The fallback error message is computed once, when `useConsultations()` is called. It is not recomputed if the locale changes later.
- `fetchPage` discards the result of `run`, so callers read the outcome from `items` and `error`.
