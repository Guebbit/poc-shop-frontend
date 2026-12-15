---
source: tests/support/unit/install-interceptors.ts
generated_at: 2026-12-14T14:33:31.746970+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/install-interceptors.ts

## Purpose
Test helper that registers the app's axios interceptors on the shared HTTP instance, for specs that exercise the real instance. `src/main.ts` does this at boot, and the http tier no longer installs interceptors on import (see `src/infrastructure/http/install.ts`), so specs must opt in explicitly.

## Key elements
- `installInterceptors(): Promise<void>`: dynamically imports `src/infrastructure/http/install.ts` (via the `@/infrastructure/http/install.ts` alias) and calls its `installHttpInterceptors()`, wiring every interceptor onto the current copy of the shared instance.

## Relationships
- Wraps `installHttpInterceptors` from the HTTP install module, which is not itself a graph neighbor.
- Neighboring specs are in the dependency graph and so are presumably its consumers: `src/modules/account/tests/session-refresh.spec.ts`, `tests/unit/app/forget-viewer-queries-session.spec.ts`, `tests/unit/infrastructure/http/http-etag.spec.ts`, `tests/unit/infrastructure/http/http-validate-responses.spec.ts` and `tests/unit/infrastructure/http/step-up.spec.ts`.

## Notes
- The import is deliberately dynamic. A spec that calls `vi.resetModules()` then gets the fresh instance's interceptor registry rather than the previous case's. Call `installInterceptors()` after a reset, not just once at the top of the file.
- A static import would bind to the original module copy and defeat that behavior.
