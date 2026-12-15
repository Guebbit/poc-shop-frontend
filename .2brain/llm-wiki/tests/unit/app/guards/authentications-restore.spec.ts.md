---
source: tests/unit/app/guards/authentications-restore.spec.ts
source_sha256: bc6886067c59aea227a24c370473050153ab1a3e693e74c5347005223a15aa1a
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:37:23.700579+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/guards/authentications-restore.spec.ts

## Purpose
Unit spec for the `tryRestoreAuth` guard from `@/app/guards/authentications`. The guard asks the session credential to restore a returning visitor's session on every navigation, before `enforceRouteAccess` reads `isAuth`. The spec pins its contract of "always resolve, never redirect": a rejection would abort the router navigation and leave a blank page with no error. What the credential does inside `restore` is covered by the account module's own spec (`src/modules/<name>/tests/credential.spec.ts`), not here.

## Key elements
- `restore`: a `vi.fn` standing in for the credential's `restore()`. Each test sets what it answers.
- `registered`: a `vi.hoisted` holder for the credential the mocked session registry returns, or `undefined` for none.
- Module mocks for `@/infrastructure/session` (`useSessionStore`, `sessionCredential`), `@guebbit/vue-toolkit` (`useNotificationsStore`), `pinia` (`storeToRefs`, with `isAuth` fixed to `false`) and `@/i18n` (`translate` returns the key).
- `beforeEach`: clears mocks, makes `restore` resolve `undefined`, and registers the credential.
- Test cases in `describe('tryRestoreAuth')`:
  - `restore` is called on every navigation: two calls to the guard produce two `restore` calls.
  - With no credential declared, the guard resolves `undefined`.
  - When `restore` rejects (`Error('401')`), the guard still resolves `undefined`.
  - When `restore` resolves a value (`{ id: 'u1' }`), the guard still resolves `undefined`, so the router never receives the restore result.

## Relationships
No graph neighbors are listed. The only dependency visible in the file is the guard under test, `tryRestoreAuth` in `@/app/guards/authentications`, with its collaborators replaced by mocks. The file's comments point to the account module's credential spec for the behavior of `restore` itself.

## Notes
- The mocks are declared before the guard is imported, so the guard loads against them.
- Assertions are written as returned promises (`resolves.toBeUndefined()`). In the failure and no-credential cases, resolving is itself the thing being tested.
