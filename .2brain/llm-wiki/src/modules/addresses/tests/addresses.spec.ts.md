---
source: src/modules/addresses/tests/addresses.spec.ts
generated_at: 2026-12-14T10:40:13.654240+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/addresses/tests/addresses.spec.ts

## Purpose
Unit tests for `useAddressesStore` (the address-book Pinia store). Only the transport (`orvalMutator`) is mocked, so the store's own fetch-after-write logic runs for real. Each case checks the same invariant: exactly one default address, and the local list is replaced by a reload from the server rather than patched locally. The deletion case matters most, because the server promotes the oldest surviving entry when the default is deleted.

## Key elements
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator` with a mock that answers through `parseOrvalFixture` with an empty book by default.
- **`lastRequest()`**: returns the axios config (`url`, `method`, `data`) of the most recent `orvalMutator` call. It throws if there was no call.
- **`respondWithBook(addresses, written?)`**: configures the mock to answer GET with the book, DELETE with `undefined` (a 204), and any other write with `written`. Every answer is validated against the operation's schema by `parseOrvalFixture`.
- **`requestLog()`**: lists every request as `METHOD url`, in order. Tests use it to assert the write-then-GET sequence.
- **`describe('useAddressesStore')`**: uses `HOME` (default) and `WORK` fixtures. Cases:
  - initial state is empty
  - `fetchAddresses` calls `GET /account/addresses`
  - `addAddress` calls POST and then reloads with GET
  - `updateAddress` calls `PATCH /account/addresses/a1` and then reloads
  - `setDefaultAddress` calls `PUT /account/addresses/a2/default` and then reloads
  - `removeAddress` calls DELETE and then reloads, and the test asserts the promoted default appears
- **`describe('the address book of the person who left')`**: tests the store against session changes using `useSessionStore().setViewer`, with the `person(id)` stub helper and the `bookOfA()` fixture. Cases:
  - The book is cleared when a different viewer id signs in, and kept when the same id is set again with a different email.
  - A `fetchAddresses` that is still in flight when the viewer changes never populates the store.
  - The reload that follows a write (`removeAddress`) that is still in flight when the viewer changes never populates the store either.

## Relationships
- **`src/modules/addresses/stores/addresses.ts`**: the store under test (`useAddressesStore`).
- **`src/infrastructure/http/index.ts`**: provides `orvalMutator`, which is mocked here. Calls to it are inspected for URL and method.
- **`tests/support/unit/orval-fixture-schema.ts`**: `parseOrvalFixture` validates each mocked response against the operation's schema.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called at the top of the file, before the mock and the tests.
- **`tests/support/stub.ts`**: `asStub` builds the partial `SessionViewer` objects.

## Notes
- Each `describe` block creates a fresh Pinia in `beforeEach` and calls `vi.clearAllMocks()`.
- The tests return promise chains instead of using `async/await`.
- The in-flight tests control timing with `Promise.withResolvers`, `flushPromises` and `nextTick`. They resolve the late response only after the viewer has changed.
- Using the same viewer id with a new email is treated as a refresh, so the book is kept.
- The session store (`useSessionStore`, `SessionViewer`) is imported from `@/infrastructure/session.ts`, which is outside the listed neighbors. The tests use it to simulate sign-in and sign-out.
