---
source: tests/unit/scripts/e2e/totp.spec.ts
source_sha256: 7adeafdcf173fb256b483021fbbeeec7b06cd69bb8cfac3b2f381ebaba3d8ee6
context_sha256: 87ac6be47ed94fb9e02976cbd068f285da90c059459cbb020314008097684c29
generated_at: 2026-12-14T15:01:41.702752+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/totp.spec.ts

## Purpose
Vitest unit tests for `scripts/e2e/totp.ts`, which produces the authenticator (TOTP) codes that end-to-end journeys type at login. The tests check code format, correctness against RFC 6238 vectors, compatibility with the `otplib` verifier the backend uses, and the "never reuse a step" bookkeeping for login codes.

## Key elements
- `SECRET`: RFC 6238's test secret (ASCII `12345678901234567890`, base32), shared by all tests.
- `describe('totpCode')`:
  - Returns six digits.
  - At T = 59 s, returns `287082`, the RFC 6238 SHA-1 vector truncated to six digits.
  - `stepsFromNow: 1` differs from `0`.
  - At 1_111_111_109_000 ms, returns `081804`, which `otplib`'s `verify` accepts.
- `describe('loginTotpCode')`: uses an injected clock (`AT`, 5 s into step 100) and a no-op `noSleep`.
  - Hands out the current step first, then the next, each only once.
  - When both steps are spent, sleeps once (more than 24 s) for the next step, then mints a six-digit code.
  - `forgetLoginCodes(AT)` marks the current step as spent by a live reseed, so the first login gets the next step.
  - `forgetLoginCodes()` clears the memory, so the same first code is handed out again.
- `describe('loginTotpCodeFor')`: stubs global `fetch`.
  - Mints from the `now` timestamp the backend serves, so a jumped demo clock still verifies.
  - Falls back to the local clock when the response is not `ok`, meaning the backend has no clock route.

## Relationships
- Imports `totpCode`, `loginTotpCode`, `loginTotpCodeFor` and `forgetLoginCodes` from `scripts/e2e/totp.ts`, the only module under test.
- Imports `verify` from `otplib` to confirm that minted codes are valid for the library the backend verifies with.

## Notes
- `totpCode`, `loginTotpCode` and `loginTotpCodeFor` all return promises. `loginTotpCode` takes an injectable clock and sleep function, so the tests never wait in real time.
- Login-code state is module-level. Tests call `forgetLoginCodes()` first, and the `loginTotpCodeFor` suite also calls it in `afterEach`, to keep tests independent.
- `loginTotpCodeFor` is called as `(secret, baseUrl)`. The tests use `'http://api.test'` and stub `fetch` with `vi.stubGlobal`. The file contains no call to `vi.unstubAllGlobals`.
