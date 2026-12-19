---
source: tests/support/unit/fake-session.ts
source_sha256: d25a1b3970c9a568e46f22d009ea13c1d8564bb41b0511bd0349b1e63824f1ee
context_sha256: 840ec5f95cc27dd995a2fc6d08f6e852f58bd8bb3f965bafe95b3b25e0a48c48
generated_at: 2026-12-19T12:12:04.349982+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/fake-session.ts

## Purpose
Lets a unit test sign in and out without depending on the `account` module that owns the real sign-in. The core's `isAuth` is `hasSession && viewer`, and `hasSession` answers to whichever `SessionCredential` is registered. This file registers a fake credential, so specs outside `account` don't write a token into a store they don't depend on.

## Key elements
- `FAKE_CREDENTIAL` (private): a credential that always reports a session (`hasSession: () => true`). `authorize`, `noteActivity` and `restore` do nothing. `onUnauthorized` rejects with the error it receives.
- `wireSessionCredential(credential?)`: registers the credential a spec file wired, or none if `undefined`. It also remembers that credential for later resets.
- `restoreWiredCredential()`: re-registers the remembered credential. It is meant to run after every test, so one test's sign-in or sign-out doesn't reach the next. A file that never wired ends up with no credential.
- `signInForTest(overrides?)`: registers `FAKE_CREDENTIAL` merged with `overrides`. Overrides are for specs that assert the shell delegates to the credential, such as the bearer header or a 401. The viewer is left for the spec to set.
- `signOutForTest()`: registers no credential and calls `useSessionStore().setViewer()` with no argument. This clears the viewer and its rules, which are the two halves of a sign-out the core can see.

## Relationships
- The module-level specs listed as neighbors (account, api-keys, cart, inventory, locales) use it to set up signed-in or signed-out state.
- The setup file imports it and calls `wireSessionCredential` with what `wireModulesIntoCore` registered for the file. The reset after each test goes through `restoreWiredCredential`.

## Notes
- It deliberately imports no `@api`, directly or through `@/infrastructure/session`. The setup file imports this one, so a spec's hoisted `vi.mock('@api')` can still bind.
- `signInForTest` only supplies the credential half of `isAuth`. A spec that needs an authenticated state must also set the viewer itself.
