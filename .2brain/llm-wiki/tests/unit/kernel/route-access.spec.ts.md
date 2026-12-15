---
source: tests/unit/kernel/route-access.spec.ts
source_sha256: 8d2914721de3be77bf10d966a20309f24f9b2e36fb343e5ff3de1151320a68cb
context_sha256: 866d7286efa718ad207d4b0d35034f77550ec161045ef36bf5da57d9bd981ffc
generated_at: 2026-12-14T14:54:25.146161+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/kernel/route-access.spec.ts

## Purpose
Unit test for `canAccess`, the single access rule shared by the router guard, the navigation and the History link. Because `canAccess` is a pure function of a visitor's standing and a route's requirement, the test checks the whole truth table instead of sampling it.

## Key elements
- **`visitor(isAuth, ...rules)`**: builds a fake standing with `isAuth` and a `can(action, subject)` that matches against a list of `"action subject"` strings.
- **Fixtures**:
  - `guest`: signed out.
  - `customer`: signed in, no rules.
  - `editor`: may `update Note` and `read Translation`.
  - `rowReader`: may `read Note` only, i.e. a customer who reads their own rows.
  - `rowStaff`: holds `read Note` and `display Note`.
  - `owner`: may `update Note`, `read Translation` and `admin Note`.
- **`describe('canAccess')` with `it.each([...] as const)`**: each row is `[label, meta, who, expected]` and asserts `canAccess(meta, who) === expected`.

Cases covered:
- Public routes, guest-only routes (`access: 'guest'`) and auth-only routes (`access: 'auth'`).
- Permission rules (`can: [action, subject]`), including a different action, a different subject, and a rule with no `access`.
- `access: 'open'`, with and without a rule.
- The staff action `display` versus the plain `read`.

## Relationships
- Imports `canAccess` from `@/kernel/route-access`, the unit under test.
- Imports the `PermissionAction` type from `@/infrastructure/session`.
- The graph lists `src/app/forget-viewer-queries.ts` as a neighbor. The test file itself does not reference it.

## Notes
- The expected results encode these rules:
  - A `can` rule implies a session. A guest is refused before the ability is consulted, even when `access` is absent.
  - The rule is the whole requirement. Holding a different action or subject (e.g. `update` when `admin` is needed) does not count as a partial pass.
  - `access: 'open'` is the exception: a guest passes, and the rule is checked only for signed-in visitors. A signed-in visitor without the rule is refused.
  - A signed-in visitor is refused on a guest-only page.
  - `read Note` opens the plain route but not the `display Note` one. Staff hold both and open either.
- The file starts with a `// requires-module: notes` marker, which suggests the test depends on the `notes` module being present.
