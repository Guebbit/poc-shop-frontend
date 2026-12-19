---
source: src/modules/observability/tests/use-audit-trail.spec.ts
source_sha256: a92e3af2a2a0a7b0944df28bb2259452afda694da80725c16cdc72558bb37d10
context_sha256: c9e54bd55bec54f40e62aeceaa7eb7a1f8a8d6f49ba5eb475148d6a8990e9fd8
generated_at: 2026-12-19T11:32:27.142393+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/tests/use-audit-trail.spec.ts

## Purpose
Unit tests for the `useAuditTrail` composable, which `AdminAuditTab.vue` uses to fetch all three audit surfaces. The tests pin four behaviours. They cover which contract call each `endpoint` reaches and how filters are forwarded or withheld. They also cover how the response envelope is split into rows, total and pages, and how a failed call degrades to `error` instead of rejecting.

## Key elements
- **`meta()`**: builds a `PaginationMeta`-shaped page (page 1, pageSize 50, 1 item, 1 page).
- **`EVENT_ITEM` / `ENTRY_ITEM`**: `AuditEntryItem` fixtures for the platform trail and the tenant trail. `ENTRY_ITEM` also has `targetType` and `targetId`.
- **`vi.mock('@api', …)`**: replaces `listObservabilityAuditEntries` (platform) and `listAuditEntries` (tenant). Each resolves with a `contractResponse(...)` built from the matching `schemas.*Response` schema.
- **`apiFailure(status, message)`**: builds a rejection with `aProblem(status, [{ code: 'STUB_ERROR', message }])`.
- **`describe('useAuditTrail — platform endpoint')`** checks that:
  - `fetchPage()` calls only `listObservabilityAuditEntries` and splits the envelope into `entries`, `total` and `pages`.
  - `target` and `credential` are never sent.
  - All other filters (`actor`, `action`, `outcome`, `since`, `until`, `page`, `pageSize`) are passed through under their contract names.
  - A timezone-less datetime-local `since` is converted to an ISO instant.
  - A rejected call leaves `entries` empty, `total` and `pages` at 0, and `error` set to the problem's message.
- **`describe('useAuditTrail — tenant endpoint')`** checks that:
  - `fetchPage()` calls only `listAuditEntries`.
  - `target` and `actor` are forwarded.
  - An empty `target` becomes `undefined`.
  - `credential` is forwarded, and an empty one becomes `undefined`.
- **`it.each(['platform','tenant'])`**: checks that a datetime-local `until` becomes an ISO instant on both trails. It sits inside the platform `describe` block.

## Relationships
- **`src/modules/observability/composables/use-audit-trail.ts`**: the unit under test. The tests call `useAuditTrail(endpoint).fetchPage(filters)` and read `entries`, `total`, `pages` and `error`.
- **`tests/support/unit/orval-fixture-schema.ts`**: supplies `contractResponse`. The mocked API responses are built from the generated `@api/schemas` response schemas.
- **`tests/support/unit/fixtures.ts`**: supplies `aProblem`, used to build the rejected error envelope.
- **`@api` / `@api/schemas`**: the generated client and its schemas. The client is mocked and the schemas are used only to shape the fixtures.

## Notes
- `vi.clearAllMocks()` runs in `beforeEach`. Failure cases use `mockRejectedValueOnce`, so the default resolved mocks apply to later tests.
- Expected `since` and `until` values are computed with `new Date('2026-09-24T10:00').toISOString()`, so they follow the local timezone of the test run.
- The `eslint-disable` comments cover Vitest's `any`-typed `expect.anything()` in the "never sends" assertions.
- The comment on `EVENT_ITEM` says the platform trail answers the same `AuditEntryItem` shape as the tenant trail.
