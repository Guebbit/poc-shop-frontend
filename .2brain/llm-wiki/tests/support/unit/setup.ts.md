---
source: tests/support/unit/setup.ts
<<<<<<< HEAD
generated_at: 2026-12-14T14:34:56.427867+00:00
=======
generated_at: 2026-12-19T06:32:22.625570+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/setup.ts

## Purpose
<<<<<<< HEAD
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
=======
Vitest setup file for unit specs. It polyfills browser APIs that jsdom lacks (needed by Vuetify), resets shared state between tests, wires up the MSW server, configures fast-check, and fails any test that emits an undeclared `[Vue warn]`. It has no exports. It runs purely through its side effects and the hooks it registers.

## Key elements
- **jsdom polyfills** (each applied only if missing):
  - `ResizeObserver` is replaced by a no-op `ResizeObserverStub`.
  - `matchMedia` answers `(min-width: Npx)` queries by comparing N to `window.innerWidth`, and returns `false` for every other query.
  - `HTMLElement.prototype.setPointerCapture` and `releasePointerCapture` become no-ops. They are guarded for specs running under the `node` environment.
  - `visualViewport` is defined as an `EventTarget`.
- **VTU config**: `config.global.stubs.transition = false`, so transitions render for real. This keeps `v-alert` attrs (`role`, `class`, `data-test`) on the alert itself.
- **`beforeEach`**: calls `queryClient.clear()` on the shared TanStack query client, and calls `warnings.start()`.
- **`afterEach`**: calls `restoreWiredCredential()`, `warnings.finish()` and `server.resetHandlers()`. It also registers `enableAutoUnmount(afterEach)`.
- **`beforeAll` / `afterAll`**: `server.listen({ onUnhandledFrame: 'error' })` and `server.close()`.
- **`fc.configureGlobal`**: sets `numRuns` to `PROPERTY_RUNS`. It also sets `seed` from the `RANDOM_DATA_SEED` env var when that is set.

## Relationships
- `tests/support/unit/msw-server.ts`: provides `server`, which this file starts, resets and closes.
- `tests/support/unit/expect-warning.ts`: provides `warnings`, whose `start()` and `finish()` bracket each test to detect undeclared Vue warnings.
- `tests/support/unit/fake-session.ts`: provides `restoreWiredCredential`, which returns the session credential to the one wired for the file after each test.
- `tests/support/unit/knobs.ts`: provides `PROPERTY_RUNS`, the fast-check run count.
- `tests/support/stub.ts`: provides `asStub`, used to type the `matchMedia` stub as `MediaQueryList`.

## Notes
- **No `@/modules` or `@/kernel` imports.** Setup files are evaluated before the spec, so anything imported here is bound before a spec's hoisted `vi.mock(...)` registers. Importing the app's module graph would silently turn `vi.mock('@/infrastructure/http')` into a no-op for the generated API client. `@/infrastructure/query-client.ts` (the source of the shared `queryClient`) is the exception because it only pulls in `@tanstack/vue-query`.
- **Hook order matters.** `afterEach` hooks run last-registered-first (Vitest's `stack` order). `enableAutoUnmount` is registered last so it runs first, ahead of `warnings.finish()` and the MSW reset. A spec's own cleanup, such as an unmount that warns, therefore still falls inside the warning window.
- `restoreWiredCredential` resets to the credential wired for the file, not to "none". A reset to none would leave later tests in the same file without `account`'s credential.
- Unhandled network requests fail loudly through `onUnhandledFrame: 'error'`, so no unit spec opens a real socket. A server listening on localhost:3000 cannot affect a result.
- Specs must not call `enableAutoUnmount` again, because VTU throws on a second call.
- A spec that pins its own fast-check `seed` keeps it.
>>>>>>> core
