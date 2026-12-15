---
source: src/modules/tasks/tests/store.spec.ts
source_sha256: 80ed8ad7dfa4693d41965496627de3f788eb4f0f46d0b9ce5c95ae054b63e5c8
context_sha256: 240b74ba19da5376c4db0c81a9f18e57c5f897ffeb6352582881e56500862d6b
generated_at: 2026-12-14T13:03:01.617408+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/tests/store.spec.ts

## Purpose
Vitest spec for the tasks Pinia store (`useTasksStore`). The transport is mocked like the wishlist's spec: `orvalMutator` is replaced by a router keyed on `METHOD /url`, so the generated API client and the real store both run. It pins three behaviours: the inbox reads pages through `POST /tasks/search` (never the browser-cached `GET`), `pageTotal` comes from the server's own count, and a write patches or evicts the cached row.

## Key elements
- **`TASK`**: fixture task, including `createdAt`, which the real contract requires. `parseOrvalFixture` exposed that it was missing.
- **`currentTask`**: mutable mock-API state. `POST /tasks/f1/resolve` sets it to `resolved`, `DELETE /tasks/f1` clears it, and `POST /tasks/search` reads it. This keeps the search refetch that follows a write (vue-toolkit 5's `watchSearchRequests`) from overwriting the written or deleted row with stale data.
- **`responses`**: per-test static table keyed by `METHOD /url`, reset in `beforeEach`. It starts as `{ 'POST /tasks': undefined }`.
- **`taskStateEnvelope(method, url)`**: computes fresh responses for the three state-dependent routes: search, resolve and delete. Search returns one `aTaskListItem` row. Its meta is `totalItems: 31, totalPages: 4` when a task exists, and 0/0 when none does.
- **`vi.mock('@/infrastructure/http')`**: `orvalMutator` resolves `stateEnvelope ?? responses[key]`, passed through `parseOrvalFixture`.
- **`requestedUrls()` / `lastBody()`**: helpers that read the URLs and the most recent JSON body from the mock's calls.
- **`describe('submitContact')`**:
  - It posts to `/tasks`.
  - It passes the honeypot `website` field through untouched.
  - It runs the shared `keyedWriteCases`.
- **`describe('the inbox search')`**:
  - It reads via `POST /tasks/search` with `{page: 1, pageSize: 10}`, no query params, and a body validated against `schemas.SearchTasksBody`.
  - It passes explicit page and size through.
  - It sends a sort the contract names (`status,-createdAt` becomes an array) and drops one it doesn't (`message`).
  - It posts every supported filter: `text`, `status`, `category`, `email`.
  - `pageTotal` is 4, from the server meta, while `pageItemList` holds only `['f1']`.
  - A failed search is reported to the `onError` handler.
- **`describe('the status doors')`**:
  - `resolve('f1')` posts with no body and `store.task.status` becomes `resolved`.
  - `assign('f1','u1')` posts `{userId}`, checked against `schemas.AssignTaskBody`.
  - `addNote` posts a body checked against `schemas.CreateTaskNoteBody`.

## Relationships
- **`src/modules/tasks/store.ts`**: the store under test (`useTasksStore`), left real.
- **`src/infrastructure/http/index.ts`**: `orvalMutator` is mocked here and its calls are inspected to assert URLs, methods and bodies.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called at load time.
- **`tests/support/unit/keyed-write-cases.ts`**: supplies the shared write cases for `submitContact`.
- **`tests/support/unit/fixtures-tasks.ts`**: `aTaskListItem` builds the search rows.
- **`tests/support/unit/orval-fixture-schema.ts`**: `parseOrvalFixture` validates mocked responses against the contract. `contractRequest` validates request bodies against `@api/schemas`.
- **`tests/support/stub.ts`**: `asStub` is imported but not used in the visible part of the file.

## Notes
- Search, resolve and delete responses are computed per call. Responses for other routes come from the static `responses` table.
- Every mocked response goes through `parseOrvalFixture`, so a fixture that breaks the schema fails the test.
- A fresh Pinia is created and mocks are cleared before each test.
