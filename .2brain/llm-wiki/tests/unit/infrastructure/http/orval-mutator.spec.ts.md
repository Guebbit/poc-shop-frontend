---
source: tests/unit/infrastructure/http/orval-mutator.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T14:46:54.948153+00:00
=======
generated_at: 2026-12-19T06:38:17.861276+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/orval-mutator.spec.ts

## Purpose
<<<<<<< HEAD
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
=======
Unit spec for the header and option merge inside `orvalMutator` (`src/infrastructure/http/index.ts`). No other spec exercises this directly. Other specs mock `orvalMutator` or drive it through MSW without giving it both a generated `config` and caller `options` with overlapping keys. The spec proves that `config` takes precedence over `options`. The antibot token and the upload progress path depend on that precedence, including the multipart boundary header. `instance.request` is spied on, so the tests check the request object `orvalMutator` builds, not the network call.

## Key elements
- `okResponse(data)`: builds a minimal `AxiosResponse` (status 200, empty headers, stubbed config). `orvalMutator` reads only `.data`.
- Test "keeps the caller's own option headers alongside the generated config's": checks that `X-Generated` (from config) and `X-Caller-Option` (from options) both reach `instance.request`.
- Test "lets the generated config's header win…": when `Content-Type` is `application/json` in config and `multipart/form-data` in options, the sent value is `application/json`.
- Test "merges non-header options and config, config winning on conflict": checks that `url` from config and `timeout: 1000` from options both reach the request. It passes a `signal` too, but doesn't assert on it, and no key conflicts in the data it uses.
- Test "resolves with the unwrapped response body…": `orvalMutator` resolves to `{ id: 'p1' }`, the response's `.data`, not the full axios response.

## Relationships
- `tests/support/stub.ts`: supplies `asStub`, used to build the empty `InternalAxiosRequestConfig` in `okResponse`.

## Notes
- The spec also imports the shared axios `instance` (`@/infrastructure/http/client.ts`) and spies on its `request` method. It imports `orvalMutator` from `@/infrastructure/http/index.ts`. Neither is a graph neighbor of this file.
- Each test calls `vi.spyOn(instance, 'request')` itself and returns the promise chain rather than using `async/await`.
- The spec has no `afterEach` restore or `vi.restoreAllMocks()`. It may depend on global Vitest config for mock cleanup, but that config isn't visible here.
- The assertions use `toMatchObject` on `headers`, so extra headers don't fail the tests.
>>>>>>> core
