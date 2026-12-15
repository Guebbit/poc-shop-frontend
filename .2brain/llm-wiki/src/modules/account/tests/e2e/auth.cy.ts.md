---
source: src/modules/account/tests/e2e/auth.cy.ts
source_sha256: 9646df8739a65cc111c717c7af498ad51b6aa8228ac7d78b79f08e94c3f66aca
context_sha256: 8f4c4811f90697046dcc7aa9e29986c1b0040213845466abc09c927021d9fb90
generated_at: 2026-12-14T10:20:54.723207+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/e2e/auth.cy.ts

## Purpose
Cypress end-to-end suite for the account module's authentication flows. It covers login, signup, the route guards on `/profile`, `/admin` and `/users`, logout and user switching, and a live-only session-refresh case that crosses the app/API origin boundary.

## Key elements
- `signInAsAdmin(remember = false)`: helper that reads the `admin` account through `cy.accountOf('admin')` when the command runs, because a live run has no description before its first reset. It fills the login form already on screen, optionally ticks "remember me", submits, then calls `answerChallengePage(String(totpSecret))` for the authenticator code, since the admin is staff.
- `describe('Authentication')`: its `beforeEach` runs `cy.visit('/en')` and then `cy.restore()`.
- **Login** (tagged `@smoke`):
  - renders the form;
  - shows validation errors for an invalid email and for an empty form;
  - logs in and lands on `#home-page`;
  - checks the `__Host-session` cookie expiry: no `expiry` property by default, and about 30 days (±1 hour) with "remember me".
- **Signup**:
  - renders the form;
  - shows an error when the passwords don't match;
  - a successful signup lands signed in and unverified, on `#home-page` with `[data-test=verify-banner]` visible.
- **Route guards**:
  - unauthenticated visits to `/profile` and `/users` redirect to login;
  - a deep link such as `/en/notes?page=2` returns to the same path and query after sign-in;
  - an authenticated user is redirected away from `/login`;
  - a non-admin user is redirected home from `/admin` and `/users`;
  - authentication survives a reload.
- **Logout** (tagged `@smoke`):
  - logout redirects home;
  - `cy.switchUser('user')` switches from admin to a regular user without a page reload. A `window.__switchUserMarker` planted beforehand must survive, and `admin-menu` must disappear while `user-menu` appears.
- **Live session refresh (live profile only)**:
  - calls `cy.skipUnlessLive()` and `skipUnlessSessionMode(this, 'jwt')`;
  - logs in as admin and visits `/en/sales/orders`;
  - intercepts `POST {apiUrl}/account/refresh` as `@refresh`;
  - forces one 401 on `POST {apiUrl}/orders/search` using `rejectEnvelope(401, 'UNAUTHORIZED', 'Unauthorized')`, then lets later calls through;
  - reloads and waits for a 401 followed by a 200 on `@ordersSearch`;
  - the visible content is cut off partway through the remaining assertions.

## Relationships
- `tests/support/e2e/harness.ts`: provides `skipUnlessSessionMode`, which skips the refresh test unless the session mode is `jwt`.
- `tests/support/e2e/login-challenge.ts`: provides `answerChallengePage`, used by `signInAsAdmin` to answer the authenticator step.
- `tests/support/e2e/envelope.ts`: provides `rejectEnvelope`, which builds the forced 401 reply body.
- `tests/support/problem-stub.ts`: not imported directly in the visible portion of this file.

## Notes
- The tests also use custom Cypress commands defined elsewhere (`cy.restore`, `cy.loginAs`, `cy.accountOf`, `cy.switchUser`, `cy.skipUnlessLive`, `cy.env`).
- The remember-me test checks `__Host-session` rather than the readable `isAuth` cookie. This is because Cypress can read httpOnly cookies and page scripts cannot, and the cookie exists in both session modes.
- The refresh test forces a 401 through the network instead of clearing the in-memory access token in Pinia. This exercises the real interceptor path (`onUnauthorized` → `POST /account/refresh` → retry) without a test-only hook into app state. The refresh path depends on `withCredentials: true` in `src/infrastructure/http/index.ts`.
- The refresh test uses a regular `function` rather than an arrow function, so Mocha's `this.skip()` is available.
- The orders intercept is pinned to the API origin because a bare glob would also match the app's own `/en/orders` document route. The list reads `POST /orders/search`, not `GET /orders`.
- The two waits on `@ordersSearch` (401, then 200) are there so the test can't pass on the ordinary boot refresh alone.
