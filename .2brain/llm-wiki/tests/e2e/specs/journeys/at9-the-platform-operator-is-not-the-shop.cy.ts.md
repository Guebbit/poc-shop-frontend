---
source: tests/e2e/specs/journeys/at9-the-platform-operator-is-not-the-shop.cy.ts
source_sha256: 0f5b1b011346fa47ee3917ba9deaba44d81c5828e4caab2bd0de87384295bebb
context_sha256: 8962b51e2f00a5513a690aa856a94325c399e1e75638f9b8eabc05b559409f7c
generated_at: 2026-12-14T13:52:43.867561+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/at9-the-platform-operator-is-not-the-shop.cy.ts

## Purpose
Cypress end-to-end journey "AT9 · The platform operator is not the shop". It checks that the operator role, which has a platform role and no shop membership, gets the platform pages (admin, realtime stream) and none of the shop's customer-facing pages. The seeded `root` is both an administrator and the operator, so it sees both halves. What the operator does inside the shop is covered by a separate `at9b-…` story. The file declares `// requires-module: account, observability, users`.

## Key elements
- `AuditRowLike`: local interface for an audit row (`action`, `actorRole`, optional `metadata.reason`).
- `IPV4`: regex for a dotted-quad address. The test uses it to assert the operator's audit view shows no raw IP addresses.
- `beforeEach`: visits `/en`, restores state, then visits `/en` again.
- Test 1, "the operator gets the platform pages and none of the shop, and root gets both":
  - Logs in as `operator`. The admin menu links must include `/en/admin` and `/en/playground/realtime`. They must not include `/users`, `/audit`, `/inventory`, `/products` or `/locales`.
  - `/en/admin` opens, showing `#admin-page` and the overview tab.
  - Typing `/en/users` or `/en/audit` by hand is turned back (`isTurnedBack`).
  - After switching to `admin`, the menu has admin, users and audit, and both `/en/admin` and `/en/users` open.
- Test 2, "the operator reads the incident trail with no addresses and no protected-role rows":
  - Creates two incidents: a refused login (`refuseALogin`), and a `support` device sending `PATCH /users/{managerId}` that is refused with 403 `ROLE_MANAGEMENT_REQUIRED`.
  - As the operator, it opens the admin overview and the audit tab and filters on `auth.login`. Rows must exist and none may contain an IPv4 address.
  - Filtering on `security.forbidden` must return no rows.
  - On `/en/playground/realtime` it clicks connect. The status must contain "open" and the feed summary must contain "snapshot".
  - Switching to `admin`, it polls `GET /audit?target={managerId}&pageSize=100` via `eventually` until a `security.forbidden` row appears with `actorRole` `support` and `metadata.reason` `role_protected`.

## Relationships
- `tests/support/e2e/steps.ts`: provides the helpers `adminMenuLinks`, `eventually`, `isTurnedBack`, `refuseALogin` and `refusedWith`.
- `tests/support/e2e/harness.ts`: provides `loginDevice`, which returns a device session for `support` so the test can make a direct API call as that role.

## Notes
- The page asserts the operator sees audit data with addresses replaced by a digest. The test checks only that no IPv4 pattern appears in the rows.
- `security.forbidden` rows for protected roles are visible to the administrator but hidden from the operator's trail.
- The final admin check is wrapped in `eventually`, so it tolerates audit rows that land asynchronously.
- The test relies on custom Cypress commands (`cy.restore`, `cy.step`, `cy.loginAs`, `cy.switchUser`, `cy.accountInRole`, `cy.apiAs`) that are not defined in this file.
