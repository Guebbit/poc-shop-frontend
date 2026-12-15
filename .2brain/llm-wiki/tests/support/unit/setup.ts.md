---
source: tests/support/unit/setup.ts
generated_at: 2026-12-14T14:34:56.427867+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/setup.ts

## Purpose
Global Vitest setup file for unit specs. It polyfills jsdom APIs that Vuetify components need, resets shared state (TanStack query cache, session credential, MSW handlers) between tests, configures fast-check, and fails any test that emits an undeclared `[Vue warn]`.

## Key elements
- **jsdom polyfills**
  - `ResizeObserverStub` is assigned to `globalThis.ResizeObserver` if it is missing.
  - `matchMedia` is stubbed via `asStub<MediaQueryList>`. A `(min-width: Npx)` query matches against `window.innerWidth`; every other query returns `false`.
  - `setPointerCapture` and `releasePointerCapture` are no-ops on `HTMLElement.prototype`, guarded for `@vitest-environment node`.
  - `visualViewport` defaults to a new `EventTarget`.
- **`config.global.stubs.transition = false`**: transitions render for real, so fallthrough attrs on `v-alert` (Vuetify 4.3) reach the alert instead of VTU's bare transition stub.
- **`beforeEach` → `queryClient.clear()`**: drops every cached query and mutation on the shared singleton `QueryClient`.
- **`afterEach` → `restoreWiredCredential()`**: restores the session credential the file wired, not "none".
- **`fc.configureGlobal`**: sets `numRuns: PROPERTY_RUNS`. If `RANDOM_DATA_SEED` is set, it also sets `seed`. A spec's own pinned seed still wins.
- **`warnings.start()` / `warnings.finish()`** (`beforeEach` / `afterEach`): fail tests on `[Vue warn]` messages not declared via `expectWarning`.
- **MSW lifecycle**
  - `beforeAll` runs `server.listen({ onUnhandledFrame: 'error' })`.
  - `afterEach` runs `server.resetHandlers()`.
  - `afterAll` runs `server.close()`.
- **`enableAutoUnmount(afterEach)`**: unmounts every mounted wrapper after each test.

## Relationships
- `tests/support/unit/msw-server.ts`: supplies the `server` that this file starts, resets and closes.
- `tests/support/unit/expect-warning.ts`: supplies `warnings`, whose `start()` and `finish()` bracket each test.
- `tests/support/unit/knobs.ts`: supplies `PROPERTY_RUNS` for the fast-check global config.
- `tests/support/unit/fake-session.ts`: supplies `restoreWiredCredential`, called after each test.
- `tests/support/stub.ts`: supplies `asStub`, used to build the `matchMedia` stub.

## Notes
- This file must NOT import anything from `@/modules` or `@/kernel`. Setup files are evaluated before the spec, so importing the app's module graph would bind modules before a spec's hoisted `vi.mock(...)`. For example, `vi.mock('@/infrastructure/http')` would silently stop working for the generated API client. `@/infrastructure/query-client.ts` (the source of the shared `queryClient`) is safe because it only pulls in `@tanstack/vue-query`.
- `afterEach` hooks run last-registered-first (Vitest `stack` order). `enableAutoUnmount` is registered last, so it runs before the warning check and the MSW reset. A spec's own cleanup that warns is therefore still inside the warning window.
- `onUnhandledFrame: 'error'` means any request without a handler is refused and logged with its method and URL, so unit specs never open real sockets.
- Specs must not call `enableAutoUnmount` again, because VTU throws on a second call.
- Credential restoration returns to the wired credential rather than none. `wireModulesIntoCore` registers it once per file, and resetting to none would leave later tests without `account`'s credential.
