---
source: tests/unit/infrastructure/http/array-parameters.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T14:44:12.248826+00:00
=======
generated_at: 2026-12-19T06:36:42.726286+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/array-parameters.spec.ts

## Purpose
<<<<<<< HEAD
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
=======
A Vitest unit test checking that an array query parameter is serialized the way the API contract declares it. The contract says `?id=a&id=b` (`style: form, explode: true`), and the backend rejects anything else as an unknown field. axios' default is `?id[]=a&id[]=b`. A client that mocks the whole transport would pass its tests and still produce a 422 against the real backend. This test therefore uses the real generated client and the real axios instance, and replaces only the adapter.

## Key elements
- `originalAdapter`: the shared instance's `defaults.adapter`, saved at module load.
- `afterEach` hook: restores `instance.defaults.adapter` to `originalAdapter` after each test.
- `urlOf(call)`: a helper that installs a capturing adapter on the instance. The adapter records `instance.getUri(config)` and resolves with a stub 200 response (`{ items: [] }`). The helper runs `call()` and resolves with the captured URL.
- Test `an array query parameter`: calls `listUsers({ id: ['a', 'b'] })` through `urlOf`. It expects the URL to contain `/users?id=a&id=b` and not to contain `%5B`, the encoded `[`.

## Relationships
- The graph lists no neighbors for this file. It is a standalone test.
- It imports `listUsers` from `@api`, the generated client, as the real code under test.
- It imports `instance` from `@/infrastructure/http/client.ts`, the shared axios instance, and temporarily swaps that instance's adapter.
- It imports `InternalAxiosRequestConfig` as a type from `axios`.

## Notes
- The first line, `// requires-module: users`, marks the test as depending on the `users` module. The file doesn't say how that marker is consumed.
- The test captures the URL at the adapter boundary, so no network request is made.
- Because the adapter is swapped on a shared instance, the `afterEach` restore is needed to avoid leaking the stub into other tests.
>>>>>>> core
