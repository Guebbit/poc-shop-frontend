---
source: src/modules/account/tests/use-password-breach-check.spec.ts
source_sha256: 0da05624d77881b58c6c23daae52da0e72d2e37971b5ac8b5a035abacebf86b9
context_sha256: b1405dc7c50e81153a86bbcd0c1c64121028b1edaa9cfa40f01539daad6eae3e
generated_at: 2026-12-14T10:33:27.331126+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/use-password-breach-check.spec.ts

## Purpose
Vitest suite for the `usePasswordBreachCheck` composable. It verifies that a password-hint form debounces calls to `POST /account/password/check` rather than firing on every keystroke. Fake timers are used so the debounce delay can be tested without real waiting, which would be slow and flaky (same approach as `src/modules/cart/tests/use-line-quantity.spec.ts`).

## Key elements
- **`vi.mock('@api', ...)`**: replaces `checkPasswordBreached` with a `vi.fn()` so no network call is made.
- **`DELAY`**: 500 ms, passed to the composable and used to advance the fake timers.
- **`envelope(breached)`**: returns a resolved `Promise<PasswordCheck>` of `{ breached }`, mimicking the real response body.
- **`scope` / `useCheck()`**: each case creates an `effectScope` and runs the composable inside it via `scope.run(...)`. This is needed because the composable uses `onScopeDispose`, and calling it outside a scope makes Vue warn, which would fail the case.
- **`beforeEach` / `afterEach`**: install fake timers and reset the mock; then stop the scope and restore real timers.
- **`describe('debouncing')`**:
  - A burst of `check('p')`, `check('pa')`, `check('pas')` results in exactly one API call with `{ password: 'pas' }`.
  - Disposing the scope while a check is pending cancels it, so there is no API call.
  - `check('')` cancels the pending check, makes no API call, and leaves `breached` false.
- **`describe('the verdict')`**:
  - `breached.value` becomes `true` when the server answers breached.
  - A rejected request leaves `breached` false, because the check is advisory only.
  - A slow, stale response is dropped when a newer request has already answered. The first request resolves breached but late, the second resolves clean, and the final `breached` is false.

## Relationships
- Tests `usePasswordBreachCheck` from `src/modules/account/composables/use-password-breach-check.ts`, using its `check` function and `breached` ref.
- `src/modules/antibot/components/HumanCheck.vue` is a graph neighbor, but this spec does not import or exercise it.

## Notes
- Cases return `vi.advanceTimersByTimeAsync(DELAY).then(...)` chains rather than using `async/await`.
- The stale-response test captures the first promise's resolver in `resolveFirst`. It calls the resolver only after the second answer has landed, then uses `flushPromises()` to let the stale answer settle.
