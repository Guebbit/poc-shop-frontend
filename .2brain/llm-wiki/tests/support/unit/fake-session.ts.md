---
source: tests/support/unit/fake-session.ts
generated_at: 2026-12-14T14:32:35.426418+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/fake-session.ts

## Purpose
Lets unit tests sign in and out without depending on the `account` module that owns real sign-in. The core's `isAuth` is `hasSession && viewer`, and `hasSession` answers to whichever `SessionCredential` is registered. A spec outside `account` therefore registers a fake credential rather than writing a token into a store it doesn't depend on.

## Key elements
- `FAKE_CREDENTIAL` (private): a `SessionCredential` that always reports a session. `hasSession` returns `true`, `restore` resolves, `onUnauthorized` rejects with the error, and `authorize` and `noteActivity` do nothing.
- `wireSessionCredential(credential?)`: registers the credential the enabled modules declared, or none if `undefined`. It also remembers that credential for later resets.
- `restoreWiredCredential()`: re-registers the remembered credential. It is meant to run after every test so one test's sign-in or sign-out doesn't leak into the next. A file that never wired gets none.
- `signInForTest(overrides?)`: registers `FAKE_CREDENTIAL` with optional member overrides. Overrides are for specs that assert the shell delegates to the credential, such as the bearer header or a 401. The viewer is left for the spec to set.
- `signOutForTest()`: registers no credential and calls `useSessionStore().setViewer()` with no argument, so the viewer and its rules are forgotten.

## Relationships
- The listed specs in the `account`, `api-keys`, `cart`, `inventory` and `locales` modules are consumers. They use the sign-in and sign-out helpers to put the app in a signed-in or signed-out state.
- The shared test setup file imports this module. The header doc ties `wireSessionCredential` and `restoreWiredCredential` to `wireModulesIntoCore` and the per-test reset. The setup file itself isn't among the listed neighbors.

## Notes
- This file must not import anything that imports `@api`. The setup file imports it, so an `@api` import would stop a spec's hoisted `vi.mock('@api')` from binding. Its only import is `@/infrastructure/session.ts`, which imports no `@api`.
- Sign-in sets only the credential, not the viewer. Specs that need `isAuth` to be true must set the viewer themselves.
- `signOutForTest` clears the credential and the viewer, which are the two halves of a sign-out the core can see.
