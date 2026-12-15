---
source: src/modules/webhooks/tests/store.spec.ts
source_sha256: d52d5f4e58105cde1ef838ca5c2333ca6e5fa07280d6221505e5fc05783b24e5
context_sha256: d64c760a9292f8f4151a4ec66642091bfa72cd44482ac18b0320c39b16f3ba7d
generated_at: 2026-12-14T13:17:08.309018+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/tests/store.spec.ts

## Purpose
Unit tests for the webhooks Pinia store (`useWebhooksStore`). They mock `orvalMutator` directly and inspect the raw requests the store's actions send, following the same shape as the users and products store tests. The tests with no equivalent elsewhere check that `createSubscription` and `createSecret` hand the one-time plaintext secret to the caller without leaving it in the store's cached state.

## Key elements
- **`SUBSCRIPTION`**: fixture subscription (`id: 'sub1'`, one secret `sec1`, an `actions` permissions map) that the mocked API returns.
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator`. Every call returns `parseOrvalFixture(...)`. DELETE answers with no body, and every other method answers with `SUBSCRIPTION`.
- **`lastRequest()`**: the config of the most recent `orvalMutator` call. It throws if there were no calls.
- **`subscriptionReads()`**: counts calls to `/webhooks/subscriptions/sub1`.
- **`lastBody(schema)`**: validates the last request body against a zod schema via `contractRequest`.
- **`lastParameters()`**: the last request's query params.
- **`respondWithItems(items)`**: makes the transport return a paginated `{ items, meta }` envelope.
- **`respondOnceWith(data)`**: a one-shot override of the response body. It is used for the `secret`/`newSecret` create and rotate envelopes.
- **`flush()`**: `flushPromises()` followed by `nextTick()`. It waits out fire-and-forget fetches such as the `void` backfill in `watchSubscription`.
- **Test groups visible in the provided portion**:
  - `createSubscription`: POST route and body, the secret is returned to the caller, the secret is absent from `store.subscriptions`, and the subscription itself is still cached.
  - `createSecret`: POST to `/secrets`, `newSecret` is returned, `newSecret` is not cached, and concurrent calls by different viewers are not merged.
  - `removeSecret`: DELETE on the secret sub-resource route, followed by a re-GET of the subscription because the delete returns no body.
  - `updateSubscription`: PATCH with the body validated against `UpdateWebhookSubscriptionBody`.
  - An `enableSubscription…` group begins after that, and the provided content ends there.

## Relationships
- **`../store`** (`src/modules/webhooks/store.ts`): the system under test (`useWebhooksStore`).
- **`@/infrastructure/http`** (`src/infrastructure/http/index.ts`): `orvalMutator` is mocked, and its recorded calls are the main assertion surface.
- **`tests/support/stub.ts`**: provides `asStub`, used to cast partial objects such as `SessionViewer` and the request config.
- **`tests/support/unit/orval-fixture-schema.ts`**: provides `parseOrvalFixture`, which validates mocked responses against the contract, and `contractRequest`, which validates request bodies.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called once at module load, before the tests run.

## Notes
- Each `it` returns its promise chain instead of awaiting it. Vitest fails a test whose returned promise rejects, so the assertions inside `.then` still count.
- `beforeEach` sets a fresh Pinia with `setActivePinia(createPinia())` and calls `vi.clearAllMocks()`.
- `respondOnceWith` also passes the data through `parseOrvalFixture`. Its comment says the plain record fixture does not declare `secret`/`newSecret`, because the real contract declares them only on the create/update response schemas.
- In the `removeSecret` test, the DELETE is read with `calls.at(-2)`, because the follow-up GET is the last call.
- The concurrent-`createSecret` test holds A's request open with `Promise.withResolvers`. B then makes its own request, so two POSTs are sent and each caller receives its own `newSecret`. Afterwards it asserts that `writingSubscription` is `false`.
