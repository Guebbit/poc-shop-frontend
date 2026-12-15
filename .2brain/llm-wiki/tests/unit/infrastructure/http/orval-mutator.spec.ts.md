---
source: tests/unit/infrastructure/http/orval-mutator.spec.ts
generated_at: 2026-12-14T14:46:54.948153+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/orval-mutator.spec.ts

## Purpose
Unit tests for the header and option merging that `orvalMutator` (`src/infrastructure/http/index.ts`) performs before handing a request to axios. No other spec exercises this directly: they either mock `orvalMutator` or drive it through MSW without passing both a generated `config` and a caller `options` with overlapping headers. The tests prove that `config` takes precedence over `options`, which the antibot token and the upload progress path depend on.

## Key elements
- `okResponse(data)`: builds a minimal `AxiosResponse` with the given `data`. `orvalMutator` reads only `.data`.
- Test "keeps the caller's own option headers alongside the generated config's": checks that headers from `config` (`X-Generated`) and from `options` (`X-Caller-Option`) both appear in the sent request.
- Test "lets the generated config's header win…": with `Content-Type` set in both, checks that the `config` value (`application/json`) wins over the `options` value (`multipart/form-data`).
- Test "merges non-header options and config…": checks that `url` from `config` and `timeout` from `options` both reach the request.
- Test "resolves with the unwrapped response body…": checks that the promise resolves to the response `data` (`{ id: 'p1' }`), not the whole axios response.

## Relationships
- `tests/support/stub.ts`: supplies `asStub`, used to build the empty `InternalAxiosRequestConfig` inside `okResponse`.

## Notes
- The tests spy on `instance.request` (imported from `@/infrastructure/http/client.ts`) instead of using MSW. They inspect the config object `orvalMutator` builds (`request.mock.calls[0]?.[0]`), not the network behavior.
- Every test returns its promise rather than using `async`/`await`.
- The spy is created with `vi.spyOn` in each test. The file does not restore or reset mocks itself, so any cleanup depends on the Vitest configuration.
- The third test's title says "config winning on conflict", but its assertions check only that non-header values pass through. No conflicting key is asserted.
