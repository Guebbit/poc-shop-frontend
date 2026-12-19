---
source: src/infrastructure/http/index.ts
source_sha256: 186f3c2b895b7f1d207557650b3003efd781ad85d9fe7d2e646d969b30397204
context_sha256: 7e0af15a748fd38ddef8acf8c6f8db04244b7dbf8fbf200fb0352b5b07744acd
generated_at: 2026-12-19T11:02:08.617096+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/index.ts

## Purpose
Public surface of the HTTP tier. It exports `orvalMutator`, the single function every orval-generated API client call goes through (`orval.config.ts` points all generated clients at it). Centralising calls here means there is one place that unwraps responses and one place where request behaviour is configured.

## Key elements
- **`orvalMutator<T>(config, options?)`** (exported): Custom orval mutator and the only function allowed to call the shared axios instance directly.
  - It merges `options` (per-call axios config, such as `onUploadProgress` or `signal`) with `config` from codegen. `config` wins on conflict.
  - `headers` are merged one level deeper, so the caller's headers survive on requests where codegen sets `Content-Type`. This includes the multipart boundary.
  - If request validation is enabled, it validates the request inside a promise chain, so a dev-mode throw reaches `.catch`. Then it sends the request.
  - It resolves with the unwrapped `response.data`.
- **`send<T>(request)`** (internal): Calls `instance.request` and unwraps the response.
  - It returns `undefined` for a 204. It does the same for an empty-string body on a JSON read (`responseType` defaults to `'json'`), because the generated `zod.void()` schema rejects `''`.
  - Otherwise, if response validation is enabled, it validates `response.data` against the contract, then returns it.

## Relationships
- **`src/infrastructure/http/client.ts`**: supplies the shared axios `instance` used by `send`.
- **`src/infrastructure/http/validate.ts`**: supplies `shouldValidateRequests`, `shouldValidateResponses`, `validateRequestAgainstContract` and `validateResponseAgainstContract`, which gate and perform contract validation.
- **Account module specs** (`src/modules/account/tests/`: auth-login-mfa, auth-login-restore, auth-session, auth-signup, oauth-links-store, password-breach-hint, profile-account-consent, profile-avatar, profile-guest-consent-sync, profile-page, profile-stale-record, profile, sessions): these are graph neighbours of this file. The file content doesn't show how they use it.

## Notes
- This file deliberately registers **no interceptors**. They read the session store, which reads the generated client, which imports this file, so registering them here would create an import cycle. `install.ts` registers them and `src/main.ts` calls it, so the wiring sits at the composition root.
- Other http-tier pieces are imported from their own leaf files, not re-exported here.
- The `undefined as T` cast is only sound for operations that declare no response body.
- A text or blob download may legitimately be empty, so `''` is only treated as "no body" for JSON reads.
