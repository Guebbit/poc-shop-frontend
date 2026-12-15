---
source: tests/support/unit/config-answer.ts
source_sha256: 93922f0b3f5bb6ff75c82a6b543c4055a8e98edb32e455fff31b9d5256963e2f
context_sha256: b72f76a30cbd45457ff25b47b30ceee9402556965bcfe5eacbd172cb75a0e106
generated_at: 2026-12-14T14:31:55.271554+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/config-answer.ts

## Purpose
A test fixture that builds a `GET /config` response body: session mode, OAuth providers, human-check (antibot) config, support email, operator identity, and Terms version. It stays inside the contract's shape, and every part can be overridden per test case.

## Key elements
- `ConfigParts` (interface): optional overrides for `session`, `oauthProviders`, `antibot`, `supportEmail`, `operator`, and `termsVersion`.
- `configAnswer(parts = {})`: returns the full config object, using the supplied value for each part or a default.
  - `session`: `mode: 'jwt'`, with `lifetimeSeconds` of short 86,400, medium 604,800, long 2,592,000.
  - `oauthProviders`: `[]`.
  - `antibot`: `provider: 'none'`, empty `parameters`, `rungs: { identityBudgets: true, emailPolicy: 'off' }`.
  - `supportEmail`: `support@example.com`.
  - `operator`: demo shop "Guebbit Demo Shop Srl" with a Milano, IT address, email and phone.
  - `termsVersion`: `'1'`.

## Relationships
Imported by the unit specs in its neighbors, which use it to stub the config answer:
- Account specs: auth session, signup, credential, development block, OAuth (buttons, continue, main), password breach hint, signup antibot, signup continue, and terms page.
- Antibot spec: development block.
- Site specs: footer operator, legal page, and operator identity block.

The operator and Terms version overrides feed the Terms, Legal and Privacy pages and the footer. `supportEmail` feeds the contact page.

## Notes
- Overrides replace a part wholesale (`??`, no deep merge). Passing `session` or `antibot` means supplying the whole object.
- The part types are loose (`Record<string, unknown>`), so the compiler won't catch shape mistakes inside them.
- Defaults describe the plainest setup: JWT sessions, no OAuth, no challenge.
