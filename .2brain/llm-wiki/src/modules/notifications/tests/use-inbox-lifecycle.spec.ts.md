---
source: src/modules/notifications/tests/use-inbox-lifecycle.spec.ts
source_sha256: 5fc74894aad838afa0c56e325fbf2b6721abc6733b54eb914e9c1ace61fcdcba
context_sha256: 74f6faca0a31d43294941adeadf4c670bff0b05e5c07a3bfdd64aaa5d1e8e226
generated_at: 2026-12-14T11:42:56.209724+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notifications/tests/use-inbox-lifecycle.spec.ts

## Purpose
Vitest spec for the inbox lifecycle in `useInboxLifecycle`. It covers who gets an inbox and a live stream, what each stream frame does, and what ends the stream. The SSE client and the HTTP mutator are mocked. The file therefore tests the wiring: which URL and events are opened, that every (re)open is followed by a read, and that a person leaving takes their notifications with them.

## Key elements
- `createSseClient` mock: a `vi.fn` that returns `{ close }`. Its parameters are declared but unused, so `mock.calls` stays typed and assertions on what the composable passed type-check. `@/infrastructure/create-sse-client` is mocked to delegate to it.
- `close`: the shared fake stream `close`, used to assert the stream was closed.
- `orvalMutator` mock (from `@/infrastructure/http`): answers `GET /notifications` with `inboxOnServer`, wrapped by `parseOrvalFixture`. It rejects with `readFailure` when that is set.
- `inboxOnServer` / `readFailure`: per-test server state, reset in `beforeEach`.
- `row(id)`: builds a `Notification` fixture.
- `signIn(id)`: signs in via `signInForTest()` and sets `session.viewer` to a customer.
- `start()`: runs `useInboxLifecycle()` inside an `effectScope`. `afterEach` stops that scope.
- `lastCallbacks()` / `open()`: return the `SseClientCallbacks` of the most recently opened stream. `open()` signs in and starts first.
- `readCount()`: the number of `orvalMutator` calls.
- Test groups:
  - **A guest**: no read, no stream, and `mayRead` is false.
  - **A signed-in person**: the inbox is read and the stream opens on a URL ending `/notifications/stream`, with the events `notifications.created`, `notifications.deleted` and `notifications.read`. Each `onOpen` triggers another read. A failed read shows an error toast in the toolkit notifications store.
  - **The stream's frames**: `created` adds an item, `deleted` removes by id, and `read` sets `unreadCount` to 0.
  - **The end of a session**: sign-out closes the stream and empties the items. Switching to another user closes the old stream, opens a second one and loads the new inbox. Stopping the scope closes the stream.
  - **A language switch**: after `loadLocale('it')`, item text is re-rendered in Italian.

## Relationships
- Tests `useInboxLifecycle` from `../composables/use-inbox-lifecycle`.
- Reads state from `useNotificationsInboxStore` in `../store` (`items`, `unreadCount`).
- Replaces `orvalMutator` in `src/infrastructure/http`.
- Uses the test helpers `wire-modules.ts` (`wireModulesIntoCore`), `wire-notices.ts` (`wireNotices`), `orval-fixture-schema.ts` (`parseOrvalFixture`) and `fake-session.ts` (`signInForTest`, `signOutForTest`).
- Also uses `useSessionStore`, `loadLocale`, and `useNotificationsStore` from `@guebbit/vue-toolkit`.

## Notes
- `wireModulesIntoCore()` runs at import time and `wireNotices` runs in `beforeAll`.
- `beforeEach` creates a fresh Pinia, clears all mocks and awaits `loadLocale('en')`.
- The language test switches back to `'en'` at its end.
- The read-on-reopen test exists because "a missed frame is never replayed".
