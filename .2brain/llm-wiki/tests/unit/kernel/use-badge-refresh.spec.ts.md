---
source: tests/unit/kernel/use-badge-refresh.spec.ts
source_sha256: a881e28c04c603f8999aeceb0a839a0a2ea047f414c25367fbeacf90ff5d76b2
context_sha256: af3ff07f125859afe0072879b9a2353d7d613c3309518e0de17285f9f4122cdc
generated_at: 2026-12-19T12:25:38.070061+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/kernel/use-badge-refresh.spec.ts

## Purpose
Unit tests for the `useBadgeRefresh` composable (`src/kernel/use-badge-refresh.ts`). They pin down when a staff badge re-reads its number. The triggers covered are the reader changing, route changes, tab visibility, and incoming staff notices. The file also covers sign-out clearing and how read failures are reported.

## Key elements
- `start(id)`: test helper. It builds a `readerId` ref (`undefined` when `id` is `null`) and mocks `read(forced)` and `clear`. It mounts `useBadgeRefresh({ readerId, read, clear })` through `mountBadge`, flushes promises, and returns the host plus `readerId`, `read` and `clear`.
- `ring(id, code)`: test helper. It adds a persistent bell row to the toolkit `useNotificationsStore()`, with `meta.source = 'inbox'` and `meta.notification.code = code`, the way the inbox does.
- Suite `the badge triggers` covers these behaviors:
  - **Initial read**: one forced read (`true`) for a present reader, and none for nobody.
  - **Reader change**: a new reader id triggers another forced read.
  - **Sign-out**: setting `readerId` to `undefined` calls `clear` once and does not read.
  - **Route change**: a normal read (`false`) for a present reader, and none for nobody.
  - **Tab visibility**: becoming visible triggers a normal read, and hiding triggers nothing.
  - **Notices**: a code like `shop-tasks.staff.low-stock` forces a read. A buyer-facing code like `shop-tasks.fulfillment-delayed` is ignored.
  - **Unmount**: after `wrapper.unmount()`, visibility changes no longer trigger reads.
  - **Failing reads**: with `read` rejecting, the reader id is kept and exactly one message is added to `messages.history`, even across two failed route-change reads.

## Relationships
- `tests/support/unit/badge-host.ts`: supplies `mountBadge`, which mounts the composable in a host with a `router`, `wrapper` and so on, and `setVisibility`, which simulates tab visibility.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load to wire the modules into the core before any test runs.
- `tests/cross-cutting/badge-name.spec.ts` and `tests/cross-cutting/form-idiom.spec.ts`: graph neighbors. This file shows no direct interaction with them.

## Notes
- A fresh Pinia is installed in `beforeEach`, so the notifications store starts empty for each test.
- The `read` argument is the "forced" flag. `true` is used for the initial read, a reader change and staff notices. `false` is used for route changes and returning to a visible tab.
- Staff notices are told apart from buyer messages only by the notification `code`. The test uses a `shop-tasks.staff.` prefix for staff codes. The exact matching rule lives in the composable and isn't visible here.
- The notice tests call `nextTick()` and then `flushPromises()` after `ring`, because the reaction to the store change is asynchronous.
