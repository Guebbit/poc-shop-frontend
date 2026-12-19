---
source: src/modules/observability/composables/use-consultations.ts
source_sha256: a73604a77ecf784b485fe9d46dd835d477e409c4b6e1349c599b38cfe6901dba
context_sha256: a2b1d69660eb570bfb8e6461bb385b6dd3303ae85656f313b6fdb80ab17bb674
generated_at: 2026-12-19T11:31:21.340441+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/composables/use-consultations.ts

## Purpose
A Vue composable that backs the profile card listing when staff opened the signed-in person's data, newest first (`GET /account/consultations`). It follows the same shape as `use-audit-trail.ts`: a failed read is stored in `error` instead of rejecting. A dead endpoint therefore shows a message on the card and doesn't blank the profile.

## Key elements
- `useConsultations()`: the exported composable. It wraps `listAccountConsultations({ page, pageSize })` in `useAsyncAction` from `@guebbit/vue-toolkit`.
- `UseConsultationsReturn`: the return interface.
  - `items`: the current page's `AuditConsultation[]`, or `[]` before data arrives.
  - `windowDays`: how many days back the list reaches. It is `undefined` until the first read lands.
  - `pages`: `meta.totalPages` from the response, or `0` before data arrives.
  - `loading` and `error`: refs passed through from `useAsyncAction`.
  - `fetchPage(page = 1)`: runs the read and resolves to `void`.
- `PAGE_SIZE`: a constant, `5`, kept small because the card sits among other profile panels.

## Relationships
- `src/infrastructure/utils/errors.ts`: supplies `getErrorMessage`, which is passed as `resolveError` to turn a thrown failure into the `error` string.
- `src/modules/observability/components/ProfileConsultations.vue`: presumably the consumer, since the card is the composable's stated purpose. Its code isn't shown here, so the exact usage isn't confirmed.
- It also uses `listAccountConsultations` (`@api`), the `AuditConsultation` type (`@types`), and `translate` (`@/i18n`).

## Notes
- The fallback error text is `translate('profile-consultations.error-load')`. It is resolved once, when the composable is created, so it won't follow a later locale change.
- `fetchPage` discards the result of `run`. Callers read state from `items`, `error` and `loading`, not from the returned promise.
- Paging is 1-based, with a default of page 1.
