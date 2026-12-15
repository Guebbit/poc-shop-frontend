---
source: src/modules/observability/tests/use-audit-trail.spec.ts
source_sha256: a92e3af2a2a0a7b0944df28bb2259452afda694da80725c16cdc72558bb37d10
context_sha256: c9e54bd55bec54f40e62aeceaa7eb7a1f8a8d6f49ba5eb475148d6a8990e9fd8
generated_at: 2026-12-14T11:48:52.198695+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/tests/use-audit-trail.spec.ts

## Purpose
Unit tests for the `useAuditTrail` composable, which `AdminAuditTab.vue` uses for all three audit surfaces. The tests pin four behaviors:
- Each `endpoint` reaches the right contract call.
- `target` is merged into `tenant` requests and never sent to `platform`.
- The response envelope is split into rows, total and pages.
- A failing endpoint degrades to `error` instead of rejecting.

## Key elements
- **`vi.mock('@api', ...)`**: replaces `listObservabilityAuditEntries` (platform) and `listAuditEntries` (tenant) with `vi.fn` stubs. Each stub resolves a response built by `contractResponse` from the matching generated schema (`ListObservabilityAuditEntriesResponse` or `ListAuditEntriesResponse`).
- **`meta()`**: pagination meta with page 1, pageSize 50, totalItems 1 and totalPages 1.
- **`EVENT_ITEM` / `ENTRY_ITEM`**: `AuditEntryItem` fixtures for the platform and tenant trails. `ENTRY_ITEM` also carries `targetType` and `targetId`.
- **`apiFailure(status, message)`**: builds a rejection envelope with `aProblem` and a `STUB_ERROR` code.
- **`describe('useAuditTrail — platform endpoint')`**:
  - Calls `listObservabilityAuditEntries` only, and splits the envelope into `entries`, `total` and `pages`.
  - Never sends `target` or `credential`.
  - Passes all other filters under their contract names: `actor`, `action`, `outcome`, `since`, `until`, `page`, `pageSize`.
  - Converts a timezone-less `datetime-local` `since` into `new Date(...).toISOString()`.
  - On a 500 rejection, returns `entries` as `[]`, `total` and `pages` as 0, and `error` as the message.
- **`it.each(['platform','tenant'])`**: checks the same `until` conversion on both endpoints. It sits in the platform block but covers both.
- **`describe('useAuditTrail — tenant endpoint')`**:
  - Calls `listAuditEntries` only, and splits the envelope.
  - Sends `target` and `actor`.
  - Sends `target: undefined` when `target` is an empty string.
  - Sends `credential` when set, and `undefined` when emptied.

## Relationships
- **`src/modules/observability/composables/use-audit-trail.ts`**: the unit under test. Tests call `useAuditTrail(endpoint).fetchPage(filters)` and read `entries`, `total`, `pages` and `error`.
- **`tests/support/unit/orval-fixture-schema.ts`**: supplies `contractResponse`, which builds the mocked API responses from the generated `@api/schemas`.
- **`tests/support/unit/fixtures.ts`**: supplies `aProblem`, used to build rejection payloads.
- **`@api` / `@api/schemas`**: the generated client, mocked here, and its response schemas.

## Notes
- Tests return promises (`.then`) instead of using `async/await`.
- `vi.clearAllMocks()` runs in `beforeEach`.
- The `expect.anything()` assertions carry an ESLint disable comment, because Vitest types that matcher as `any`.
- The `datetime-local` test exists because that input yields no `Z` or offset, which the contract's `since` schema rejects.
- Comments in the file say the platform trail returns the same `AuditEntryItem` shape as the tenant trail.
