---
source: src/infrastructure/http/index.ts
source_sha256: 186f3c2b895b7f1d207557650b3003efd781ad85d9fe7d2e646d969b30397204
context_sha256: 0c5fa8014c267a552bab6b7c136c9d3760e337d226cd84fe9eb9d4c06762c41f
generated_at: 2026-12-14T09:58:06.003121+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/index.ts

## Purpose
The public surface of the http tier. It exports `orvalMutator`, the single function every generated API client call goes through (`orval.config.ts` points all generated clients at it). It centralizes how requests are merged, optionally validated, sent, and unwrapped.

## Key elements
- **`orvalMutator<T>(config, options?)`**: the only function allowed to call the shared axios instance directly.
  - Merges `options` and `config`, with `config` (from codegen) winning on conflict.
  - Merges `headers` one level deeper, so a body-bearing call's generated `Content-Type` doesn't drop the caller's headers (including the multipart boundary).
  - Declaring the second parameter makes orval give each generated function an `options?` argument, used for per-call axios config such as `onUploadProgress` and `signal`.
  - If request validation is enabled, validates the request inside a promise chain, so a dev-mode throw reaches `.catch`. It then sends the request.
  - Returns a promise resolving to `response.data`.
- **`send<T>(request)`** (module-private): calls the shared axios instance's `request`, then unwraps the response.
  - Returns `undefined` for a 204, or for an empty-string body on a JSON read (`responseType` defaults to `'json'`). This matches the generated `zod.void()` contract. Empty text or blob downloads are left alone.
  - If response validation is enabled, validates `response.data` against the contract.

## Relationships
- **`docs/reference/src-infrastructure.md` and `docs/reference/src-modules.md`**: reference docs that cover this area.
- **Account module tests** (`src/modules/account/tests/`: `auth-login-mfa`, `auth-login-restore`, `auth-session`, `auth-signup`, `oauth-links-store`, `password-breach-hint`, `profile-account-consent`, `profile-avatar`, `profile-guest-consent-sync`, `profile-page`, `profile-stale-record`): listed as graph neighbors of this file, so they are tied to it through the dependency graph.
- **`src/infrastructure/http/client.ts`** and **`src/infrastructure/http/validate.ts`**: this file imports the shared axios `instance` from the former, and the request/response validation helpers (`shouldValidateRequests`, `shouldValidateResponses`, `validateRequestAgainstContract`, `validateResponseAgainstContract`) from the latter.

## Notes
- This file deliberately registers **no interceptors**. They read the session store, which reads the generated client, which imports this file, so registering them here would create an import cycle. They are wired up at the composition root instead.
- Everything else in the http tier is imported from its own leaf file. This file is not a barrel.
- The `undefined as T` cast is sound only for operations that answer without a body.
- The header spread carries an `eslint-disable` for `no-misused-spread`, because axios documents this merge.
