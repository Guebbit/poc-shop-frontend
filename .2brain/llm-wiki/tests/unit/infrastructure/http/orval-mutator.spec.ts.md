---
source: tests/unit/infrastructure/http/orval-mutator.spec.ts
generated_at: 2026-12-19T12:20:12.651185+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/orval-mutator.spec.ts

## Purpose
Unit spec for the header and option merge inside `orvalMutator` (`src/infrastructure/http/index.ts`). It covers the `{ ...options?.headers, ...config.headers }` merge directly. No other spec passes `orvalMutator` both a generated `config` and a caller `options` with overlapping header keys. The spec shows that `config` wins over `options`, which the antibot token and the upload progress path rely on.

## Key elements
- `okResponse(data)`: builds a minimal `AxiosResponse` with status 200 and `data` set to the argument. `config` is stubbed with `asStub<InternalAxiosRequestConfig>({})`. `orvalMutator` reads only `.data`.
- Tests, each spying on `instance.request` with `vi.spyOn(...).mockResolvedValue(okResponse(...))`:
  - Keeps both the generated config's headers (`X-Generated`) and the caller option's headers (`X-Caller-Option`).
  - For the same key (`Content-Type`), the config's `application/json` beats the option's `multipart/form-data`.
  - Non-header options are merged with config. The spec checks that `url` is `/products` and `timeout` is `1000`. The test title says config wins on conflict, but no conflicting key is asserted.
  - Resolves with the unwrapped body (`{ id: 'p1' }`), not the whole axios response.
- Assertions read the first argument of `request.mock.calls[0]`, which is the config `orvalMutator` built.

## Relationships
- `tests/support/stub.ts`: provides `asStub`, used to fake the `InternalAxiosRequestConfig` inside `okResponse`.

## Notes
- The spec imports `instance` from `@/infrastructure/http/client.ts` and spies on its `request` method, and imports `orvalMutator` (the function under test) from `@/infrastructure/http/index.ts`.
- `instance.request` is spied on instead of going through MSW. The spec tests the request object `orvalMutator` builds, not the network call.
- The tests return promises (`.then(...)`) rather than using `async`/`await`.
- The spec never calls `mockRestore`. Spies on `instance.request` are re-created in each test, and any cleanup would come from vitest config, which this file doesn't show.
