---
source: src/modules/observability/tests/profile-consultations.spec.ts
source_sha256: a899c7c23d8bc46f279afe73aa94add2872e943057932c77e3e736d9d843b2d8
context_sha256: 0b5ea9be72ebae04e299bb0bd971d9bf285218f2d8acdfcb1f9163bae42f745f
generated_at: 2026-12-14T11:48:06.786732+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/tests/profile-consultations.spec.ts

## Purpose
Vitest spec for the `ProfileConsultations` component, the profile card that shows who opened the user's data. It covers the card's main states: known record kinds, unknown kinds, an empty list, a failed load, and paging.

## Key elements
- **`wireModulesIntoCore()`**: called at module load to set up module wiring for unit tests.
- **`vi.mock('@api', …)`**: keeps the real `@api` exports but replaces `listAccountConsultations` with a `vi.fn()`.
- **`consultation(targetType, purpose)`**: builds one server-shaped item. It uses a fixed timestamp and `targetId: 'u1'`.
- **`pageOf(items, totalPages = 1)`**: returns a resolved promise shaped like the API response. It has `windowDays: 90` and `meta` with `page: 1` and `pageSize: 5`.
- **`mountCard()`**: mounts the component with the `vuetify` and `i18n` plugins, then awaits `flushPromises()`.
- **`beforeEach`**: clears mocks, sets a fresh Pinia, and loads the `en` locale.
- **Test cases**:
  - A known kind (`user`) shows the build's own wording, "Your account, to handle it". The card also shows "90 days", and the API is called with `{ page: 1, pageSize: 5 }`.
  - An unknown kind (`parcel`) shows the server's purpose sentence.
  - An empty list renders `consultations-empty` and no rows.
  - A rejected call, using `aProblem(500, …)`, renders `consultations-error` and not `consultations-empty`.
  - Clicking the pager's "Next" button calls the API again with `{ page: 2, pageSize: 5 }`.

## Relationships
- **`src/modules/observability/components/ProfileConsultations.vue`**: the component under test. The spec finds its parts through the `data-test` hooks `profile-consultations`, `consultation-row`, `consultations-empty`, `consultations-error` and `pagination`.
- **`tests/support/unit/wire-modules.ts`**: provides `wireModulesIntoCore`.
- **`tests/support/unit/fixtures.ts`**: provides `aProblem`, used to build the rejected error.

## Notes
- Assertions use English text, so the `en` locale must be loaded in `beforeEach`.
- The pager test finds its button with `button[aria-label*="Next"]`, so it relies on the English aria-label.
- The error test asserts that the empty message is absent. A failed read must not look like "nobody looked".
