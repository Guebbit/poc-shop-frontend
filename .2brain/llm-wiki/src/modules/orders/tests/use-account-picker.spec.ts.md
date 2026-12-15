---
source: src/modules/orders/tests/use-account-picker.spec.ts
source_sha256: b68eb836802d0e0d538192386e486c870762c3597d751e1340810e48fa56dd21
context_sha256: 8c8a755a32aab8074fae007f275886735d377fef0ce978e00bd3e03d97d73b31
generated_at: 2026-12-14T12:03:24.265648+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/use-account-picker.spec.ts

## Purpose
Vitest unit spec for the `useAccountPicker` composable. It pins down the picker's search behavior: the request built from typed text, how a found user is shown in the options list, request debouncing for keystroke bursts, and what the list keeps after failed or empty searches. `@api` is mocked at the client call (`searchUsers`), so assertions are made on the request the composable builds.

## Key elements
- `vi.mock('@api')`: replaces the module with a bare `searchUsers` mock.
- `pageOf(users)`: helper returning a resolved page response (`items` plus `meta` with page 1, pageSize 20, and totals).
- `beforeEach` / `afterEach`: enable fake timers and clear mocks, then restore real timers.
- Test cases for `useAccountPicker`:
  - Makes no request until `search` is called.
  - `search('ada')` calls `searchUsers` once with `{ text: 'ada', pageSize: 20 }`. It sets `query` and maps users to options `{ value: id, title: 'username (email)', email }`.
  - A burst (`'a'`, `'ad'`, `''`) results in a single request with `text: undefined`, so an emptied box sends no text.
  - If a search rejects, the previous `options` are kept.
  - After `pick('u7')` returns the user's email, a later search that finds nothing still leaves `u7` in `options`.

## Relationships
- `src/modules/orders/composables/use-account-picker.ts`: the unit under test. The spec uses its `useAccountPicker` return values `search`, `options`, `query` and `pick`.
- `tests/support/unit/fixtures-users.ts`: provides `aUser(...)`, a user fixture builder. It is called with `id`, `username` and `email` overrides to build the mocked responses.
- `@api`: mocked, so no real network calls are made.

## Notes
- Tests rely on `vi.runAllTimersAsync()` to flush the debounce and the pending promises. Without it, no request fires.
- The page size of 20 is asserted as the "picker page size".
- The last test searches with `'ada (a@e.com)'`, the displayed title, which suggests the picker's input shows the selected option's title as its text.
