---
source: src/modules/account/tests/reauth.spec.ts
source_sha256: 2440ac72524fe3baf04687e76dd20e243cace639cd9989b94e264909a92eb7a5
context_sha256: b5f420f09d02d16a91ef667cd82b2b47107db8ad216d49fb841f0d65908ecf36
generated_at: 2026-12-14T10:30:15.450222+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/reauth.spec.ts

## Purpose
Vitest unit tests for `useReauthStore` and the helpers `reauthMethods` and `sendReauthCode` in `src/modules/account/stores/reauth.ts`. They verify the step-up re-proof flow: a successful proof adopts the re-minted token into the credential store, and a refusal leaves the old token alone. Only the `@api` module is mocked, at the network boundary.

## Key elements
- `reauthMock`, `getReauthMethodsMock`, `sendReauthCodeMock`: untyped `vi.fn()` mocks, wired in through `vi.mock('@api', ...)` as `reauth`, `getReauthMethods` and `sendReauthCode`. They are untyped on purpose, because the generated types reject the case-by-case fixture shapes.
- Dynamic imports (`await import`) of `src/modules/account/stores/reauth.ts`, `src/infrastructure/session.ts` (`useSessionStore`) and `src/modules/account/stores/credential.ts` (`useCredentialStore`). They run after the mocks are registered.
- `beforeEach`: sets a fresh Pinia and clears all mocks.
- `describe('reauth')`:
  - A success adopts the rotated token (`'fresh'`) into the credential store. `reauthing` is `true` while the call is pending and `false` afterwards.
  - A rejected call (a refused password) lowers `reauthing` and keeps the existing `'token'`.
- `describe('reauth when the person changes while the proof is out')`: uses a deferred promise (`Promise.withResolvers`). The viewer switches from A to B, and B's token is set, before the proof resolves. The test expects `reauth` to reject with `REAUTH_VIEWER_CHANGED`, B's token to stay in place, and `reauthing` to be `false`.
- `describe('reauthMethods and sendReauthCode')`:
  - `reauthMethods()` returns the server's method list (`['email']`).
  - `sendReauthCode()` calls the API with `'email'` and resolves with the server's `resendAfter` (30).

## Relationships
- `tests/support/unit/orval-fixture-schema.ts`: supplies `contractResponse(schema, overrides)`. The tests use it to build mock API responses from the generated `@api/schemas` (`ReauthResponse`, `GetReauthMethodsResponse`, `SendReauthCodeResponse`).
- Exercises the reauth, credential and session stores. Only `@api` is replaced with mocks.

## Notes
- The store modules must be imported after `vi.mock`, which is why they use top-level `await import`.
- The `no-unsafe-return` ESLint disables on the mock wrappers are intentional.
