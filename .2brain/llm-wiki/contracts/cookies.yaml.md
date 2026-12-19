---
source: contracts/cookies.yaml
generated_at: 2026-12-19T10:42:21.187027+00:00
model: claude-code:claude-sonnet-5-5
---

# contracts/cookies.yaml

## Purpose
A generated registry of every cookie the backend sets. Cookie-setting code reads it for names and lifetimes, and the log scrubber reads it for the `secret` cookies. It is built by `npm run regenerate` from a root rules file and every module's own `cookies.yaml`, so it must not be edited by hand.

## Key elements
Each entry under `cookies:` is keyed by a camelCase id, which is also the frontend's translation key for the purpose text. Every entry has `name`, `setter` (all `backend`), `kind` (all `cookie`), `purpose`, `necessity` (all `necessary`) and `secret`. For lifetime, an entry has either `lifetime` or `maxAgeMs`.

- `session` (`__Host-session`, secret, `lifetime: sessionTier`): the httpOnly credential. In `jwt` mode it holds the refresh token. In `cookie` mode it holds the session id.
- `isAuth` (`isAuth`, not secret, `sessionTier`): a signed-in hint for the frontend. It is not a credential. The frontend reads it and clears it at sign-out.
- `device` (`__Host-device`, secret, 180 days): up to five HMAC tokens, one per account. They let the owner's browser keep signing in after a guesser has used up the failure budget.
- OAuth sign-in cookies, all `__Host-oauth_*` and all with a 5-minute `maxAgeMs` of 300000:
  - `oauthState` (secret): the CSRF state.
  - `oauthVerifier` (secret): the PKCE verifier.
  - `oauthContinue` (not secret): the page to return to.
  - `oauthLocale` (not secret): the visitor's language.
  - `oauthLink` (secret): the link attempt. It is set only when a signed-in account connects a provider.
- `oauthMfaChallenge` and `oauthDeletionChallenge` (secret, `lifetime: challenge`): carry the second-factor step and the restore-a-pending-deletion step across the provider redirect instead of in the URL. Their lifetime is read off the challenge, not from this file.

## Relationships
- `docs/modules/account.md` is the account module's doc page. The file's header says modules declare their own cookies in their own `cookies.yaml`. This file holds only the cookies no module owns, which are the session cookie and the sign-in hint. The OAuth and device cookies listed here are also part of the generated output.

## Notes
- Edit the root rules file or a module's `cookies.yaml`, then run `npm run regenerate`.
- The `__Host-` prefix means the cookie is host-bound. The prefix is in each name, so it is part of the cookie's identity.
- `oauthContinue` and `oauthLocale` are deliberately not secret. They hold only a path and a language code, which are kept readable in logs.
- Log redaction is the union of `log-redaction.yaml` and every `secret: true` name here. The paired frontend must do the same.
- A cross-cutting test keeps the `session` cookie name equal to the contract's `cookieAuth.name`.
- Lifetime comes in three forms: a named tier (`sessionTier`), a named source (`challenge`), or an explicit `maxAgeMs`. The file does not define the tiers.
