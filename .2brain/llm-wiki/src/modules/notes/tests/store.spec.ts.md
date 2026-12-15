---
source: src/modules/notes/tests/store.spec.ts
source_sha256: 1a7b12fe9bbfec84073905a2a602e2b73bc3e55a3644488925f5379ef8bd592f
context_sha256: f9e9616a9e0e80b1a01a8f9aec8d3a0e88ac3b1d4455ea0a1648276675487beb
generated_at: 2026-12-14T11:37:57.788327+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/tests/store.spec.ts

## Purpose
Unit tests for the Pinia note store (`useNoteStore`). They mock the HTTP transport (`orvalMutator`) and assert on the raw requests the store's actions send. Every canned response is first parsed through the real contract schema via `parseOrvalFixture`, so a fixture that drifts from `openapi.yaml` fails here.

## Key elements
- **`NOTE`**: a fixture note built with `aNote(...)` and fixed ids and timestamp. It is the default mocked API record.
- **`defaultAnswer`** (hoisted with `vi.hoisted`): holder for the transport's default responder. It returns `NOTE`, or `undefined` for a DELETE, and every response is validated with `parseOrvalFixture`.
- **`vi.mock('@/infrastructure/http', …)`**: replaces `orvalMutator` with a `vi.fn` that resolves to `defaultAnswer.current(config)`.
- **`lastRequest()`**: returns the config of the most recent `orvalMutator` call. It throws if there was none.
- **`lastBody(schema)`**: takes the last request's `data` and checks it against a contract schema with `contractRequest`.
- **`answerWithPage(items)`**: makes the transport answer every call with a validated paginated envelope (`items` plus `meta`).
- **`keyOfLastRequest()`**: reads the `Idempotency-Key` header from the second argument of the last call.
- **Test groups** in `describe('useNoteStore')`:
  - `search`: current page, text/status/sort filters, and dropping an unknown sort.
  - `fetchNote`
  - `createNote`
  - `createNote, idempotently`: the key header, caller options kept, and the shared `keyedWriteCases`.
  - `transitionNote`: POST to `/notes/:id/publish`, then replaces the cached record.
  - `updateNote`: PATCH, not PUT.
  - `deleteNote`
  - `setCover`: multipart `FormData` PUT to `/notes/:id/cover`, then replaces the cached note.
  - `fetchPublished`: returns the note without caching it in `notes`.

## Relationships
- Imports `useNoteStore` from `../store` (`src/modules/notes/store.ts`), the unit under test.
- Mocks `orvalMutator` from `src/infrastructure/http/index.ts`. It then inspects the calls the store makes to it.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load, before the tests run.
- `tests/support/unit/orval-fixture-schema.ts`: supplies `parseOrvalFixture` (response validation) and `contractRequest` (request body validation).
- `tests/support/unit/fixtures-notes.ts`: supplies `aNote`.
- `tests/support/unit/keyed-write-cases.ts`: supplies `keyedWriteCases`, a shared set of idempotency-key cases. They are run here against `createNote`.
- `@api/schemas` supplies the `CreateNoteBody` and `UpdateNoteByIdBody` schemas used to validate request bodies.

## Notes
- Each `it` **returns** its promise chain instead of awaiting it. Vitest fails a test whose returned promise rejects, so assertions inside `.then` are binding.
- `beforeEach` creates a fresh Pinia, clears the mocks, and reinstalls the default mock implementation. This matters because `answerWithPage` replaces the implementation permanently.
- One-off responses use `mockImplementationOnce`, for example the `transitionNote` and `setCover` cases.
