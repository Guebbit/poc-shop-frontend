---
source: tests/unit/kernel/use-badge-refresh.spec.ts
source_sha256: a881e28c04c603f8999aeceb0a839a0a2ea047f414c25367fbeacf90ff5d76b2
context_sha256: af3ff07f125859afe0072879b9a2353d7d613c3309518e0de17285f9f4122cdc
generated_at: 2026-12-14T14:54:51.164197+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/kernel/use-badge-refresh.spec.ts

## Purpose
Unit tests for the `useBadgeRefresh` composable (`src/kernel/use-badge-refresh.ts`). They pin down when a staff badge re-reads its count: which triggers force a read, which ask a normal read, which ask nothing, when the state is cleared, and how read failures are handled.

## Key elements
- `start(id)`: helper that mounts a host through `mountBadge` with `useBadgeRefresh({ readerId, read, clear })`. `read` and `clear` are `vi.fn` mocks and `readerId` is a `ref`. Passing `null` starts with no reader. It returns the host plus `readerId`, `read` and `clear`.
- `ring(id, code)`: adds a persistent bell row to the toolkit `useNotificationsStore` with `meta.source: 'inbox'` and `meta.notification: { id, code }`, mimicking the inbox.
- `describe('the badge triggers')` covers these behaviors:
  - Start-up: one forced read (`read(true)`) for a present reader, and no read for nobody.
  - Reader change: a different reader id triggers another forced read.
  - Sign-out (reader becomes `undefined`): `clear` is called once and no new read happens.
  - Route change: a normal read (`read(false)`), but none when there is no reader.
  - Tab visibility: becoming visible triggers a normal read, hiding triggers none.
  - Notices: a staff code (`shop-tasks.staff.low-stock`) forces a read. A buyer code (`shop-tasks.fulfillment-delayed`) is ignored.
  - Teardown: after `wrapper.unmount()` the composable no longer reacts to visibility changes.
  - Failure: when `read` keeps rejecting, the reader id is unchanged and exactly one message lands in the notifications `history` across repeated failures. `read` is still called each time (3 calls).

## Relationships
- `tests/support/unit/badge-host.ts`: supplies `mountBadge` (mounts the composable with a router, returning `router` and `wrapper`) and `setVisibility` (switches the tab between hidden and visible).
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load, before any test runs.
- `tests/cross-cutting/badge-name.spec.ts` and `tests/cross-cutting/form-idiom.spec.ts`: listed as graph neighbors. This file makes no direct use of them.
- `@guebbit/vue-toolkit`: provides `useNotificationsStore` and `EToastType`.

## Notes
- Each test gets a fresh Pinia via `setActivePinia(createPinia())` in `beforeEach`.
- The buyer-versus-staff distinction rests solely on the notification `code` string. The test does not show how the composable decides this.
- `start` is called twice in one test where "nobody" is checked alongside a present reader. These are separate hosts.
