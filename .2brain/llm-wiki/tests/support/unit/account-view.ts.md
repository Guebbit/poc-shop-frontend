---
source: tests/support/unit/account-view.ts
source_sha256: 5415bf0e18a44520cb1d1dfe92b3cb21d7f16805ea5bdf1949fcd92cc523d024
context_sha256: ec436ec8af5b975cd924c484638c62d8cbfac5bcd7267e83ee8c3c26d44be330
generated_at: 2026-12-14T14:31:30.996099+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/account-view.ts

## Purpose
A unit-test fixture helper that builds the "account view" the server returns from `GET /account` and on sign-in: the account record plus its packed CASL rules (`abilities`) and an idle clock (`activity`). The fixture is packed so the session store can unpack it with CASL's own reader, as a real client would.

## Key elements
- `CUSTOMER_RULES` — default packed tenant rules for a signed-in customer. It allows `read` on `Product` where `{ active: true, deletedAt: null }` and `read` on `Order` where `{ userId: 'u1', deletedAt: null }`.
- `accountView(user, tenant = CUSTOMER_RULES)` — generic over any object type. It spreads `user` and adds:
  - `abilities`: `{ platform: [], tenant, version: 36, grantableRoles: [], secondFactorRequired: false }`
  - `activity`: `{ lastActiveAt: '2026-01-01T00:00:00.000Z' }`

## Relationships
Imported by the account module specs under `src/modules/account/tests/`. These cover auth (login MFA, login restore, session, signup), credentials, the OAuth links store, the password breach hint, the profile specs (consent, avatar, guest consent sync, page, stale record), and two-factor (enroll countdown, store). They use it to build server-shaped account responses for their mocks.

## Notes
- Only `tenant` rules can be overridden. `platform` and `grantableRoles` are always empty, `secondFactorRequired` is always `false`, and `version` and `lastActiveAt` are hard-coded.
- The default rules reference `userId: 'u1'`, so a spec whose user has a different id gets an order rule that doesn't match its own orders.
- The `user` fields are spread first, so a `user` object that carries its own `abilities` or `activity` is overwritten.
