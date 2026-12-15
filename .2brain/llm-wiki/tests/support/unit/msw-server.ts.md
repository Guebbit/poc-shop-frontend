---
source: tests/support/unit/msw-server.ts
source_sha256: 671cd83773fdb7b51df7e3600d76ad99c7aee371c1cdca0b514ff5c9157c00e7
context_sha256: d094d9ecc5daeb58cc656ac5958ac04298fbdfb95c05705b07f4c1c50a3b91e5
generated_at: 2026-12-14T14:34:15.715089+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/msw-server.ts

## Purpose
Defines the single shared MSW (Mock Service Worker) server that all unit specs use to mock network requests. It is started by `setup.ts`, and individual specs add their own handlers with `server.use(...)`. Those handlers are dropped again after each test.

## Key elements
- `server`: the result of `setupServer()` from `msw/node`. It intercepts `fetch`, XHR and `node:http(s)` inside the test process. It is created with no handlers, so a request that nobody mocked is refused and never sent.

## Relationships
- The module specs listed below import `server` and register per-test handlers:
  - account: `account-export-download-view`, `development-block`, `profile-export-data`, `session-refresh`
  - antibot: `challenge`, `development-block`
  - orders: `held-accounts-badge`, `own-purchase-hold-store`
  - returns: `return-target-history`
  - shop-tasks: `work-feed`
  - tasks: `detail-view`, `inbox-view`, `task-badge`
  - webhooks: `auto-disabled-badge`, `webhook-target-history`

## Notes
- Keep this file's imports limited to `msw/node`, so the setup file that starts the server stays free of the app graph.
- There are no default handlers. Any spec that makes a network call must register a handler itself.
