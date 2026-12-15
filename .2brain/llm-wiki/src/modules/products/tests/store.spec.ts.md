---
source: src/modules/products/tests/store.spec.ts
source_sha256: ddd9e202e93f7fac503e9158bbc27ebafc7a3498f308884fa07479f7516e51ac
context_sha256: 9e963ec7709fb9bfc992634401648853800994fac6d1ff8a5a92fae4c1c10e20
generated_at: 2026-12-14T12:30:45.292544+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/store.spec.ts

## Purpose
Unit tests for the products store's own logic (`useProductsStore`). They cover which branch a create/update call takes (JSON or multipart), how `translations` is encoded on each branch, and how the cache is scoped by the active language. The generated CRUD wrappers are thin over `@guebbit/vue-toolkit`, so they aren't tested directly. `@api` is deliberately not mocked. Only the transport (`orvalMutator`) is mocked, so the store, the generated client and `orvalMutator` run for real, and the tests assert the request that actually goes on the wire.

## Key elements
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator` with a `vi.fn` that resolves through `parseOrvalFixture`. The default answer comes from `answerOf`: no data for `DELETE`, a search page for `/products/search`, and a single product otherwise.
- **`answerOf`**: the default contract-shaped response, chosen by method and URL.
- **`lastRequest()` / `lastFormData()` / `lastBody()`**: read the config of the most recent `orvalMutator` call. `lastFormData()` throws if the body isn't `FormData`.
- **`respondWithItems(items)`**: makes the transport return a paginated envelope with a realistic `meta`. The store reads `meta.totalPages` for `pageTotal`.
- **`answerLocales(...rows)`**, **`row()`**, **`localeReads()`**: stub and count `GET /locales` calls.
- **`productReads()`**: counts `GET /products/p1` calls.
- **`PRODUCT`, `WORDS`**: seed product and minimal valid create words (a default-language `title` plus one other language's `translations`).
- **`describe('useProductsStore')`**: a fresh Pinia and cleared mocks before each test.
  - **`createProduct`**:
    - JSON is posted when there is no image.
    - It resolves with the created product, not the response envelope.
    - Multipart is used when an image is attached.
    - `translations` is JSON-encoded into a single multipart field.
    - A plain `Blob` image is sent.
    - `categories` and `tags` are sent as repeated fields rather than indexed keys.
    - Unset optional fields are omitted rather than sent as `"undefined"`.
    - The `onUploadProgress` callback is forwarded to the transport.
  - **`updateProduct`**: uses `PATCH` (merge, not replace), with JSON or multipart depending on whether an image is attached.
  - The visible part of the file stops partway through `updateProduct`. The rest isn't covered here.

## Relationships
- **`../store`** (`src/modules/products/store.ts`): the subject under test (`useProductsStore`).
- **`@/infrastructure/http`** (`src/infrastructure/http/index.ts`): `orvalMutator` is mocked and used to inspect outgoing requests.
- **`tests/support/stub.ts`**: provides `asStub`, used to cast the last request.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called at import time to set up the modules.
- **`tests/support/unit/orval-fixture-schema.ts`**: `parseOrvalFixture` validates mocked responses against the contract. `contractRequest` validates request bodies against schemas from `@api/schemas`.
- **`tests/support/unit/fixtures-locales.ts`**: `aLanguage` builds locale manifest rows.
- **`src/modules/products/tests/product-fixtures.ts`**: provides `aProduct` and `NO_PRODUCT_ACTIONS`.
- Also imports `i18n` from `@/i18n`, `@api/schemas`, and the `Product` type from `@types`.

## Notes
- Each `it` returns its promise chain instead of awaiting it, so assertions inside `.then` still fail the test.
- Mocking the transport rather than `@api` is intentional. Repeated `categories` fields and unset optional fields are invisible to TypeScript, and a regression in either would send a request the backend misreads without any error.
- A test comment notes that `ProductCreate.vue` navigates to `/products/${created.id}`. A wrapper that forgot to unwrap `response.data` would therefore navigate to `/products/undefined`.
