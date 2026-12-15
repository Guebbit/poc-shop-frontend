---
source: tests/unit/app/forget-viewer-queries.spec.ts
source_sha256: b463711914a9e82b87e12f9a2def3abf9870158dc46579e617f4e141e08c5d25
context_sha256: 6fc7ab1eb16427a038e516e8f954a1b8cb1bd4d041fe0a74225f7002942db0f5
generated_at: 2026-12-14T14:37:17.918605+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/forget-viewer-queries.spec.ts

## Purpose
Unit spec for `forgetQueriesOnViewerChange`. It checks that when the signed-in person leaves or is replaced, every module's query cache is emptied (mounted watchers are emptied in place, not detached), nothing is requested for a page the new visitor may not be on, and a write already in flight is left to finish. It uses the real notes and users stores and the shared `queryClient`. Only the HTTP transport (`orvalMutator`) is mocked.

## Key elements
- `wireModulesIntoCore()`: called at module load to wire the modules into core. The `// requires-module: notes, users` header declares which modules the spec needs.
- `vi.mock('@/infrastructure/http', ...)`: replaces `orvalMutator` with a `vi.fn()`.
- `noteOf(viewer)`: builds a note whose id is the viewer's first letter repeated 24 times.
- `LISTS`: descriptors for the `notes` (`/notes`) and `users` (`/users/search`) lists. Each has a row factory, a watcher starter, and a title/username reader. They drive the `describe.each`.
- `route`: a ref standing in for the stub router's current route. `meta.access: 'auth'` marks a private page.
- `answerAsViewer()`: mock transport that answers a list URL with the rows of whoever is signed in when the request arrives, and any other URL with that person's note. Responses are validated through `parseOrvalFixture`.
- `reads(url)`: counts transport calls to a path.
- `signInAs(letter)`: calls `signInForTest()`, then `setViewer` on the session store.
- `probe()`: the `fetchAny` of a throwaway `useStructureRestApi` resource (`probe`). It stands in for a store write.
- Test cases:
  - Per list, the previous person's rows are never shown and the next person triggers exactly one new read.
  - A record read by the previous person is fetched again.
  - On a private page, a mounted watcher is emptied on sign-out without any request or error, and stays alive. The next person triggers one read and sees their own rows.
  - On a public page, a watcher is re-read exactly once after sign-out.
  - A late answer meant for the previous person does not reach the next person's rows.
  - For keyed and unkeyed writes whose own call ends the session, the write still rejects with its own failure or resolves with its answer, and leaves no `probe` entry in the cache.
  - At a guest's first sign-in, the cache, a running read and a failed watcher are left alone.
  - Sign-out followed by sign-in of the same person empties once and asks once. (This test is cut off in the visible content.)

## Relationships
- `src/infrastructure/http/index.ts`: its `orvalMutator` export is mocked, so all HTTP traffic is intercepted.
- `tests/support/unit/fake-session.ts`: `signInForTest` and `signOutForTest` drive the session.
- `tests/support/unit/fixtures-notes.ts`, `fixtures-users.ts` and `fixtures.ts`: `aNote`, `aUser` and `aProblem` provide fixture data and a failure payload.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` shapes mocked responses to the API contract.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore` connects the modules.
- `tests/support/stub.ts`: `asStub` builds the partial router and viewer stubs.
- `tests/unit/infrastructure/http/http-request.spec.ts`: a sibling spec in the HTTP area. Nothing in the visible content shows a direct interaction.

## Notes
- The viewer's identity is read when the request arrives, not when it was started. This is how the late-answer test shows that stale responses are discarded.
- Ids use a repeated letter (24 characters), and `guest` also gets 24 `g`s, to stay within the contract's 64-character limit.
- `beforeEach` installs a fresh Pinia, clears mocks, signs out, resets the route to public, and re-registers `forgetQueriesOnViewerChange` with a stub router.
