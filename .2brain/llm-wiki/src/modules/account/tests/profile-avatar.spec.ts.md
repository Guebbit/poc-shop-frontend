---
source: src/modules/account/tests/profile-avatar.spec.ts
source_sha256: da1de7c274eae20211d47891769accbfaa9cf865e5d92f17beb22c014dbba3b7
context_sha256: 07e4b1d70726685874f840025be0aed89d1abed8ada99321aaaaf32e016ac9b3
generated_at: 2026-12-14T10:27:14.750830+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/profile-avatar.spec.ts

## Purpose
Unit tests for the avatar branches of `updateProfile` in `src/modules/account/stores/profile.ts`. They cover the multipart upload used when `imageUpload` is passed, forwarding of upload progress to the transport, the plain-JSON `imageUrl: null` removal path, and the separate loading flags for upload and removal. Every other field of `updateProfile` is covered in `profile.spec.ts`. This file was split out to deal only with the picture.

## Key elements
- **`USER`**: the signed-in user fixture the store starts from.
- **`responses`**: a canned response per `METHOD /url` key. `beforeEach` resets it with `GET /account` (built with `accountView(USER)`) and `PATCH /account`.
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator`. It builds a `METHOD url` key, looks it up in `responses`, and passes the result through `parseOrvalFixture`.
- **`calls()`**: returns the config (`url`, `method`, `headers`, `data`) of every `orvalMutator` call.
- **`gateNextCall()`**: holds the next transport call open and returns a `release` function. This lets a test read a loading flag while the call is in flight.
- **`describe('an imageUpload switches the call to multipart')`**:
  - The request has a `multipart/form-data` Content-Type and a `FormData` body. The body holds the `File` under `imageUpload` and has no `imageUrl`.
  - `{ imageUpload, phone: null }` produces two PATCHes. The first is multipart without `phone`. The second is JSON `{ phone: null }`, checked with `contractRequest(schemas.UpdateAccountBody, …)`.
  - `onUploadProgress` reaches the transport, in the options argument of `orvalMutator`.
  - A `GET /account` comes after the last PATCH.
- **`describe('removing the picture')`**: `imageUrl: null` is sent as JSON (not multipart) and satisfies `UpdateAccountBody`.
- **`describe('each avatar path owns its loading key')`**: checks `uploadingAvatar`, `removingAvatar` and `loading`.
  - An upload raises only `uploadingAvatar`.
  - A removal raises only `removingAvatar`.
  - An ordinary save (`username`) raises only `loading`.

## Relationships
- **`src/modules/account/stores/profile.ts`**: the subject under test, through `useAccountProfileStore` (`fetchProfile`, `updateProfile`, `uploadingAvatar`, `removingAvatar`, `loading`).
- **`src/infrastructure/http/index.ts`**: `orvalMutator` is mocked here and inspected for its calls and options.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` runs at module load, before the tests.
- **`tests/support/unit/orval-fixture-schema.ts`**: `parseOrvalFixture` validates mocked responses. `contractRequest` validates outgoing request bodies against `@api/schemas`.
- **`tests/support/unit/account-view.ts`**: `accountView(USER)` supplies the `GET /account` fixture.

## Notes
- The `PATCH /account` fixture is `{ ...USER, imageUrl: undefined }`. The comment explains the method choice: `updateProfile` sends only the fields it was given, so the call is PATCH, not PUT.
- Multipart has no way to send `null`, so a clear sent together with an upload becomes a second JSON PATCH.
- The comments say `''` is rejected by the contract's `minLength: 1` with a live 422, so `null` is the only value that means "remove the picture".
- The loading flag rises a tick after the call starts, because the composable cancels in-flight queries before raising it. The tests therefore use `vi.waitFor` instead of reading the flag synchronously.
- The "refetches" test comment mentions "GET, PUT, GET", but the assertion looks for a `GET /account` after the last PATCH. An idle-clock read may land after the re-read.
