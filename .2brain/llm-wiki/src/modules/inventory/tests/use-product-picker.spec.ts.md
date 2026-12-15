---
source: src/modules/inventory/tests/use-product-picker.spec.ts
source_sha256: 71e434655d6786b7cd72b75cf374a10b427cbbf7157addd45174059984c7d9e0
context_sha256: 47789e9ab2aa414e6b118b2554e7677061a9ed0f6a9271849a2c8964426060f6
generated_at: 2026-12-14T11:21:28.910113+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/use-product-picker.spec.ts

## Purpose
Unit tests for the `useProductPicker` composable (search-as-you-type product list plus `pin()`) and the `useProductPickerPin` helper. The composable is shared by `StockMovementForm` and `MovementLedger`. Only `orvalMutator` is mocked. The real `@api` layer stays in place, so the tests check the request shape that `searchProducts` actually builds.

## Key elements
- `vi.mock('@/infrastructure/http', ...)`: replaces `orvalMutator` with `vi.fn()`.
- `lastRequest()`: returns the axios config (`url`, `method`, `data`) from the most recent `orvalMutator` call. It throws if the mutator was never called.
- `respondWith(items)`: makes the mocked mutator return a single-page search response. The response goes through `parseOrvalFixture`, which builds it from the request's method and URL.
- `WIDGET` (`p1`) and `GADGET` (`p2`): fixture `Product`s. They use `NO_PRODUCT_ACTIONS` from the products module's test fixtures.
- `beforeEach` / `afterEach`: use fake timers and clear mocks, then restore real timers.
- `describe('useProductPicker')` tests:
  - An initial search runs immediately. It is a `POST /products/search` with no `text` and `pageSize: 20`.
  - Rapid query changes are debounced into one search. Nothing fires at 299 ms, and one request with `text: 'gad'` fires at 300 ms.
  - `pin()` on an id already on the current page makes no request.
  - `pin()` on an id outside the page sends a lookup with `id: ['p2']` and `pageSize: 1`. The pinned option is listed first, ahead of the search results.
  - The pin drops out once a later search returns the same id, so the option list has no duplicate.
- `describe('useProductPickerPin')` test: with a getter and `pin`, the pin applies immediately and again whenever the getter's value changes. The test checks the immediate case, where the options come out as `['p2', 'p1']`.

## Relationships
- `src/modules/inventory/composables/use-product-picker.ts`: the code under test (`useProductPicker`, `useProductPickerPin`).
- `src/infrastructure/http/index.ts`: supplies `orvalMutator`, which is mocked here. Its call arguments are inspected to verify requests.
- `tests/support/unit/orval-fixture-schema.ts`: supplies `parseOrvalFixture`, which builds mock responses, and `contractRequest`, which validates request bodies before assertions.

## Notes
- Request bodies are passed through `contractRequest` with the generated `SearchProductsBody` schema before assertions, so the tests are tied to the generated API schema.
- Debounce and async behavior are driven with `vi.runAllTimersAsync()` and `vi.advanceTimersByTimeAsync()`. Tests that count calls call `mockClear()` after the initial search.
- Options are shaped `{ value: id, title }`.
