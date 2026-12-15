---
source: tests/unit/infrastructure/http/array-parameters.spec.ts
generated_at: 2026-12-14T14:44:12.248826+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/array-parameters.spec.ts

## Purpose
A unit test that checks an array query parameter is serialized the way the API contract declares it (`?id=a&id=b`, `style: form, explode: true`). The backend rejects any other form as an unknown field (422). axios' default is `?id[]=a&id[]=b`, so a test that mocks the whole transport would pass while the real request fails. The test therefore runs the real generated client and the real axios instance, and replaces only the adapter.

## Key elements
- `originalAdapter` – saved `instance.defaults.adapter`, restored in `afterEach` so the stub doesn't leak between tests.
- `urlOf(call)` – helper that installs a capturing adapter on the shared instance. The adapter records `instance.getUri(config)` and returns a canned 200 response (`{ items: [] }`). It resolves with the captured URL once `call()` completes.
- Test `an array query parameter` – calls `listUsers({ id: ['a', 'b'] })` and asserts the URL contains `/users?id=a&id=b` and does not contain `%5B` (an encoded `[`).

## Relationships
This file has no graph neighbors. It imports `listUsers` from `@api` (the real generated client function under test) and the shared axios `instance` from `@/infrastructure/http/client.ts`, whose `adapter` is the only thing swapped out. It also uses vitest (`describe`, `it`, `expect`, `afterEach`) and the `InternalAxiosRequestConfig` type from axios.

## Notes
- The file starts with a `// requires-module: users` marker, which suggests it depends on the `users` module being present.
- The assertion reads the URL from the request axios hands the adapter, not from a mock of the client, so it fails if the instance's parameter serialization is changed or misconfigured.
- The adapter is replaced on `instance.defaults`, which is global state shared by the module. The `afterEach` restore is what keeps other tests isolated.
