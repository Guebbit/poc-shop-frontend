---
source: src/modules/notifications/tests/notice-registry.spec.ts
source_sha256: 4968543a77841b27481338f8c859ca32653b8e5a5e9b7cd326b665f7bf30c52b
context_sha256: c02451bf8180ae5741c253e430b3c29b0b8f8af6644d57ff5e219a69ed9ce33c
generated_at: 2026-12-14T11:42:02.619104+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notifications/tests/notice-registry.spec.ts

## Purpose
Vitest spec for the notice registry in `../notice-registry`. It pins down three behaviors: lookup returns only registered codes, registrations accumulate across modules, and a code registered by two modules is rejected.

## Key elements
- **`describe('the notice registry')`**: the single suite. It defines two stub notices, `first` and `second`. Each is an object with a `describe()` method that returns a string.
- **Test 1, lookup**: after `registerNotices({ 'notifications.a': first })`, `noticeOf('notifications.a')` returns that same object (`toBe`). An unregistered code is expected to give an undefined result (`toBeUndefined`). So is `'toString'`, which checks that prototype property names are not treated as registered codes.
- **Test 2, accumulation**: two separate `registerNotices` calls (`notifications.b`, `notifications.c`) both stay resolvable. The second call does not replace the first.
- **Test 3, duplicates**: registering `notifications.d` a second time throws `Notice code "notifications.d" is declared by more than one module.`. Afterward `noticeOf` still returns the first registrant.

## Relationships
- Imports `noticeOf` and `registerNotices` from `src/modules/notifications/notice-registry.ts`, which is the only unit under test. The spec uses its public API directly and has no mocks.

## Notes
- The registry looks like module-level state that persists across tests in the file, because the tests don't reset it. Each test therefore uses its own unique code (`notifications.a` to `notifications.d`) to avoid collisions. New tests should do the same.
- The error message is asserted as a substring match, with the code name included.
