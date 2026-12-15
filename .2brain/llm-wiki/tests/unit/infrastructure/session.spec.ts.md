---
source: tests/unit/infrastructure/session.spec.ts
generated_at: 2026-12-14T14:49:26.240706+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/session.spec.ts

## Purpose
Unit tests for the core session store in `src/infrastructure/session.ts`, which tracks who is signed in and what they may do. What actually proves a session belongs to the registered credential (covered by `account`'s own specs), so these tests use a test credential and check that `isAuth` means "a held session AND a viewer".

## Key elements
- `VIEWER`: a sample customer (`id: 'u1'`, `role: 'customer'`) used as the known visitor.
- `RULES`: packed ability rules in which the customer may `read` `Translation` (tenant scope only; platform is empty).
- `beforeEach`: installs a fresh Pinia (`setActivePinia(createPinia())`) so each test gets an isolated store.
- Test group **no credential registered**: with no credential, `setViewer(VIEWER, RULES)` leaves `hasSession` and `isAuth` false, and `can('read', 'Translation')` is false.
- Test group **credential that holds a session**:
  - After `signInForTest()`, `isAuth` becomes true only once a viewer is set. `can()` then answers from the published rules: `read` is allowed and `update` is not.
  - A credential registered after the store was created flips `hasSession` to true. `registerSessionCredential(undefined)` flips it back to false.
  - `setViewer()` with no arguments clears the viewer and its rules together.
  - `signalExpired()` and `signalAbilitiesChanged()` each bump their counters (`expiredSignal`, `abilitiesSignal`) to 1.

## Relationships
- `tests/support/unit/fake-session.ts` provides `signInForTest()`, which registers the test credential that makes the store hold a session.

## Notes
- The store and `registerSessionCredential` are imported from `@/infrastructure/session.ts`, the code under test.
- `hasSession` is reactive to credential registration: it changes without recreating the store.
- Some tests deliberately call `signInForTest()` after the store is created, or not at all, to check both orderings.
- Credential state is module-level (registered via `registerSessionCredential`) rather than per-Pinia. These tests do not reset it explicitly except in the test that unregisters it. The file does not show whether the support helper handles cleanup between tests.
