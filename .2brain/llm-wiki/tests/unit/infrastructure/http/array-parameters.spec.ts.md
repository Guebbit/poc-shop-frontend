---
source: tests/unit/infrastructure/http/array-parameters.spec.ts
generated_at: 2026-12-19T12:18:41.045609+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/array-parameters.spec.ts

## Purpose
A Vitest unit test that checks how an array query parameter is serialized when the real generated API client makes a request. The contract declares `style: form, explode: true`, which gives `?id=a&id=b`, and the backend rejects other forms as unknown fields. axios' default is `?id[]=a&id[]=b`. A test that mocks the whole transport would miss this mismatch, and the real request would fail with a 422. The file is tagged `// requires-module: users`.

## Key elements
- **`originalAdapter`**: the shared instance's original `defaults.adapter`, saved at module load.
- **`afterEach`**: restores `instance.defaults.adapter` to `originalAdapter` after each test.
- **`urlOf(call)`**: a helper that swaps in a fake adapter, runs the given client call, and resolves to the URL that would have been requested. The fake adapter computes the URL with `instance.getUri(config)` and returns a canned 200 response with `{ items: [] }`.
- **Test "repeats the key, without brackets…"**: calls `listUsers({ id: ['a', 'b'] })`. It expects the URL to contain `/users?id=a&id=b` and not to contain `%5B`, the encoded `[`.

## Relationships
- The dependency graph lists no neighbors for this file, so it has no tracked dependencies on other files in the graph.
- In the source it imports `listUsers` from `@api` (the generated client, run for real) and `instance` from `@/infrastructure/http/client.ts` (the shared axios instance). The test uses the instance's real defaults, including its parameter serialization, and replaces only the adapter. These are import-level references, not graph edges.
- `InternalAxiosRequestConfig` is imported from `axios` as a type only.

## Notes
- The only double is the adapter, which captures the request instead of sending it. The generated client, the axios instance and its defaults are all real.
- The test mutates the shared `instance.defaults.adapter`. The `afterEach` restore keeps that from leaking into other tests.
- The assertion uses `toContain`, so it matches the path and query string, not the full URL, including host.
