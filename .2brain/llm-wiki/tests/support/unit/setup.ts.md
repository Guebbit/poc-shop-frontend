---
source: tests/support/unit/setup.ts
generated_at: 2026-12-19T12:13:15.213447+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/setup.ts

## Purpose
Vitest setup file for unit specs. It polyfills browser APIs that jsdom lacks (needed by Vuetify), resets shared state between tests (TanStack query cache, session credential, MSW handlers), configures fast-check globals, fails tests on undeclared `[Vue warn]`s, and auto-unmounts mounted wrappers.

## Key elements
- **jsdom polyfills** (each only set if missing):
  - `ResizeObserver` is a no-op stub class.
  - `matchMedia` answers `(min-width: Npx)` queries by comparing N to `window.innerWidth`, and returns `false` for everything else. It uses `asStub<MediaQueryList>`.
  - `HTMLElement.prototype.setPointerCapture` and `releasePointerCapture` are no-ops, guarded for `@vitest-environment node` specs.
  - `visualViewport` falls back to an `EventTarget`.
- **VTU config**: `config.global.stubs.transition = false`, so transitions render for real. Vuetify 4.3 wraps `v-alert` in a `<transition>`, and VTU's default stub would swallow its fallthrough attrs.
- **`beforeEach`: `queryClient.clear()`** empties the single shared TanStack `QueryClient`, so no test is answered from another test's cache.
- **`afterEach`: `restoreWiredCredential()`** restores the session credential this file wired. It does not reset to none.
- **`fc.configureGlobal`** sets `numRuns` to `PROPERTY_RUNS` and adds `seed` from `RANDOM_DATA_SEED` when that env var is set. A spec's own `seed` still wins.
- **Warning guard**: `warnings.start()` runs in `beforeEach` and `warnings.finish()` in `afterEach`.
- **MSW lifecycle**:
  - `server.listen({ onUnhandledFrame: 'error' })` in `beforeAll`.
  - `server.resetHandlers()` in `afterEach`.
  - `server.close()` in `afterAll`.
- **`enableAutoUnmount(afterEach)`** is registered last.

## Relationships
- `tests/support/unit/msw-server.ts`: supplies the `server` this file starts, resets and closes.
- `tests/support/unit/expect-warning.ts`: supplies `warnings`, which fails tests on undeclared Vue warnings (specs declare expected ones with `expectWarning`).
- `tests/support/unit/knobs.ts`: supplies `PROPERTY_RUNS` for fast-check's default run count.
- `tests/support/unit/fake-session.ts`: supplies `restoreWiredCredential`, called after each test.
- `tests/support/stub.ts`: supplies `asStub`, used to type the `matchMedia` stub.

## Notes
- **Do not import from `@/modules` or `@/kernel` here.** Setup files are evaluated before the spec, so anything they pull in is bound before a spec's hoisted `vi.mock(...)` registers. For example, `vi.mock('@/infrastructure/http')` would silently stop working for the generated API client. The shared `queryClient` comes from `@/infrastructure/query-client.ts`, which is safe because it imports only `@tanstack/vue-query`.
- **Hook order matters.** `afterEach` hooks run last-registered-first, so a spec's own cleanup is still inside the warning window. Because `enableAutoUnmount` is registered last, it runs before the warning check and the MSW reset (given Vitest's `stack` hook order). Auto-unmount catches components that would otherwise leak watchers and queries into later tests, which only shows under `--sequence.shuffle`.
- Unhandled network calls fail loudly rather than reaching a real localhost:3000 backend.
- Specs must not call `enableAutoUnmount` again, because VTU throws on a second call.
