---
source: src/modules/users/tests/store.spec.ts
source_sha256: de6a519c84d6050004871c2306d1709ca233d30f75e222b4bd2c5b85e439075d
context_sha256: e405a5746abe93536d8d9fdacf79870a7c0670a0fa9001a768f54b028b1d038a
generated_at: 2026-12-14T13:09:03.583365+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/tests/store.spec.ts

## Purpose
Unit tests for `useUsersStore` (`../store`). They mock the transport function `orvalMutator` directly rather than `@api`, because the multipart encoding lives in the generated client. The tests then inspect the raw requests the store's actions send. The suite has the same shape as the products store tests. It adds one users-specific check: a password passed to `updateUser` must not end up in client-side store state.

## Key elements
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator` with a mock. By default it resolves a `parseOrvalFixture` envelope containing `aUser({ id: 'u1' })`. For `DELETE` requests it resolves with no `data`.
- **`lastRequest()`**: returns the axios config (`url`, `method`, `data`) from the most recent `orvalMutator` call. It throws if there was no call.
- **`lastFormData()`**: returns `lastRequest().data` and throws a `TypeError` unless it is a `FormData`.
- **`respondWithItems(items)`**: makes the mock return a paginated envelope with a realistic `PaginationMeta` (`page`, `pageSize`, `totalItems`, `totalPages`). The store's `search` reads `meta.totalPages` for `pageTotal`.
- **`lastBody()`**: returns the JSON body of the latest request, which is what `POST /users/search` reads.
- **`describe('useUsersStore')`**: `beforeEach` sets a fresh Pinia and calls `vi.clearAllMocks()`. It contains these groups:
  - **`createUser`**:
    - It sends JSON `POST /users` without an avatar.
    - It sends multipart when `imageUpload` is set.
    - A plain `Blob` avatar must survive encoding.
    - Unset optional fields are omitted rather than sent as the string `"undefined"`.
  - **`applyAccessChange`**: a role goes to `/users/:id/assign-role`, `role: null` goes to `/revoke-role`, and `active: false` goes to `/deactivate` with no role call.
  - **`updateUser`**:
    - It uses `PATCH`, not `PUT`, because the edit form sends only the fields it holds.
    - It sends JSON without an avatar and multipart with one.
    - A `null` clear that shares a save with an avatar goes as a second JSON PATCH after the upload.
    - Only one request is sent when nothing is being cleared.
    - The uploaded `Blob` is never stored on the user in state.
    - A cached `imageUrl` stays untouched while a clearing update is in flight.

## Relationships
- **`../store`**: the subject under test (`useUsersStore`, including `createUser`, `updateUser`, `applyAccessChange`, `addUser` and `users` state).
- **`@/infrastructure/http`** (`src/infrastructure/http/index.ts`): `orvalMutator` is mocked here and its calls are asserted on.
- **`tests/support/stub.ts`**: provides `asStub`, used to type the request body in `lastBody`.
- **`tests/support/unit/fixtures-users.ts`**: provides `aUser`, the user fixture builder.
- **`tests/support/unit/orval-fixture-schema.ts`**: provides `parseOrvalFixture` (builds the response envelope) and `contractRequest` (validates request bodies against `@api/schemas`, such as `CreateUserBody`, `AssignUserRoleBody` and `UpdateUserByIdBody`).
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called at import time before the mock is set up.

## Notes
- Each `it` returns its promise chain instead of awaiting it. Vitest fails a test whose returned promise rejects, so assertions inside `.then` are binding.
- The in-flight-clear test uses `mockImplementationOnce`. `vi.clearAllMocks()` does not reset implementations set persistently, so a persistent override would leak into later tests.
- A local `User` never holds a `null` image. This is the same rule `src/modules/products/store.ts` enforces for `imageUrl`.
